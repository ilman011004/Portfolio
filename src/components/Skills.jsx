import { useState } from 'react'
import {
  SiBootstrap,
  SiDart,
  SiExpress,
  SiFirebase,
  SiFlutter,
  SiGit,
  SiGithub,
  SiJavascript,
  SiLaravel,
  SiMysql,
  SiNextdotjs,
  SiPhp,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiTailwindcss,
  SiVite,
} from 'react-icons/si'
import { capabilities, uiText } from '../data'

const techIcons = {
  Laravel: { Icon: SiLaravel, color: '#FF2D20' },
  PHP: { Icon: SiPhp, color: '#4F5B93' },
  React: { Icon: SiReact, color: '#087EA4' },
  'Next.js': { Icon: SiNextdotjs, color: 'currentColor' },
  'Express.js': { Icon: SiExpress, color: 'currentColor' },
  JavaScript: { Icon: SiJavascript, color: '#C59600' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952B3' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#0284C7' },
  Vite: { Icon: SiVite, color: '#646CFF' },
  Prisma: { Icon: SiPrisma, color: 'currentColor' },
  MySQL: { Icon: SiMysql, color: '#00758F' },
  PostgreSQL: { Icon: SiPostgresql, color: '#336791' },
  Firebase: { Icon: SiFirebase, color: '#DD2C00' },
  Flutter: { Icon: SiFlutter, color: '#02569B' },
  Dart: { Icon: SiDart, color: '#0175C2' },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: 'currentColor' },
}

const capabilityStacks = {
  '01': ['Laravel', 'PHP', 'Express.js', 'Prisma', 'PostgreSQL', 'MySQL', 'Firebase'],
  '02': ['React', 'Next.js', 'JavaScript', 'Tailwind CSS', 'Bootstrap', 'Vite'],
  '03': ['Flutter', 'Dart', 'GetX', 'Git', 'GitHub'],
}

export default function Skills({ lang }) {
  const [activeIdx, setActiveIdx] = useState(0)
  const sec = uiText[lang].sections.skills

  return (
    <section id="keahlian" className="border-b border-line bg-surface py-24 sm:py-32">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Quiet Editorial Header */}
        <div className="flex flex-col gap-3 border-b border-line pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{sec.label}</p>
            <h2 className="mt-2 font-display text-[clamp(2rem,4vw,3.35rem)] font-medium leading-[1.06] tracking-[-0.035em] text-ink">
              {sec.title}
            </h2>
          </div>
          <p className="font-mono text-xs text-muted">
            {lang === 'id'
              ? 'Arahkan kursor atau klik kolom untuk membuka detail'
              : 'Hover or select a column to expand details'}
          </p>
        </div>

        {/* Desktop: Patrick-Tischendorf-style Horizontal Expanding 3-Column Accordion */}
        <div className="mt-10 hidden min-h-[410px] md:flex">
          {capabilities.map((cap, idx) => {
            const isOpen = activeIdx === idx
            const stackItems = capabilityStacks[cap.num] || []

            return (
              <div
                key={cap.num}
                role="button"
                tabIndex={0}
                aria-expanded={isOpen}
                data-cursor={!isOpen ? (lang === 'id' ? 'Buka' : 'Expand') : undefined}
                onMouseEnter={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setActiveIdx(idx)
                  }
                }}
                style={{ flexGrow: isOpen ? 2.25 : 1 }}
                className={`group relative flex basis-0 cursor-pointer flex-col justify-between overflow-hidden py-8 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-offset-[-4px] ${
                  idx > 0 ? 'border-l border-line pl-8 lg:pl-11' : 'pr-6'
                } ${idx < capabilities.length - 1 ? 'pr-8 lg:pr-11' : ''}`}
              >
                {/* Top Index Row + Subtle Active Dot */}
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <span
                      className={`size-2 rounded-full transition-all duration-300 ${
                        isOpen ? 'scale-100 bg-accent' : 'scale-75 bg-line-strong/70 group-hover:bg-ink/40'
                      }`}
                      aria-hidden="true"
                    />
                    <span
                      className={`font-mono text-sm transition-colors duration-300 num ${
                        isOpen ? 'font-medium text-ink' : 'text-muted group-hover:text-ink'
                      }`}
                    >
                      {cap.num}
                    </span>
                  </div>
                </div>

                {/* Middle: Large Minimal Title + Animated Expanding Description */}
                <div className="mt-16 flex-1">
                  <h3
                    className={`font-display text-[clamp(1.7rem,2.45vw,2.45rem)] font-normal leading-[1.12] tracking-[-0.03em] transition-colors duration-300 ${
                      isOpen ? 'text-ink' : 'text-ink/75 group-hover:text-ink'
                    }`}
                  >
                    {cap.title[lang]}
                  </h3>

                  <div
                    aria-hidden={!isOpen}
                    className={`mt-7 max-w-[44ch] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isOpen
                        ? 'translate-y-0 opacity-100 delay-100'
                        : 'pointer-events-none translate-y-3 opacity-0'
                    }`}
                  >
                    <p className="text-[1.0625rem] leading-[1.68] text-ink-soft">
                      {cap.desc[lang]}
                    </p>

                    <ul className="mt-7 flex flex-wrap gap-2">
                      {stackItems.map((name) => {
                        const entry = techIcons[name]
                        return (
                          <li
                            key={name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink"
                          >
                            {entry && (
                              <entry.Icon size={13} color={entry.color} aria-hidden="true" />
                            )}
                            <span>{name}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                </div>

                {/* Subtle Bottom Index Cue on Collapsed Columns */}
                <div className="mt-6 h-5">
                  <span
                    className={`font-mono text-xs text-muted transition-opacity duration-300 ${
                      isOpen ? 'opacity-0' : 'opacity-0 group-hover:opacity-100'
                    }`}
                  >
                    {lang === 'id' ? 'Lihat detail →' : 'Expand →'}
                  </span>
                </div>
              </div>
            )
          })}
        </div>

        {/* Mobile: Clean Tap-to-Expand Vertical Accordion */}
        <div className="mt-8 divide-y divide-line border-b border-line md:hidden">
          {capabilities.map((cap, idx) => {
            const isOpen = activeIdx === idx
            const stackItems = capabilityStacks[cap.num] || []

            return (
              <div key={cap.num} className="py-6">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setActiveIdx(idx)}
                  className="flex w-full cursor-pointer items-baseline justify-between gap-4 text-left"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-mono text-xs text-accent-text num">{cap.num}</span>
                    <h3 className="font-display text-2xl font-normal tracking-[-0.025em] text-ink">
                      {cap.title[lang]}
                    </h3>
                  </div>
                  <span className="font-mono text-sm text-muted" aria-hidden="true">
                    {isOpen ? '−' : '+'}
                  </span>
                </button>

                {isOpen && (
                  <div className="mt-4 pl-8">
                    <p className="text-base leading-[1.68] text-ink-soft">{cap.desc[lang]}</p>
                    <ul className="mt-5 flex flex-wrap gap-2">
                      {stackItems.map((name) => {
                        const entry = techIcons[name]
                        return (
                          <li
                            key={name}
                            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink"
                          >
                            {entry && (
                              <entry.Icon size={13} color={entry.color} aria-hidden="true" />
                            )}
                            <span>{name}</span>
                          </li>
                        )
                      })}
                    </ul>
                  </div>
                )}
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
