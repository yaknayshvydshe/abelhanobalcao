import { profile } from '@/data/profile'
import { Honeycomb } from '@/components/Honeycomb'
import { t } from '@/i18n'

export function Hero() {
  return (
    <section className="hero" id="top">
      <Honeycomb />
      <div className="wrap">
        <h1 className="hero__title">
          {t.hero.title}
          <em>{t.hero.accent}</em>
        </h1>

        <p className="hero__lead">{t.hero.lead}</p>

        <div className="hero__actions">
          <a className="btn btn--solid" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
      </div>

      <div className="wrap">
        <dl className="metrics">
          {t.metrics.map((metric) => (
            <div className="metrics__item" key={metric.label}>
              <dt className="metrics__label">{metric.label}</dt>
              <dd className="metrics__value">{metric.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
