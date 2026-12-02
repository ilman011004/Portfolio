import { useState } from 'react'
import { experiences, organizations, uiText } from '../data'

export default function Experience({ lang }) {
  const [tab, setTab] = useState('work')
  const t = uiText[lang]
  const sec = t.sections.experience
  const list = tab === 'work' ? experiences : organizations

  return (
    <section id="pengalaman" className="border-b border-line bg-ground py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{sec.label}</p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">
              {sec.title}
            </h2>
          </div>

          <div
            role="tablist"
            aria-label={lang === 'id' ? 'Kategori pengalaman' : 'Experience category'}
            className="flex items-center gap-6 border-b border-line"
          >
            <button
              type="button"
              role="tab"
              aria-selected={tab === 'work'}
              onClick={() => setTab('work')}
              className={`relative -mb-px min-h-[44px] cursor-pointer pb-2.5 text-[0.9375rem] font-medium transition-colors ${
                tab === 'work' ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <span>{t.expTabs.work}</span>
              <span className="ml-1.5 font-mono text-xs text-muted num">
                {String(experiences.length).padStart(2, '0')}
              </span>
              {tab === 'work' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={tab === 'org'}
              onClick={() => setTab('org')}
              className={`relative -mb-px min-h-[44px] cursor-pointer pb-2.5 text-[0.9375rem] font-medium transition-colors ${
                tab === 'org' ? 'text-ink' : 'text-muted hover:text-ink'
              }`}
            >
              <span>{t.expTabs.org}</span>
              <span className="ml-1.5 font-mono text-xs text-muted num">
                {String(organizations.length).padStart(2, '0')}
              </span>
              {tab === 'org' && (
                <span className="absolute inset-x-0 bottom-0 h-[2px] bg-accent" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        <ol className="mt-12 divide-y divide-line border-y border-line">
          {list.map((item, idx) => (
            <li
              key={item.role.id + item.period.id}
              className="group grid gap-4 py-8 transition-colors hover:bg-surface/40 md:grid-cols-12 md:gap-8 md:px-4 md:py-10"
            >
              <div className="md:col-span-4">
                <div className="flex items-baseline gap-3">
                  <span className="font-mono text-xs text-muted num">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <p className="font-mono text-sm font-medium text-ink num">
                    {item.period[lang]}
                  </p>
                </div>
                <p className="mt-1.5 pl-7 text-sm text-muted">
                  {item.place}
                  {item.duration && (
                    <>
                      <span className="mx-1.5 text-line-strong" aria-hidden="true">
                        ·
                      </span>
                      <span>{item.duration[lang]}</span>
                    </>
                  )}
                </p>
                <p className="mt-2 pl-7 font-mono text-xs text-accent-text">
                  {item.kind[lang]}
                </p>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-display text-xl font-medium leading-snug tracking-[-0.02em] text-ink sm:text-2xl">
                  {item.role[lang]}
                </h3>
                <p className="mt-1 text-[0.9375rem] font-medium text-muted">
                  {item.org}
                </p>

                <ul className="mt-4 max-w-[62ch] space-y-2 text-base leading-[1.65] text-ink-soft">
                  {item.points[lang].map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className="mt-[0.7rem] h-px w-3 shrink-0 bg-line-strong"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
