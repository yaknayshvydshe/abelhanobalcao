import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { Honeycomb } from '@/components/Honeycomb'
import { VoiceConsent } from '@/components/VoiceConsent'
import { useVoiceAgent } from '@/hooks/useVoiceAgent'
import {
  safeHttpUrl,
  sendAgentMessage,
  type AgentMessage,
  type GeoMap,
  type WebResult,
} from '@/lib/agent'
import { looksLikeNearby } from '@/lib/nearby-intent'
import { looksLikeSearch } from '@/lib/search-intent'
import { contactLinks } from '@/data/contact'
import { playSearchSfx } from '@/lib/sfx'
import { t } from '@/i18n'
import '@/styles/agent.css'

const MapOSM = lazy(() =>
  import('@/components/MapOSM').then((module) => ({ default: module.MapOSM })),
)

function VoiceIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" focusable="false" className="voz__icon">
      <g fill="currentColor">
        <rect x="1.3" y="8.5" width="3" height="7" rx="1.5" />
        <rect x="5.9" y="4" width="3" height="16" rx="1.5" />
        <rect x="10.5" y="6.5" width="3" height="11" rx="1.5" />
        <rect x="15.1" y="4" width="3" height="16" rx="1.5" />
        <rect x="19.7" y="8.5" width="3" height="7" rx="1.5" />
      </g>
    </svg>
  )
}

function SendIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" focusable="false">
      <rect x="3" y="5" width="18" height="14" rx="2.5" />
      <path d="m4 7 8 6 8-6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CloseIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
      <path d="m6 6 12 12M18 6 6 18" strokeLinecap="round" />
    </svg>
  )
}

function SourceList({ sources, label }: { sources: WebResult[]; label: string }) {
  const items = sources
    .map((item, index) => ({ ...item, index, href: safeHttpUrl(item.url) }))
    .filter((item): item is WebResult & { index: number; href: string } => Boolean(item.href))

  if (!items.length) return null

  return (
    <div className="msg__sources">
      <span className="msg__sources-title">{label}</span>
      {items.map((item) => (
        <div className="msg__source" key={`${item.href}-${item.index}`}>
          <a href={item.href} target="_blank" rel="noreferrer">
            [{item.index + 1}] {item.title}
          </a>
          {item.snippet && <span className="msg__source-snippet">{item.snippet}</span>}
        </div>
      ))}
    </div>
  )
}

function MapBlock({ map, openLabel }: { map: GeoMap; openLabel: string }) {
  const url = `https://www.openstreetmap.org/?mlat=${encodeURIComponent(map.lat)}&mlon=${encodeURIComponent(
    map.lon,
  )}#map=12/${map.lat}/${map.lon}`

  return (
    <div className="msg__map">
      <Suspense fallback={<div className="msg__map-skeleton" aria-hidden="true" />}>
        <MapOSM lat={map.lat} lon={map.lon} label={map.label} />
      </Suspense>
      <a className="msg__map-link" href={url} target="_blank" rel="noreferrer">
        {openLabel}
      </a>
    </div>
  )
}

function MessageText({ text, ascii }: { text: string; ascii?: boolean }) {
  if (ascii) return <pre className="msg__ascii">{text}</pre>

  const nodes: ReactNode[] = []
  const pattern = /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)|(https?:\/\/[^\s]+)/g
  let lastIndex = 0
  let match: RegExpExecArray | null
  let key = 0

  while ((match = pattern.exec(text)) !== null) {
    if (match.index > lastIndex) nodes.push(text.slice(lastIndex, match.index))

    if (match[1] && match[2]) {
      nodes.push(
        <a key={key} href={match[2]} target="_blank" rel="noreferrer">
          {match[1]}
        </a>,
      )
    } else if (match[3]) {
      nodes.push(
        <a key={key} href={match[3]} target="_blank" rel="noreferrer">
          {match[3]}
        </a>,
      )
    }

    key += 1
    lastIndex = pattern.lastIndex
  }

  if (lastIndex < text.length) nodes.push(text.slice(lastIndex))

  return <p>{nodes}</p>
}

type ChatHomeProps = {
  onOpenLegal: () => void
}

export function ChatHome({ onOpenLegal }: ChatHomeProps) {
  const copy = t.site.chat
  const upcycling = copy.upcycling
  const instagramHref = contactLinks.instagram.trim()
  const emailHref = contactLinks.email.trim()
  const emailUrl = emailHref ? (emailHref.startsWith('mailto:') ? emailHref : `mailto:${emailHref}`) : ''
  const [messages, setMessages] = useState<AgentMessage[]>([])
  const [input, setInput] = useState('')
  const [sending, setSending] = useState(false)
  const [searching, setSearching] = useState(false)
  const [locating, setLocating] = useState(false)
  const [showVoiceConsent, setShowVoiceConsent] = useState(false)
  const threadRef = useRef<HTMLDivElement>(null)
  const voice = useVoiceAgent(t.locale)

  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    threadRef.current?.scrollTo({
      top: threadRef.current.scrollHeight,
      behavior: reduceMotion ? 'auto' : 'smooth',
    })
  }, [messages, sending])

  const sendText = async (raw: string) => {
    const text = raw.trim()
    if (!text || sending) return

    const history = messages
    const nearby = looksLikeNearby(text)
    setMessages([...messages, { role: 'user', text }])
    setInput('')
    setSending(true)

    if (nearby) {
      playSearchSfx()
      setLocating(true)
    } else {
      const webSearch = looksLikeSearch(text)
      setSearching(webSearch)
      if (webSearch) playSearchSfx()
    }

    try {
      const reply = await sendAgentMessage(text, history, t.locale)
      setMessages((previous) => [
        ...previous,
        {
          role: 'assistant',
          text: reply.text,
          ascii: reply.ascii,
          sources: reply.sources,
          map: reply.map,
        },
      ])
    } catch {
      setMessages((previous) => [...previous, { role: 'assistant', text: copy.chatError }])
    } finally {
      setSending(false)
      setSearching(false)
      setLocating(false)
    }
  }

  const submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    void sendText(input)
  }

  const status =
    voice.status === 'connecting'
      ? copy.voiceConnecting
      : voice.status === 'locating'
        ? copy.locating
        : voice.status === 'searching'
          ? copy.searching
            : voice.status === 'speaking'
              ? copy.voiceSpeaking
            : voice.status === 'error'
              ? copy.voiceError
              : copy.voiceListening

  const active = messages.length > 0 || sending

  return (
    <section className={`chat chat--agent${active ? ' is-active' : ''}`} aria-labelledby="chat-title">
      <Honeycomb className="chat__mesh" />
      <div className="chat__glow" aria-hidden="true" />

      <div className={`chat__center${active ? ' chat__center--thread' : ''}`}>
        {active ? (
          <>
            <h1 className="sr-only" id="chat-title">
              {upcycling.heroTitle}
            </h1>
            <div
              className="chat__thread"
              ref={threadRef}
              role="log"
              aria-live="polite"
              aria-busy={sending}
            >
              {messages.map((message, index) => (
                <article key={`${message.role}-${index}`} className={`msg msg--${message.role}`}>
                  {message.role === 'user' && <span className="msg__role">{copy.you}</span>}
                  <MessageText text={message.text} ascii={message.ascii} />
                  {message.role === 'assistant' && message.sources && message.sources.length > 0 && (
                    <SourceList sources={message.sources} label={copy.sources} />
                  )}
                  {message.role === 'assistant' && message.map && (
                    <MapBlock map={message.map} openLabel={copy.openMap} />
                  )}
                </article>
              ))}
              {sending && (
                <article
                  className={`msg msg--assistant msg--typing${searching || locating ? ' msg--searching' : ''}`}
                  aria-label={locating ? copy.locating : searching ? copy.searching : copy.chatLoading}
                >
                  {searching || locating ? (
                    <p className="msg__searching" aria-hidden="true">
                      <span className="msg__spinner" />
                      {locating ? copy.locating : copy.searching}
                    </p>
                  ) : (
                    <p> </p>
                  )}
                </article>
              )}
            </div>
          </>
        ) : (
          <div className="chat__hero">
            <section className="chat__upcycling" aria-labelledby="chat-title">
              <header className="chat__upcycling-head">
                <h1 className="chat__upcycling-title" id="chat-title">
                  {upcycling.heroTitle}
                </h1>
                <p className="chat__upcycling-lead">{upcycling.heroTagline}</p>
              </header>
              <div className="chat__upcycling-section">
                <h2 className="chat__upcycling-subtitle">{upcycling.piecesTitle}</h2>
                <ul className="chat__pieces">
                  {upcycling.pieces.map((item) => (
                    <li className="chat__piece" key={item}>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="chat__upcycling-section">
                <h2 className="chat__upcycling-subtitle">{upcycling.serviceTitle}</h2>
                <p className="chat__upcycling-text">{upcycling.service}</p>
              </div>
              <div className="chat__upcycling-grid">
                <div className="chat__upcycling-section">
                  <h2 className="chat__upcycling-subtitle">{upcycling.conceptTitle}</h2>
                  <p className="chat__upcycling-text">{upcycling.concept}</p>
                </div>
                <div className="chat__upcycling-section">
                  <h2 className="chat__upcycling-subtitle">{upcycling.advantagesTitle}</h2>
                  <ul className="chat__upcycling-list">
                    {upcycling.advantages.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="chat__upcycling-section">
                <h2 className="chat__upcycling-subtitle">{upcycling.faqTitle}</h2>
                <dl className="chat__faq">
                  {upcycling.faq.map((item) => (
                    <div className="chat__faq-item" key={item.question}>
                      <dt className="chat__faq-question">{item.question}</dt>
                      <dd className="chat__faq-answer">{item.answer}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="chat__upcycling-section chat__contact">
                <h2 className="chat__upcycling-subtitle">{upcycling.contactTitle}</h2>
                <p className="chat__upcycling-text">{upcycling.contactText}</p>
                <div className="chat__contact-actions">
                  {instagramHref ? (
                    <a className="chat__contact-btn" href={instagramHref} target="_blank" rel="noreferrer noopener">
                      <InstagramIcon />
                      <span>{upcycling.instagramLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="chat__contact-btn"
                      disabled
                      data-pending-link="instagram"
                      title={upcycling.pendingLink}
                      aria-label={`${upcycling.instagramLabel} — ${upcycling.pendingLink}`}
                    >
                      <InstagramIcon />
                      <span>{upcycling.instagramLabel}</span>
                    </button>
                  )}
                  {emailUrl ? (
                    <a className="chat__contact-btn" href={emailUrl}>
                      <MailIcon />
                      <span>{upcycling.emailLabel}</span>
                    </a>
                  ) : (
                    <button
                      type="button"
                      className="chat__contact-btn"
                      disabled
                      data-pending-link="email"
                      title={upcycling.pendingLink}
                      aria-label={`${upcycling.emailLabel} — ${upcycling.pendingLink}`}
                    >
                      <MailIcon />
                      <span>{upcycling.emailLabel}</span>
                    </button>
                  )}
                </div>
              </div>
            </section>
          </div>
        )}
      </div>

      <div className="chat__footer">
        <form className="composer" onSubmit={submit} aria-busy={sending}>
          <input
            className="composer__input"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder={copy.placeholder}
            aria-label={copy.placeholder}
            autoComplete="off"
            autoCapitalize="sentences"
            enterKeyHint="send"
            inputMode="text"
            maxLength={4000}
          />
          <div className="composer__bar">
            <div className="composer__actions">
              <button
                type="button"
                className="iconbtn composer__voice"
                onClick={() => setShowVoiceConsent(true)}
                aria-label={copy.voice}
                title={copy.voice}
              >
                <VoiceIcon />
              </button>
              <button
                type="submit"
                className="iconbtn iconbtn--solid"
                disabled={!input.trim() || sending}
                aria-label={copy.send}
              >
                <SendIcon />
              </button>
            </div>
          </div>
        </form>
      </div>

      <VoiceConsent
        open={showVoiceConsent}
        onCancel={() => setShowVoiceConsent(false)}
        onContinue={() => {
          setShowVoiceConsent(false)
          void voice.start()
        }}
        onOpenLegal={onOpenLegal}
      />

      {voice.isOpen && (
        <div className="voice" role="dialog" aria-modal="true" aria-label={copy.voiceTitle}>
          <div className="voice__backdrop" onClick={voice.stop} aria-hidden="true" />
          <div className="voice__sheet">
            <div className="voice__head">
              <span>{copy.voiceTitle}</span>
              <button type="button" onClick={voice.stop} aria-label={copy.voiceStop}>
                <CloseIcon />
              </button>
            </div>
            <div className={`voice__orb voice__orb--${voice.status}`} aria-hidden="true">
              <VoiceIcon />
            </div>
            <p className="voice__status">{status}</p>
            {voice.status !== 'error' && <p className="voice__hint">{copy.voiceHint}</p>}
            {voice.transcript.length > 0 && (
              <div className="voice__transcript">
                <span>{copy.voiceTranscript}</span>
                {voice.transcript.map((line, index) => (
                  <div className="voice__line" key={`${line.role}-${index}`}>
                    {line.role === 'user' && <b>{copy.you}</b>}
                    <span>{line.text}</span>
                  </div>
                ))}
              </div>
            )}
            {voice.map && <MapBlock map={voice.map} openLabel={copy.openMap} />}
            <div className="voice__actions">
              <button type="button" className="btn btn--solid" onClick={voice.stop}>
                {copy.voiceStop}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
