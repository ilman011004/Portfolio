import { useId } from 'react'
import {
  SiBootstrap,
  SiDart,
  SiExpress,
  SiFigma,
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
import { LuLayers, LuPalette, LuServer, LuSmartphone } from 'react-icons/lu'
import Section from './Section'
import Reveal from './Reveal'
import { skillCategories, uiText } from '../data'

function CanvaIcon({ size = 18 }) {
  const gradId = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00C4CC" />
          <stop offset="1" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="12" fill={`url(#${gradId})`} />
      <text
        x="12"
        y="16.8"
        textAnchor="middle"
        fontSize="13.5"
        fontWeight="700"
        fontFamily="Georgia, serif"
        fontStyle="italic"
        fill="#fff"
      >
        C
      </text>
    </svg>
  )
}

function GetXIcon({ size = 18 }) {
  return (
    <span
      style={{ width: size, height: size }}
      className="grid place-items-center rounded bg-[#7C3AED] font-mono text-[10px] font-bold text-white"
      aria-hidden="true"
    >
      G
    </span>
  )
}

const techIcons = {
  Laravel: { Icon: SiLaravel, color: '#FF2D20' },
  PHP: { Icon: SiPhp, color: '#777BB4' },
  React: { Icon: SiReact, color: '#087EA4' },
  'Next.js': { Icon: SiNextdotjs, color: '#0e1320' },
  'Express.js': { Icon: SiExpress, color: '#0e1320' },
  JavaScript: { Icon: SiJavascript, color: '#D4A500' },
  Bootstrap: { Icon: SiBootstrap, color: '#7952B3' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  Vite: { Icon: SiVite, color: '#646CFF' },
  Prisma: { Icon: SiPrisma, color: '#2D3748' },
  MySQL: { Icon: SiMysql, color: '#00758F' },
  PostgreSQL: { Icon: SiPostgresql, color: '#336791' },
  Firebase: { Icon: SiFirebase, color: '#DD2C00' },
  Flutter: { Icon: SiFlutter, color: '#02569B' },
  Dart: { Icon: SiDart, color: '#0175C2' },
  GetX: { Icon: GetXIcon },
  Figma: { Icon: SiFigma, color: '#F24E1E' },
  Canva: { Icon: CanvaIcon },
  Git: { Icon: SiGit, color: '#F05032' },
  GitHub: { Icon: SiGithub, color: '#0e1320' },
}

const categoryIcons = {
  layers: LuLayers,
  server: LuServer,
  smartphone: LuSmartphone,
  palette: LuPalette,
}

function MarqueeTrack({ items, hidden }) {
  return (
    <ul className="flex shrink-0 items-center gap-3 pr-3" aria-hidden={hidden || undefined}>
      {items.map((name) => {
        const entry = techIcons[name]
        return (
          <li
            key={name}
            className="flex items-center gap-2.5 rounded-full border border-line bg-sheet px-4 py-2 text-sm font-semibold text-ink shadow-2xs"
          >
            {entry && <entry.Icon size={17} color={entry.color} aria-hidden="true" />}
            <span className="whitespace-nowrap">{name}</span>
          </li>
        )
      })}
    </ul>
  )
}

export default function Skills({ lang }) {
  const sec = uiText[lang].sections.skills
  const allItems = skillCategories.flatMap((c) => c.items)

  return (
    <Section id="keahlian" eyebrow={sec.eyebrow} title={sec.title} intro={sec.intro}>
      {/* Scannable 4-Category Bento Grid */}
      <div className="grid gap-5 md:grid-cols-2">
        {skillCategories.map((cat, idx) => {
          const CatIcon = categoryIcons[cat.icon]
          return (
            <Reveal key={cat.id} delay={idx * 65}>
              <div className="h-full rounded-2xl border border-line bg-sheet p-6 transition-all duration-200 hover:border-cobalt/35 hover:shadow-[0_16px_36px_-24px_rgba(14,19,32,0.18)]">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-cobalt-soft text-cobalt">
                      {CatIcon && <CatIcon size={19} aria-hidden="true" />}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-bold text-ink">
                        {cat.title[lang]}
                      </h3>
                      <p className="text-xs text-muted">{cat.subtitle[lang]}</p>
                    </div>
                  </div>
                  <span className="rounded-full bg-canvas px-2.5 py-0.5 font-mono text-xs font-semibold text-muted">
                    {cat.items.length}
                  </span>
                </div>

                <ul className="mt-5 flex flex-wrap gap-2">
                  {cat.items.map((name) => {
                    const entry = techIcons[name]
                    return (
                      <li
                        key={name}
                        className="inline-flex items-center gap-2 rounded-xl border border-line/90 bg-canvas/70 px-3.5 py-2 text-sm font-semibold text-ink transition-colors hover:border-cobalt/40 hover:bg-sheet"
                      >
                        {entry && <entry.Icon size={17} color={entry.color} aria-hidden="true" />}
                        <span>{name}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </Reveal>
          )
        })}
      </div>

      {/* Subtle Continuous Stack Ribbon */}
      <div className="marquee-wrap mt-10 overflow-hidden py-1" aria-hidden="true">
        <div className="marquee flex w-max">
          <MarqueeTrack items={allItems} />
          <MarqueeTrack items={allItems} hidden />
        </div>
      </div>
    </Section>
  )
}
