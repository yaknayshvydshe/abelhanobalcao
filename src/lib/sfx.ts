type AudioContextConstructor = typeof AudioContext

const constructor = (): AudioContextConstructor | null => {
  if (typeof window === 'undefined') return null
  const fallback = window as Window & { webkitAudioContext?: AudioContextConstructor }
  return window.AudioContext ?? fallback.webkitAudioContext ?? null
}

let context: AudioContext | null = null

const audio = (): AudioContext | null => {
  if (context) return context
  const AudioContextClass = constructor()
  if (!AudioContextClass) return null
  try {
    context = new AudioContextClass()
  } catch {
    return null
  }
  return context
}

const unlock = (ctx: AudioContext) => {
  if (ctx.state === 'suspended') void ctx.resume().catch(() => undefined)
}

const tone = (
  ctx: AudioContext,
  start: number,
  duration: number,
  from: number,
  to: number,
  volume: number,
  type: OscillatorType = 'sine',
) => {
  const oscillator = ctx.createOscillator()
  const gain = ctx.createGain()
  oscillator.type = type
  oscillator.frequency.setValueAtTime(from, start)
  oscillator.frequency.exponentialRampToValueAtTime(to, start + duration)
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(volume, start + 0.015)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  oscillator.connect(gain)
  gain.connect(ctx.destination)
  oscillator.start(start)
  oscillator.stop(start + duration + 0.03)
}

const sweep = (ctx: AudioContext, start: number, duration: number) => {
  const frames = Math.max(1, Math.floor(ctx.sampleRate * duration))
  const buffer = ctx.createBuffer(1, frames, ctx.sampleRate)
  const data = buffer.getChannelData(0)
  for (let index = 0; index < frames; index += 1) {
    const fade = 1 - index / frames
    data[index] = (Math.random() * 2 - 1) * fade * fade
  }

  const source = ctx.createBufferSource()
  source.buffer = buffer
  const filter = ctx.createBiquadFilter()
  filter.type = 'bandpass'
  filter.Q.value = 1.4
  filter.frequency.setValueAtTime(520, start)
  filter.frequency.exponentialRampToValueAtTime(2600, start + duration)
  const gain = ctx.createGain()
  gain.gain.setValueAtTime(0.0001, start)
  gain.gain.exponentialRampToValueAtTime(0.028, start + 0.02)
  gain.gain.exponentialRampToValueAtTime(0.0001, start + duration)
  source.connect(filter)
  filter.connect(gain)
  gain.connect(ctx.destination)
  source.start(start)
  source.stop(start + duration + 0.02)
}

export function playSearchSfx() {
  const ctx = audio()
  if (!ctx) return
  unlock(ctx)
  const now = ctx.currentTime + 0.01
  sweep(ctx, now, 0.16)
  tone(ctx, now + 0.02, 0.14, 740, 1240, 0.045)
  tone(ctx, now + 0.1, 0.16, 1240, 1660, 0.03, 'triangle')
}

export function playVoiceOpenSfx() {
  const ctx = audio()
  if (!ctx) return
  unlock(ctx)
  const now = ctx.currentTime + 0.01
  tone(ctx, now, 0.16, 392, 523.25, 0.04)
  tone(ctx, now + 0.11, 0.2, 523.25, 783.99, 0.035, 'triangle')
}

export function playVoiceCloseSfx() {
  const ctx = audio()
  if (!ctx) return
  unlock(ctx)
  const now = ctx.currentTime + 0.01
  tone(ctx, now, 0.14, 659.25, 440, 0.035)
  tone(ctx, now + 0.09, 0.18, 440, 329.63, 0.03, 'triangle')
}
