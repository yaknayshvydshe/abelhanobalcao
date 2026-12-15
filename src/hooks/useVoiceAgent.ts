import { useCallback, useEffect, useRef, useState } from 'react'
import type { Locale } from '@/i18n/types'
import { getVoiceSession, nearbySearch, searchWeb, type GeoMap } from '@/lib/agent'
import { playSearchSfx, playVoiceCloseSfx, playVoiceOpenSfx } from '@/lib/sfx'

export type VoiceStatus =
  | 'idle'
  | 'connecting'
  | 'listening'
  | 'locating'
  | 'searching'
  | 'speaking'
  | 'error'
export type VoiceLine = { role: 'user' | 'assistant'; text: string }

type ServerMessage = {
  setupComplete?: unknown
  goAway?: unknown
  toolCall?: {
    functionCalls?: Array<{
      id?: string
      name?: string
      args?: {
        query?: string
      }
    }>
  }
  serverContent?: {
    inputTranscription?: { text?: string }
    outputTranscription?: { text?: string }
    modelTurn?: { parts?: Array<{ inlineData?: { data?: string; mimeType?: string } }> }
    turnComplete?: unknown
  }
}

const bytesToBase64 = (bytes: Uint8Array): string => {
  let binary = ''
  const chunk = 0x8000
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode(...bytes.subarray(index, index + chunk))
  }
  return btoa(binary)
}

const base64ToInt16 = (base64: string): Int16Array => {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let index = 0; index < binary.length; index += 1) {
    bytes[index] = binary.charCodeAt(index)
  }
  return new Int16Array(bytes.buffer)
}

const readMessage = async (data: unknown): Promise<string> => {
  if (typeof data === 'string') return data
  if (data instanceof Blob) return data.text()
  if (data instanceof ArrayBuffer) return new TextDecoder().decode(data)
  if (ArrayBuffer.isView(data)) return new TextDecoder().decode(data)
  return String(data)
}

export function useVoiceAgent(lang: Locale) {
  const [status, setStatus] = useState<VoiceStatus>('idle')
  const [transcript, setTranscript] = useState<VoiceLine[]>([])
  const [map, setMap] = useState<GeoMap | null>(null)
  const [error, setError] = useState('')

  const wsRef = useRef<WebSocket | null>(null)
  const streamRef = useRef<MediaStream | null>(null)
  const inputContextRef = useRef<AudioContext | null>(null)
  const outputContextRef = useRef<AudioContext | null>(null)
  const sourceRef = useRef<MediaStreamAudioSourceNode | null>(null)
  const workletRef = useRef<AudioWorkletNode | null>(null)
  const monitorRef = useRef<GainNode | null>(null)
  const sessionTimerRef = useRef<number | null>(null)
  const activeSourcesRef = useRef(0)
  const playbackTimeRef = useRef(0)
  const turnCompleteRef = useRef(false)
  const searchPendingRef = useRef(false)
  const responseMuteAppliedRef = useRef(false)
  const inputMutedUntilRef = useRef(0)
  const activeRef = useRef(false)

  const pushLine = useCallback((role: VoiceLine['role'], text?: string) => {
    if (!text) return
    setTranscript((previous) => {
      const next = [...previous]
      const last = next[next.length - 1]
      if (last && last.role === role) {
        next[next.length - 1] = { ...last, text: `${last.text}${text}` }
      } else {
        next.push({ role, text })
      }
      return next
    })
  }, [])

  const cleanup = useCallback(() => {
    activeRef.current = false
    turnCompleteRef.current = false
    searchPendingRef.current = false
    responseMuteAppliedRef.current = false
    inputMutedUntilRef.current = 0

    if (sessionTimerRef.current) {
      window.clearTimeout(sessionTimerRef.current)
      sessionTimerRef.current = null
    }

    workletRef.current?.port.close()
    workletRef.current?.disconnect()
    workletRef.current = null
    sourceRef.current?.disconnect()
    sourceRef.current = null
    monitorRef.current?.disconnect()
    monitorRef.current = null

    streamRef.current?.getTracks().forEach((track) => track.stop())
    streamRef.current = null

    if (inputContextRef.current) {
      void inputContextRef.current.close().catch(() => undefined)
      inputContextRef.current = null
    }

    if (outputContextRef.current) {
      void outputContextRef.current.close().catch(() => undefined)
      outputContextRef.current = null
    }

    if (wsRef.current) {
      wsRef.current.onclose = null
      wsRef.current.onerror = null
      wsRef.current.onmessage = null
      wsRef.current.onopen = null
      try {
        wsRef.current.close()
      } catch {
        /* already closed */
      }
      wsRef.current = null
    }

    activeSourcesRef.current = 0
    playbackTimeRef.current = 0
  }, [])

  const stop = useCallback(() => {
    if (activeRef.current) playVoiceCloseSfx()
    cleanup()
    setStatus('idle')
  }, [cleanup])

  const playAudio = useCallback(async (base64: string) => {
    const context = outputContextRef.current
    if (!context) return

    const pcm = base64ToInt16(base64)
    if (!pcm.length) return

    const buffer = context.createBuffer(1, pcm.length, 24000)
    const channel = buffer.getChannelData(0)
    for (let index = 0; index < pcm.length; index += 1) {
      channel[index] = (pcm[index] ?? 0) / 0x8000
    }

    if (!responseMuteAppliedRef.current) {
      responseMuteAppliedRef.current = true
      inputMutedUntilRef.current = Date.now() + 1000
    }

    const source = context.createBufferSource()
    source.buffer = buffer
    source.connect(context.destination)
    activeSourcesRef.current += 1
    const startAt = Math.max(context.currentTime, playbackTimeRef.current)
    playbackTimeRef.current = startAt + buffer.duration
    source.onended = () => {
      activeSourcesRef.current = Math.max(0, activeSourcesRef.current - 1)
      if (activeSourcesRef.current === 0 && turnCompleteRef.current) {
        setStatus('listening')
      }
    }
    source.start(startAt)
    setStatus('speaking')
  }, [])

  const startInput = useCallback(async (ws: WebSocket) => {
    if (!navigator.mediaDevices?.getUserMedia) {
      throw new Error('microphone_unavailable')
    }

    const stream = await navigator.mediaDevices.getUserMedia({
      audio: {
        channelCount: 1,
        echoCancellation: true,
        noiseSuppression: true,
        autoGainControl: true,
      },
    })
    streamRef.current = stream

    const context = new AudioContext({ sampleRate: 16000 })
    inputContextRef.current = context
    await context.audioWorklet.addModule('/voice-worklet.js')

    const source = context.createMediaStreamSource(stream)
    sourceRef.current = source
    const worklet = new AudioWorkletNode(context, 'pcm-processor')
    workletRef.current = worklet
    const monitor = context.createGain()
    monitor.gain.value = 0
    monitorRef.current = monitor

    worklet.port.onmessage = (event: MessageEvent<ArrayBuffer>) => {
      if (!activeRef.current || ws.readyState !== WebSocket.OPEN) return
      if (Date.now() < inputMutedUntilRef.current) return
      const bytes = new Uint8Array(event.data)
      ws.send(
        JSON.stringify({
          realtimeInput: {
            audio: {
              mimeType: 'audio/pcm;rate=16000',
              data: bytesToBase64(bytes),
            },
          },
        }),
      )
    }

    source.connect(worklet)
    worklet.connect(monitor)
    monitor.connect(context.destination)
    await context.resume()
  }, [])

  const start = useCallback(
    async () => {
      if (activeRef.current) return

      playVoiceOpenSfx()
      setTranscript([])
      setMap(null)
      setError('')
      setStatus('connecting')
      activeRef.current = true
      turnCompleteRef.current = false
      responseMuteAppliedRef.current = false
      inputMutedUntilRef.current = 0
      playbackTimeRef.current = 0
      activeSourcesRef.current = 0

      try {
        const session = await getVoiceSession(lang)
      const outputContext = new AudioContext()
      outputContextRef.current = outputContext
      await outputContext.resume()

      const ws = new WebSocket(session.wsUrl)
      wsRef.current = ws

      ws.onopen = () => {
        ws.send(
          JSON.stringify({
            setup: {
              model: session.model,
              systemInstruction: { parts: [{ text: session.instructions }] },
              generationConfig: { responseModalities: ['AUDIO'] },
              inputAudioTranscription: {},
              outputAudioTranscription: {},
              tools: session.tools ?? [],
            },
          }),
        )
      }

      ws.onmessage = async (event) => {
        let message: ServerMessage
        try {
          message = JSON.parse(await readMessage(event.data)) as ServerMessage
        } catch {
          return
        }

        if (message.setupComplete) {
          setStatus('listening')
          try {
            await startInput(ws)
          } catch (inputError) {
            console.error(inputError)
            setError('microphone_unavailable')
            setStatus('error')
            cleanup()
          }
          return
        }

        if (message.goAway) {
          stop()
          return
        }

        if (message.toolCall?.functionCalls?.length) {
          searchPendingRef.current = true
          playSearchSfx()

          const responses = []
          for (const call of message.toolCall.functionCalls) {
            const name = call.name || 'search_web'
            const query = typeof call.args?.query === 'string' ? call.args.query.trim() : ''

            if (name === 'find_nearby') {
              if (!query) {
                responses.push({ id: call.id, name, response: { error: 'empty_query' } })
                continue
              }

              setStatus('locating')
              try {
                const data = await nearbySearch(lang)
                if (data.lat != null && data.lon != null && data.label) {
                  setMap({ lat: data.lat, lon: data.lon, label: data.label })
                }
                responses.push({
                  id: call.id,
                  name,
                  response: {
                    city: data.city,
                    label: data.label,
                    lat: data.lat,
                    lon: data.lon,
                    attribution: data.attribution,
                  },
                })
              } catch {
                responses.push({ id: call.id, name, response: { error: 'nearby_unavailable' } })
              }
              continue
            }

            if (name !== 'search_web') {
              responses.push({ id: call.id, name, response: { error: 'unknown_tool' } })
              continue
            }

            if (!query) {
              responses.push({ id: call.id, name, response: { error: 'empty_query' } })
              continue
            }

            setStatus('searching')
            try {
              const data = await searchWeb(query, lang)
              if (data.map) setMap(data.map)
              responses.push({
                id: call.id,
                name,
                response: {
                  results: data.results
                    .slice(0, 5)
                    .map(({ title, url, snippet }) => ({ title, url, snippet })),
                },
              })
            } catch {
              responses.push({ id: call.id, name, response: { error: 'search_unavailable' } })
            }
          }

          if (ws.readyState === WebSocket.OPEN) {
            ws.send(JSON.stringify({ toolResponse: { functionResponses: responses } }))
          }
          searchPendingRef.current = false
          return
        }

        if (!message.serverContent) return
        const content = message.serverContent

        if (content.inputTranscription?.text) {
          pushLine('user', content.inputTranscription.text)
        }

        if (content.outputTranscription?.text) {
          pushLine('assistant', content.outputTranscription.text)
        }

        content.modelTurn?.parts?.forEach((part) => {
          const data = part.inlineData?.data
          if (data) void playAudio(data)
        })

        if (content.turnComplete) {
          if (searchPendingRef.current) return
          turnCompleteRef.current = true
          responseMuteAppliedRef.current = false
          if (activeSourcesRef.current === 0) setStatus('listening')
        }
      }

      ws.onerror = () => {
        if (!activeRef.current) return
        setError('voice_unavailable')
        setStatus('error')
        cleanup()
      }

      ws.onclose = () => {
        if (!activeRef.current) return
        setError('voice_unavailable')
        setStatus('error')
        cleanup()
      }

      sessionTimerRef.current = window.setTimeout(
        () => stop(),
        Math.max(30, session.sessionSeconds || 300) * 1000,
      )
    } catch (startError) {
      console.error(startError)
      setError('voice_unavailable')
      setStatus('error')
      cleanup()
    }
    },
    [cleanup, lang, playAudio, pushLine, startInput, stop],
  )

  useEffect(() => cleanup, [cleanup])

  return {
    status,
    transcript,
    map,
    error,
    start,
    stop,
    isOpen: status !== 'idle',
  }
}
