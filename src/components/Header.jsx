import { useEffect, useState } from 'react'
import { LuDownload, LuMenu, LuX } from 'react-icons/lu'
import { profile, uiText } from '../data'

export default function Header({ lang, setLang }) {
  const [open, setOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [progress, setProgress] = useState(0)
  const [scrolled, setScrolled] = useState(false)
  const t = uiText[lang]

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 12)
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      setProgress(docHeight > 0 ? Math.min(100, (y / docHeight) * 100) : 0)

      const sections = t.nav
        .map((item) => document.querySelector(item.href))
        .filter(Boolean)

      let current = ''
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= 140) {
          current = `#${sec.id}`
        }
      }
      setActiveId(current)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [t.nav])

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-200 ${
        scrolled
          ? 'border-b border-line/90 bg-sheet/90 shadow-[0_4px_24px_-12px_rgba(14,19,32,0.12)] backdrop-blur-md'
          : 'border-b border-line/70 bg-canvas/85 backdrop-blur-md'
      }`}
    >
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5 sm:px-6"
        aria-label="Navigasi utama"
      >
        {/* Brand Monogram */}
        <a href="#" className="group flex items-center gap-2.5">
          <span className="relative grid size-9 place-items-center rounded-xl bg-ink font-display text-sm font-extrabold tracking-tight text-sheet transition-transform duration-200 group-hover:scale-105">
            {profile.initials}
            <span
              className="absolute -right-0.5 -top-0.5 size-2.5 rounded-full border-2 border-canvas bg-marigold"
              aria-hidden="true"
            />
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-display text-[1.05rem] font-extrabold tracking-tight text-ink">
              {profile.name}
            </span>
            <span className="hidden font-mono text-[11px] font-medium text-muted sm:block">
              Fullstack &amp; UI/UX
            </span>
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-1 lg:flex">
          {t.nav.map((item) => {
            const isActive = activeId === item.href
            return (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={`rounded-full px-3.5 py-1.5 text-sm font-semibold transition-all ${
                    isActive
                      ? 'bg-ink text-sheet'
                      : 'text-muted hover:bg-ink/5 hover:text-ink'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5">
          {/* Language Toggle */}
          <div
            role="group"
            aria-label="Pilih bahasa"
            className="inline-flex items-center rounded-full border border-line bg-sheet p-0.5 text-xs font-semibold shadow-2xs"
          >
            {['id', 'en'].map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setLang(code)}
                aria-pressed={lang === code}
                className={`rounded-full px-2.5 py-1 font-mono uppercase transition-colors ${
                  lang === code
                    ? 'bg-cobalt text-white'
                    : 'text-muted hover:text-ink'
                }`}
              >
                {code}
              </button>
            ))}
          </div>

          {/* Direct CV CTA (Desktop) */}
          {profile.cv && (
            <a
              href={profile.cv}
              download
              className="hidden items-center gap-2 rounded-full bg-ink px-4 py-2 text-sm font-semibold text-sheet transition-all hover:bg-cobalt sm:inline-flex"
            >
              <LuDownload size={15} aria-hidden="true" />
              <span>{t.downloadCv}</span>
            </a>
          )}

          {/* Mobile Menu Button */}
          <button
            type="button"
            className="grid size-10 place-items-center rounded-xl border border-line bg-sheet text-ink transition-colors hover:border-ink lg:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <LuX size={20} /> : <LuMenu size={20} />}
          </button>
        </div>
      </nav>

      {/* Scroll Progress Bar */}
      <div className="h-[2px] w-full bg-transparent" aria-hidden="true">
        <div
          className="h-full bg-cobalt transition-[width] duration-75"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Mobile Drawer */}
      {open && (
        <div
          id="menu-mobile"
          className="border-t border-line bg-sheet px-5 py-4 shadow-lg lg:hidden"
        >
          <ul className="space-y-1">
            {t.nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold transition-colors ${
                    activeId === item.href
                      ? 'bg-cobalt-soft text-cobalt'
                      : 'text-ink hover:bg-canvas'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          {profile.cv && (
            <a
              href={profile.cv}
              download
              onClick={() => setOpen(false)}
              className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl bg-ink px-4 py-3 text-sm font-semibold text-sheet transition-colors hover:bg-cobalt"
            >
              <LuDownload size={16} aria-hidden="true" />
              <span>{t.downloadCv} (PDF)</span>
            </a>
          )}
        </div>
      )}
    </header>
  )
}
