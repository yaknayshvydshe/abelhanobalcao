import { Reveal } from '@/components/Reveal'
import { t } from '@/i18n'

export function CaseStudy() {
  return (
    <section className="section section--alt" aria-labelledby="case-title">
      <div className="wrap">
        <header className="section__head">
          <p className="eyebrow">{t.case.eyebrow}</p>
          <h2 className="section__title" id="case-title">
            {t.case.title}
          </h2>
          <p className="section__lead">{t.case.lead}</p>
        </header>

        <div className="case">
          <Reveal className="case__flow">
            <pre className="case__ascii" aria-hidden="true">
              {t.case.diagram}
            </pre>
            <p className="case__caption">{t.case.caption}</p>
          </Reveal>

          <ol className="case__list">
            {t.case.decisions.map((decision, index) => (
              <li key={decision.title}>
                <span className="case__num">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3>{decision.title}</h3>
                  <p>{decision.body}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <p className="case__foot">{t.case.foot}</p>
      </div>
    </section>
  )
}
