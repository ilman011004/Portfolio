import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuDownload, LuMoon, LuSun } from 'react-icons/lu'
import { profile, uiText } from '../data'

const DARK_SECTION_IDS = ['#tentang', '#kontak']

export default function Header({ lang, setLang, theme, onToggleTheme }) {
  const [dockOpen, setDockOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState('')
  const [onDarkSection, setOnDarkSection] = useState(false)

  const dockRef = useRef(null)
  const t = uiText[lang]
  const isDarkTheme = theme === 'dark'

  // Track active section and whether the floating controls sit over a dark section
  useEffect(() => {
    let raf = 0

    const syncScroll = () => {
      raf = 0
      const sections = t.nav
        .map((item) => document.querySelector(item.href))
        .filter(Boolean)

      let current = ''
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect()
        if (rect.top <= 180) {
          current = `#${sec.id}`
        }
      }
      setActiveId(current)

      let darkHit = false
      for (const id of DARK_SECTION_IDS) {
        const el = document.querySelector(id)
        if (!el) continue
        const rect = el.getBoundingClientRect()
        if (rect.top <= 72 && rect.bottom > 24) {
          darkHit = true
          break
        }
      }
      setOnDarkSection(darkHit)
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(syncScroll)
    }

    syncScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [t.nav])

  // Close stretched desktop dock when clicking outside or pressing Escape
  useEffect(() => {
    if (!dockOpen && !mobileMenuOpen) return

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setDockOpen(false)
        setMobileMenuOpen(false)
      }
    }

    const onPointerDown = (e) => {
      if (dockOpen && dockRef.current && !dockRef.current.contains(e.target)) {
        setDockOpen(false)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    document.addEventListener('pointerdown', onPointerDown)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      document.removeEventListener('pointerdown', onPointerDown)
    }
  }, [dockOpen, mobileMenuOpen])

  // Lock body scroll when mobile full-screen sheet is open
  useEffect(() => {
    if (!mobileMenuOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prev
    }
  }, [mobileMenuOpen])

  const handleMenuToggle = () => {
    const isDesktop = window.matchMedia('(min-width: 960px)').matches
    if (isDesktop) {
      setMobileMenuOpen(false)
      setDockOpen((prev) => !prev)
    } else {
      setDockOpen(false)
      setMobileMenuOpen((prev) => !prev)
    }
  }

  const isAnyOpen = dockOpen || mobileMenuOpen
  const dockSurfaceDark = isDarkTheme || onDarkSection || mobileMenuOpen

  return (
    <>
      <a href="#top" className="skip-link">
        {t.skipToContent}
      </a>

      {/* Top-Right Floating Cluster: Separate Compact Utilities + Pure Vandana Stretching Menu Pill */}
      <div
        className="vr-top-cluster"
        data-cursor-theme={dockSurfaceDark ? 'dark' : undefined}
      >
        {/* Compact ID/EN + Dark/Light Mode Glass Pill (Fades away while desktop Menu stretches open) */}
        <div
          data-surface={dockSurfaceDark ? 'dark' : 'light'}
          data-hidden={dockOpen ? 'true' : 'false'}
          aria-hidden={dockOpen}
          className="vr-utils"
        >
          <button
            type="button"
            tabIndex={dockOpen ? -1 : 0}
            onClick={() => setLang(lang === 'id' ? 'en' : 'id')}
            aria-label={
              lang === 'id' ? 'Ganti bahasa ke English' : 'Switch language to Indonesian'
            }
            title={lang === 'id' ? 'Switch to English' : 'Ganti ke Bahasa Indonesia'}
            className="inline-flex min-h-[36px] min-w-[36px] cursor-pointer items-center justify-center rounded-full px-2 font-mono text-[11px] font-medium uppercase tracking-[0.08em] opacity-80 transition-opacity hover:opacity-100"
          >
            {lang === 'id' ? 'ID' : 'EN'}
          </button>

          <button
            type="button"
            role="switch"
            tabIndex={dockOpen ? -1 : 0}
            aria-checked={isDarkTheme}
            onClick={(e) => onToggleTheme(e.currentTarget)}
            aria-label={
              isDarkTheme
                ? lang === 'id'
                  ? 'Aktifkan mode terang'
                  : 'Switch to light mode'
                : lang === 'id'
                  ? 'Aktifkan mode gelap'
                  : 'Switch to dark mode'
            }
            title={
              isDarkTheme
                ? lang === 'id'
                  ? 'Mode terang'
                  : 'Light mode'
                : lang === 'id'
                  ? 'Mode gelap'
                  : 'Dark mode'
            }
            className={`inline-flex size-[36px] cursor-pointer items-center justify-center rounded-full border transition-all duration-300 ${
              dockSurfaceDark
                ? 'border-white/15 bg-white/[0.07] hover:border-accent hover:text-accent'
                : 'border-ink/15 bg-black/[0.04] hover:border-accent hover:text-accent'
            }`}
          >
            {isDarkTheme ? (
              <LuSun size={15} aria-hidden="true" />
            ) : (
              <LuMoon size={15} aria-hidden="true" />
            )}
          </button>
        </div>

        {/* Pure Vandana-Style Stretching Frosted-Glass Menu Pill (Matches Reference Photo 2) */}
        <nav
          ref={dockRef}
          aria-label={lang === 'id' ? 'Navigasi utama' : 'Primary navigation'}
          data-open={isAnyOpen ? 'true' : 'false'}
          data-surface={dockSurfaceDark ? 'dark' : 'light'}
          className="vr-dock"
        >
          {/* Expanding Horizontal Links Drawer (Desktop >= 960px) */}
          <div className="vr-dock-links" aria-hidden={!dockOpen}>
            <div>
              {t.nav.map((item, idx) => {
                const isActive = activeId === item.href
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    tabIndex={dockOpen ? 0 : -1}
                    style={{ '--i': idx }}
                    aria-current={isActive ? 'location' : undefined}
                    onClick={() => setDockOpen(false)}
                    className={`vr-dock-link ${isActive ? 'text-accent' : ''}`}
                  >
                    <span className="vr-roll">
                      <span>{item.label}</span>
                      <span aria-hidden="true">{item.label}</span>
                    </span>
                  </a>
                )
              })}
            </div>
          </div>

          {/* Pure Menu / Close Trigger with Inverted Close Highlight & Wide Cross */}
          <button
            type="button"
            onClick={handleMenuToggle}
            aria-expanded={isAnyOpen}
            aria-controls="fullscreen-menu"
            aria-label={
              isAnyOpen
                ? lang === 'id'
                  ? 'Tutup menu navigasi'
                  : 'Close navigation menu'
                : lang === 'id'
                  ? 'Buka menu navigasi'
                  : 'Open navigation menu'
            }
            className="vr-dock-btn"
          >
            <span className="vr-dock-say">
              <span className="vr-menu">{t.menuOpen}</span>
              <span className="vr-close" aria-hidden="true">
                {t.menuClose}
              </span>
            </span>
            <span className="vr-dock-ic" aria-hidden="true">
              <i />
              <i />
            </span>
          </button>
        </nav>
      </div>

      {/* Mobile Full-Screen Editorial Overlay Sheet (< 960px) */}
      {mobileMenuOpen && (
        <div
          id="fullscreen-menu"
          role="dialog"
          aria-modal="true"
          data-cursor-theme="dark"
          aria-label={lang === 'id' ? 'Menu navigasi penuh' : 'Full navigation menu'}
          className="fixed inset-0 z-50 overflow-y-auto bg-dark text-on-dark"
        >
          <div className="stage-swap mx-auto flex min-h-full max-w-[1360px] flex-col justify-between px-5 pb-10 pt-24 sm:px-8">
            <ul className="divide-y divide-dark-line border-y border-dark-line">
              {t.nav.map((item) => {
                const isActive = activeId === item.href
                return (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMobileMenuOpen(false)}
                      aria-current={isActive ? 'location' : undefined}
                      className="group flex items-baseline justify-between gap-6 py-4 transition-colors sm:py-5"
                    >
                      <div className="flex items-baseline gap-5">
                        <span
                          className={`font-mono text-xs num ${
                            isActive ? 'text-accent' : 'text-dark-muted group-hover:text-accent'
                          }`}
                        >
                          {item.num}
                        </span>
                        <span
                          className={`font-display text-[clamp(2rem,8vw,3.5rem)] font-medium leading-none tracking-[-0.035em] transition-all duration-300 group-hover:translate-x-2 group-hover:font-serif group-hover:italic group-hover:text-accent ${
                            isActive ? 'font-serif italic text-accent' : 'text-on-dark'
                          }`}
                        >
                          {item.label}
                        </span>
                      </div>
                      <LuArrowUpRight
                        size={22}
                        className={isActive ? 'text-accent' : 'text-dark-muted group-hover:text-accent'}
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                )
              })}
            </ul>

            <div className="mt-10 flex flex-wrap items-center justify-between gap-6 pt-4 text-sm text-dark-muted">
              <div className="flex flex-wrap items-center gap-5">
                <a href={`mailto:${profile.email}`} className="u-link text-on-dark hover:text-accent">
                  {profile.email}
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link text-on-dark hover:text-accent"
                >
                  <span>GitHub</span>
                  <LuArrowUpRight size={14} aria-hidden="true" />
                </a>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="u-link text-on-dark hover:text-accent"
                >
                  <span>LinkedIn</span>
                  <LuArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>

              {profile.cv && (
                <a
                  href={profile.cv}
                  download
                  onClick={() => setMobileMenuOpen(false)}
                  className="pill-dark-primary"
                >
                  <LuDownload size={15} aria-hidden="true" />
                  <span>{t.downloadCv} (PDF)</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  )
}
