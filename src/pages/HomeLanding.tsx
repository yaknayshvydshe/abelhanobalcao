import { WhatsAppIcon } from '@/components/WhatsAppIcon'
import { client } from '@/data/client'
import { t } from '@/i18n'

export function HomeLanding() {
  const copy = t.site.home

  return (
    <div className="home">
      <section className="home-hero" aria-labelledby="hero-title">
        <div className="home-wrap hero__inner">
          <h1 className="hero__title" id="hero-title">
            {copy.hero.title}
          </h1>
          <p className="hero__subtitle">{copy.hero.subtitle}</p>
          <div className="hero__actions">
            <a
              className="home-btn-primary"
              href={client.whatsapp.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <WhatsAppIcon size={22} />
              <span>{copy.hero.primaryCta}</span>
            </a>
            <a className="hero__secondary" href={`#${copy.services.id}`}>
              {copy.hero.secondaryCta}
            </a>
          </div>
          <p className="hero__support">{copy.hero.support}</p>
        </div>
      </section>

      <section className="home-section" id={copy.services.id} aria-labelledby="services-title">
        <div className="home-wrap">
          <h2 className="home-section__title" id="services-title">
            {copy.services.title}
          </h2>
          <ul className="service-grid">
            {copy.services.items.map((item) => (
              <li className="service-card" key={item.label}>
                <img
                  className="service-card__img"
                  src={item.image.src}
                  alt={item.image.alt}
                  width={item.image.width}
                  height={item.image.height}
                  loading="lazy"
                  decoding="async"
                />
                <div className="service-card__body">
                  <h3>{item.label}</h3>
                  <p>{item.description}</p>
                </div>
              </li>
            ))}
          </ul>
          <p className="services-note">{copy.services.note}</p>
        </div>
      </section>

      <section className="home-section" id="como-funciona" aria-labelledby="steps-title">
        <div className="home-wrap">
          <h2 className="home-section__title" id="steps-title">
            {copy.steps.title}
          </h2>
          <ol className="steps-list">
            {copy.steps.items.map((step, index) => (
              <li className="step" key={step.title}>
                <span className="step__number" aria-hidden="true">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div className="step__body">
                  <h3>{step.title}</h3>
                  <p>{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="home-section" id="por-que-consertar" aria-labelledby="reasons-title">
        <div className="home-wrap">
          <h2 className="home-section__title" id="reasons-title">
            {copy.reasons.title}
          </h2>
          <ul className="reasons-grid">
            {copy.reasons.items.map((item) => (
              <li className="reason" key={item.strong}>
                <p>
                  <strong>{item.strong}</strong>
                  {item.rest}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="home-section" id="perguntas" aria-labelledby="faq-title">
        <div className="home-wrap">
          <h2 className="home-section__title" id="faq-title">
            {copy.faq.title}
          </h2>
          <div className="faq-list">
            {copy.faq.items.map((item) => (
              <details className="faq-item" key={item.question}>
                <summary className="faq-item__q">{item.question}</summary>
                <p className="faq-item__a">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="home-section" id="quem-faz" aria-labelledby="about-title">
        <div className="home-wrap about">
          <div className="about__text">
            <h2 className="home-section__title" id="about-title">
              {copy.about.title}
            </h2>
            {copy.about.paragraphs.map((paragraph) => (
              <p className="about__p" key={paragraph}>
                {paragraph}
              </p>
            ))}
          </div>
          <figure className="about__figure">
            <img
              className="about__img"
              src={copy.about.image.src}
              alt={copy.about.image.alt}
              width={copy.about.image.width}
              height={copy.about.image.height}
              loading="lazy"
              decoding="async"
            />
          </figure>
        </div>
      </section>
    </div>
  )
}
