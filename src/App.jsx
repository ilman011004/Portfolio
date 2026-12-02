import { useCallback, useEffect, useState } from 'react'
import CustomCursor from './components/CustomCursor'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import Projects from './components/Projects'
import About from './components/About'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Certificates from './components/Certificates'
import Contact from './components/Contact'

export default function App() {
  const [lang, setLang] = useState(() => {
    try {
      const saved = window.localStorage.getItem('portfolio-lang')
      return saved === 'en' ? 'en' : 'id'
    } catch {
      return 'id'
    }
  })

  const [theme, setTheme] = useState(() => {
    try {
      if (document.documentElement.classList.contains('dark')) return 'dark'
      const saved = window.localStorage.getItem('in-theme')
      return saved === 'dark' ? 'dark' : 'light'
    } catch {
      return 'light'
    }
  })

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('portfolio-lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  useEffect(() => {
    const isDark = theme === 'dark'
    document.documentElement.classList.toggle('dark', isDark)
    const tc = document.querySelector('meta[name="theme-color"]')
    if (tc) tc.setAttribute('content', isDark ? '#0e0e0d' : '#f3f2ee')
    try {
      window.localStorage.setItem('in-theme', theme)
    } catch {
      // ignore storage errors
    }
  }, [theme])

  const toggleTheme = useCallback(
    (sourceEl) => {
      const next = theme === 'dark' ? 'light' : 'dark'
      const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

      const applyDom = () => {
        const isDark = next === 'dark'
        document.documentElement.classList.toggle('dark', isDark)
        const tc = document.querySelector('meta[name="theme-color"]')
        if (tc) tc.setAttribute('content', isDark ? '#0e0e0d' : '#f3f2ee')
        setTheme(next)
      }

      if (reduced || !document.startViewTransition || !sourceEl) {
        applyDom()
        return
      }

      const rect = sourceEl.getBoundingClientRect()
      const x = rect.left + rect.width / 2
      const y = rect.top + rect.height / 2
      const r = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      )

      const transition = document.startViewTransition(applyDom)
      transition.ready
        .then(() => {
          document.documentElement.animate(
            {
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${r}px at ${x}px ${y}px)`,
              ],
            },
            {
              duration: 780,
              easing: 'cubic-bezier(0.7, 0, 0.2, 1)',
              pseudoElement: '::view-transition-new(root)',
            },
          )
        })
        .catch(() => {})
    },
    [theme],
  )

  return (
    <div className="min-h-screen bg-ground text-ink transition-colors duration-300">
      <CustomCursor />
      <Header lang={lang} setLang={setLang} theme={theme} onToggleTheme={toggleTheme} />
      <main id="top">
        <Hero lang={lang} theme={theme} />
        <Statement lang={lang} />
        <Projects lang={lang} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Experience lang={lang} />
        <Certificates lang={lang} />
      </main>
      <Contact lang={lang} />
    </div>
  )
}
