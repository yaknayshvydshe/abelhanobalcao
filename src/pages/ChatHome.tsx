import { useState } from 'react'
import { Honeycomb } from '@/components/Honeycomb'
import { t } from '@/i18n'
import { pageHref } from '@/site/routes'

export function ChatHome() {
  const copy = t.site.chat
  const [value, setValue] = useState('')
  const [sent, setSent] = useState(false)

  return (
    <section className="chat" aria-labelledby="chat-title">
      <Honeycomb className="chat__mesh" />
      <div className="chat__glow" aria-hidden="true" />

      <div className="chat__top">
        <a className="chat__pill" href={pageHref(t.locale, 'api')}>
          {copy.classic} ↗
        </a>
      </div>

      <div className="chat__center">
        <img className="chat__mark" src="/abelha.svg" alt="" />
        <h1 className="chat__title" id="chat-title">
          {copy.title}
        </h1>

        <form
          className="composer"
          onSubmit={(event) => {
            event.preventDefault()
            if (value.trim().length > 0) setSent(true)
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
            onChange={(event) => {
              setValue(event.target.value)
              setSent(false)
            }}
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
              {copy.model}
              <span aria-hidden="true">⌄</span>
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

        {sent && <p className="chat__demo">{copy.demo}</p>}

        <div className="chips">
          {copy.chips.map((chip) => (
            <button
              key={chip}
              className="chip"
              type="button"
              onClick={() => {
                setValue(chip)
                setSent(false)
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

      <p className="chat__foot">
        {copy.foot}{' '}
        <a href={pageHref(t.locale, 'api')}>
          {copy.footLink} ↗
        </a>
      </p>
    </section>
  )
}
