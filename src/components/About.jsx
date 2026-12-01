import {
  LuAward,
  LuCode,
  LuDownload,
  LuGraduationCap,
  LuPalette,
  LuShieldCheck,
} from 'react-icons/lu'
import Section from './Section'
import Reveal from './Reveal'
import { education, intellectualProperty, pillars, profile, uiText } from '../data'

const pillarIcons = {
  code: LuCode,
  palette: LuPalette,
  shield: LuShieldCheck,
}

export default function About({ lang }) {
  const t = uiText[lang]
  const sec = t.sections.about

  return (
    <Section
      id="tentang"
      eyebrow={sec.eyebrow}
      title={sec.title}
      intro={sec.intro}
      tone="sheet"
    >
      {/* Top Split: Narrative + Credentials */}
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12">
        {/* Narrative & Quick Profile Facts */}
        <Reveal>
          <div className="space-y-4 text-base leading-relaxed text-ink/90 sm:text-[1.0625rem]">
            {profile.about[lang].map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <dl className="mt-8 divide-y divide-line rounded-2xl border border-line bg-canvas/60 px-5">
            {profile.facts.map((fact) => (
              <div
                key={fact.label.id}
                className="grid gap-1 py-3.5 sm:grid-cols-[9rem_1fr] sm:items-baseline sm:gap-4"
              >
                <dt className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
                  {fact.label[lang]}
                </dt>
                <dd className="text-sm font-semibold text-ink sm:text-[0.95rem]">
                  {fact.value[lang]}
                </dd>
              </div>
            ))}
          </dl>

          {profile.cv && (
            <div className="mt-7">
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2.5 rounded-full border-2 border-ink px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-sheet"
              >
                <LuDownload size={16} aria-hidden="true" />
                <span>{t.downloadCv} (PDF)</span>
              </a>
            </div>
          )}
        </Reveal>

        {/* Verified Academic & HKI Cards */}
        <div className="space-y-5">
          {/* Education Card */}
          <Reveal delay={80}>
            <div className="rounded-2xl border border-line bg-canvas/65 p-6">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
                    <LuGraduationCap size={22} aria-hidden="true" />
                  </span>
                  <div>
                    <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-cobalt">
                      {lang === 'id' ? 'Pendidikan' : 'Education'}
                    </p>
                    <h3 className="font-display text-lg font-bold leading-snug text-ink">
                      {education.school}
                    </h3>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-ink px-3 py-1 font-mono text-xs font-semibold text-sheet">
                  {education.period}
                </span>
              </div>

              <div className="mt-4 flex flex-wrap items-center gap-2.5">
                <span className="text-sm font-semibold text-ink">
                  {education.degree[lang]}
                </span>
                <span className="text-line">•</span>
                <span className="rounded-md bg-cobalt px-2.5 py-0.5 font-mono text-xs font-bold text-white">
                  {lang === 'id' ? 'IPK' : 'GPA'} {education.gpa}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {education.notes[lang]}
              </p>
            </div>
          </Reveal>

          {/* Registered Software Copyright (HKI) Card */}
          <Reveal delay={140}>
            <div className="dark-grid relative overflow-hidden rounded-2xl bg-ink p-6 text-sheet shadow-md">
              <div className="flex items-start gap-3.5">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-marigold/15 text-marigold ring-1 ring-marigold/30">
                  <LuAward size={22} aria-hidden="true" />
                </span>
                <div>
                  <span className="inline-block rounded-full bg-marigold px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-ink">
                    {intellectualProperty.badge[lang]}
                  </span>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-white">
                    {intellectualProperty.title}
                  </h3>
                  <p className="mt-0.5 font-mono text-xs text-slate-300">
                    {intellectualProperty.kind[lang]} · {intellectualProperty.date[lang]}
                  </p>
                </div>
              </div>
              <p className="mt-3.5 text-sm leading-relaxed text-slate-300">
                {intellectualProperty.description[lang]}
              </p>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Bottom 3-Column Engineering & Design Pillars */}
      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {pillars.map((pillar, idx) => {
          const Icon = pillarIcons[pillar.icon]
          return (
            <Reveal key={pillar.id} delay={idx * 70}>
              <div className="group h-full rounded-2xl border border-line bg-sheet p-6 transition-all duration-200 hover:-translate-y-1 hover:border-cobalt/40 hover:shadow-[0_18px_40px_-24px_rgba(37,70,240,0.28)]">
                <div className="flex items-center justify-between">
                  <span className="grid size-11 place-items-center rounded-xl bg-canvas text-ink transition-colors group-hover:bg-cobalt group-hover:text-white">
                    {Icon && <Icon size={20} aria-hidden="true" />}
                  </span>
                  <span className="font-mono text-xs font-semibold text-muted">
                    {pillar.id}
                  </span>
                </div>
                <h3 className="mt-5 font-display text-xl font-bold text-ink">
                  {pillar.title[lang]}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {pillar.desc[lang]}
                </p>
              </div>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
