import { useEffect, useRef, useState } from 'react'
import { LuArrowRight, LuDownload } from 'react-icons/lu'
import HeroCanvas from './HeroCanvas'
import { profile, uiText } from '../data'

function formatWitaTime() {
  try {
    return new Intl.DateTimeFormat('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false,
      timeZone: 'Asia/Makassar',
    }).format(new Date())
  } catch {
    return '08:00'
  }
}

export default function Hero({ lang, theme = 'light' }) {
  const [fxActive, setFxActive] = useState(true)
  const [clock, setClock] = useState(() => formatWitaTime())
  const pointerRef = useRef({ x: 0.54, y: 0.46, inside: false })
  const t = uiText[lang]

  useEffect(() => {
    const id = setInterval(() => setClock(formatWitaTime()), 30000)
    return () => clearInterval(id)
  }, [])

  const onPointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (rect.width <= 0 || rect.height <= 0) return
    pointerRef.current = {
      x: (e.clientX - rect.left) / rect.width,
      y: (e.clientY - rect.top) / rect.height,
      inside: true,
    }
  }

  const onPointerLeave = () => {
    pointerRef.current = { ...pointerRef.current, inside: false }
  }

  return (
    <section
      onPointerMove={onPointerMove}
      onPointerLeave={onPointerLeave}
      className="relative overflow-hidden border-b border-line bg-ground"
    >
      {/* Interactive Ink-Stream Canvas reacting to cursor */}
      <HeroCanvas active={fxActive} pointerRef={pointerRef} theme={theme} />

      <div className="relative z-10 mx-auto flex min-h-[100svh] max-w-[1360px] flex-col justify-between px-5 pb-10 pt-8 sm:px-8 sm:pb-12 sm:pt-9 lg:px-12">
        {/* Top Metadata Line (Left-anchored so top-right floating Vandana Menu pill stays completely clear) */}
        <div className="hero-sub-enter flex flex-col gap-1.5 pr-44 font-mono text-xs text-muted sm:flex-row sm:flex-wrap sm:items-center sm:gap-x-5 sm:pr-64">
          <div className="flex items-center gap-2.5">
            <span className="size-2 rounded-full bg-accent" aria-hidden="true" />
            <span>{profile.availability[lang]}</span>
          </div>
          <span className="hidden text-line-strong sm:inline" aria-hidden="true">
            ·
          </span>
          <div className="flex items-center gap-2.5 num">
            <span>{profile.location[lang]}</span>
            <span className="text-line-strong" aria-hidden="true">
              /
            </span>
            <span className="text-ink">{clock} WITA</span>
          </div>
        </div>

        {/* Center Monumental Staggered Display Typography */}
        <div className="my-auto py-12 sm:py-16">
          <h1 className="font-display font-medium uppercase leading-[0.88] tracking-[-0.045em] text-ink">
            <span className="mask-line">
              <span className="hero-word-1 text-[clamp(3.2rem,12vw,10.8rem)]">
                Fullstack
              </span>
            </span>
            <span className="mask-line mt-1 sm:mt-2 sm:text-right">
              <span className="hero-word-2 text-[clamp(3.2rem,12vw,10.8rem)]">
                Developer<span className="text-accent">.</span>
              </span>
            </span>
          </h1>
        </div>

        {/* Bottom Anchor Strip: Actions + Summary + Canvas FX Toggle */}
        <div className="hero-sub-enter grid gap-6 border-t border-line pt-6 lg:grid-cols-12 lg:items-end">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center lg:col-span-5">
            <a href="#proyek" className="pill-primary w-full sm:w-auto">
              <span>{t.viewProjects}</span>
              <LuArrowRight size={16} className="arrow-nudge" aria-hidden="true" />
            </a>

            {profile.cv && (
              <a href={profile.cv} download className="pill-secondary w-full sm:w-auto">
                <LuDownload size={15} aria-hidden="true" />
                <span>{t.downloadCv}</span>
              </a>
            )}
          </div>

          <p className="max-w-[46ch] text-[0.9375rem] leading-[1.6] text-ink-soft lg:col-span-5">
            {profile.heroSummary[lang]}
          </p>

          <div className="flex items-center justify-between gap-4 lg:col-span-2 lg:justify-end">
            <span className="font-mono text-xs text-muted lg:hidden">
              {lang === 'id' ? 'Gulir ke bawah ↓' : 'Scroll ↓'}
            </span>
            <button
              type="button"
              onClick={() => setFxActive((v) => !v)}
              aria-pressed={fxActive}
              aria-label={
                fxActive
                  ? lang === 'id'
                    ? 'Jeda efek kanvas'
                    : 'Pause canvas motion'
                  : lang === 'id'
                    ? 'Aktifkan efek kanvas'
                    : 'Resume canvas motion'
              }
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-full border border-line-strong bg-ground/90 px-3 font-mono text-[11px] uppercase tracking-wider text-ink transition-colors hover:border-ink"
            >
              <span
                className={`size-2 rounded-full transition-colors ${
                  fxActive ? 'bg-accent' : 'bg-line-strong'
                }`}
                aria-hidden="true"
              />
              <span>{fxActive ? 'FX ON' : 'FX OFF'}</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
