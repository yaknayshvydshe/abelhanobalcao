import { useEffect, useState } from 'react'
import { Honeycomb } from '@/components/Honeycomb'
import { t } from '@/i18n'
import { storeHeaders } from '@/lib/store'

type Place = { name: string; distance: string; tag: string }
type Group = { category: string; items: Place[] }

const unavailableText =
  t.locale === 'pt'
    ? 'O agente não respondeu. Verifique se o gateway está no ar e se a chave do modelo está configurada.'
    : 'El agente no respondió. Verifica si el gateway está activo y la clave del modelo configurada.'

const parseGroups = (raw: string): Group[] => {
  const clean = raw.trim().replace(/^```(?:json)?/i, '').replace(/```$/, '')
  const start = clean.indexOf('{')
  const end = clean.lastIndexOf('}')
  if (start < 0 || end <= start) return []

  try {
    const parsed = JSON.parse(clean.slice(start, end + 1)) as { groups?: unknown }
    return Array.isArray(parsed.groups) ? (parsed.groups as Group[]) : []
  } catch {
    return []
  }
}

export function ChatHome() {
  const copy = t.site.chat
  const [value, setValue] = useState('')
  const [model, setModel] = useState(copy.model)
  const [thinking, setThinking] = useState(false)
  const [groups, setGroups] = useState<Group[]>([])
  const [partial, setPartial] = useState('')
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let alive = true
    fetch('/api/ai/model')
      .then((r) => (r.ok ? r.json() : null))
      .then((d: { model?: unknown } | null) => {
        if (alive && d && typeof d.model === 'string' && d.model.length > 0) setModel(d.model)
      })
      .catch(() => undefined)
    return () => {
      alive = false
    }
  }, [])

  const search = async (query: string) => {
    setThinking(true)
    setGroups([])
    setPartial('')
    setFailed(false)

    try {
      const response = await fetch(`/api/ai/stream?q=${encodeURIComponent(query)}`, { headers: storeHeaders() })
      if (!response.ok || !response.body) {
        setFailed(true)
        return
      }

      const reader = response.body.getReader()
      const decoder = new TextDecoder()
      let buffer = ''
      let text = ''

      while (true) {
        const { done, value } = await reader.read()
        if (done) break

        buffer += decoder.decode(value, { stream: true })
        const blocks = buffer.split('\n\n')
        buffer = blocks.pop() ?? ''

        for (const block of blocks) {
          const event = /^event: (.+)$/m.exec(block)?.[1]
          const dataLine = /^data: (.+)$/m.exec(block)?.[1]
          if (!event || !dataLine) continue

          const payload = JSON.parse(dataLine) as { text?: string; code?: string }

          if (event === 'delta' && payload.text) {
            text += payload.text
            setThinking(false)
            setPartial(text)
          }

          if (event === 'error') {
            setFailed(true)
            setThinking(false)
            return
          }
        }
      }

      const parsed = parseGroups(text)
      if (parsed.length > 0) {
        setGroups(parsed)
        setPartial('')
      } else if (text.trim().length === 0) {
        setFailed(true)
      }
    } catch {
      setFailed(true)
    } finally {
      setThinking(false)
    }
  }

  return (
    <section className="chat" aria-labelledby="chat-title">
      <Honeycomb className="chat__mesh" />
      <div className="chat__glow" aria-hidden="true" />

      <div className="chat__center">
        <img className="chat__mark" src="/abelha.svg" alt="" />
        <h1 className="chat__title" id="chat-title">
          {copy.title}
        </h1>

        <form
          className="composer"
          onSubmit={(event) => {
            event.preventDefault()
            const query = value.trim()
            if (query.length > 0) void search(query)
          }}
        >
          <label className="sr-only" htmlFor="chat-input">
            {copy.placeholder}
          </label>
          <input
            className="composer__input"
            id="chat-input"
            name="message"
            type="text"
            autoComplete="off"
            placeholder={copy.placeholder}
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />

          <div className="composer__bar">
            <button className="iconbtn" type="button" aria-label={copy.attach}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M8 12.5 14.5 6a4 4 0 1 1 5.7 5.7l-8.5 8.5a6 6 0 0 1-8.5-8.5L11 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </button>

            <span className="composer__model">
              <span className="composer__dot" aria-hidden="true" />
              {model}
            </span>

            <button className="iconbtn iconbtn--solid" type="submit" aria-label={copy.send}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path
                  d="M12 19V5M12 5l-6 6M12 5l6 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
        </form>

        {thinking && (
          <p className="chat__thinking" role="status">
            <span className="chat__dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            {copy.thinking}
          </p>
        )}

        {!thinking && failed && <p className="chat__thinking">{unavailableText}</p>}

        {!thinking && partial.length > 0 && <p className="chat__partial">{partial}</p>}

        {!thinking && groups.length > 0 && (
          <div className="results">
            {groups.map((group) => (
              <div className="results__group" key={group.category}>
                <h2 className="results__title">{group.category}</h2>
                <ul className="results__list">
                  {group.items.map((item) => (
                    <li key={item.name + item.distance}>
                      <span className="results__name">{item.name}</span>
                      <span className="results__meta">
                        {item.tag} · {item.distance}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        <div className="chips">
          {copy.chips.map((chip) => (
            <button
              key={chip}
              className="chip"
              type="button"
              onClick={() => {
                setValue(chip)
                void search(chip)
              }}
            >
              <span className="chip__plus" aria-hidden="true">
                ✦
              </span>
              {chip}
            </button>
          ))}
        </div>
      </div>
    </section>
  )
}
