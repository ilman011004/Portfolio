import { useState } from 'react'
import { LuBriefcase, LuBuilding2, LuMapPin, LuUsers } from 'react-icons/lu'
import Section from './Section'
import Reveal from './Reveal'
import { experiences, organizations, uiText } from '../data'

const kindStyle = {
  Pengembangan: 'bg-cobalt text-white',
  Desain: 'bg-marigold text-ink',
  Administrasi: 'bg-ink text-sheet',
  Pelatihan: 'bg-emerald/15 text-[#047857] border border-emerald/30',
  Kepemimpinan: 'bg-cobalt-soft text-cobalt',
  'Komunitas Tech': 'bg-ink text-sheet',
}

export default function Experience({ lang }) {
  const [tab, setTab] = useState('work')
  const t = uiText[lang]
  const sec = t.sections.experience
  const list = tab === 'work' ? experiences : organizations

  return (
    <Section
      id="pengalaman"
      eyebrow={sec.eyebrow}
      title={sec.title}
      intro={sec.intro}
      rightSlot={
        <div
          role="tablist"
          aria-label="Kategori pengalaman"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-line bg-sheet p-1.5 shadow-2xs"
        >
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'work'}
            onClick={() => setTab('work')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              tab === 'work'
                ? 'bg-ink text-sheet shadow-xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            <LuBriefcase size={15} aria-hidden="true" />
            <span>{t.expTabs.work}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                tab === 'work' ? 'bg-white/15 text-marigold' : 'bg-canvas text-muted'
              }`}
            >
              {experiences.length}
            </span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={tab === 'org'}
            onClick={() => setTab('org')}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
              tab === 'org'
                ? 'bg-ink text-sheet shadow-xs'
                : 'text-muted hover:text-ink'
            }`}
          >
            <LuUsers size={15} aria-hidden="true" />
            <span>{t.expTabs.org}</span>
            <span
              className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                tab === 'org' ? 'bg-white/15 text-marigold' : 'bg-canvas text-muted'
              }`}
            >
              {organizations.length}
            </span>
          </button>
        </div>
      }
    >
      <ol className="relative space-y-6 border-l-2 border-line pl-6 sm:pl-9">
        {list.map((item, idx) => {
          const badgeLabel = lang === 'id' ? item.kind : item.kindEn
          const badgeClass = kindStyle[item.kind] || 'bg-canvas text-ink border border-line'
          return (
            <li key={item.role.id + item.period.id} className="relative">
              {/* Timeline Node */}
              <span
                className={`absolute -left-[32px] top-6 size-3.5 rounded-full border-2 sm:-left-[44px] ${
                  idx === 0
                    ? 'border-cobalt bg-cobalt ring-4 ring-cobalt-soft'
                    : 'border-ink bg-sheet'
                }`}
                aria-hidden="true"
              />

              <Reveal delay={idx * 55}>
                <article className="rounded-2xl border border-line bg-sheet p-5 shadow-2xs transition-all duration-200 hover:border-cobalt/35 hover:shadow-[0_14px_34px_-22px_rgba(14,19,32,0.18)] sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2.5">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-mono text-xs font-semibold text-ink">
                        {item.period[lang]}
                      </span>
                      {item.duration && (
                        <span className="rounded-md bg-canvas px-2 py-0.5 font-mono text-[11px] font-medium text-muted">
                          {item.duration[lang]}
                        </span>
                      )}
                    </div>
                    <span
                      className={`rounded-full px-3 py-0.5 text-xs font-semibold ${badgeClass}`}
                    >
                      {badgeLabel}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-bold leading-snug tracking-tight text-ink sm:text-2xl">
                    {item.role[lang]}
                  </h3>

                  <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-ink/80">
                      <LuBuilding2 size={14} className="text-cobalt" aria-hidden="true" />
                      <span>{item.org}</span>
                    </span>
                    <span className="inline-flex items-center gap-1 text-muted">
                      <LuMapPin size={13} aria-hidden="true" />
                      <span>{item.place}</span>
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 border-t border-line/80 pt-4 text-sm leading-relaxed text-muted sm:text-[0.95rem]">
                    {item.points[lang].map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 size-1.5 shrink-0 rounded-full bg-cobalt"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
