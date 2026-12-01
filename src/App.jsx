import { useEffect, useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import Projects from './components/Projects'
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

  useEffect(() => {
    document.documentElement.lang = lang
    try {
      window.localStorage.setItem('portfolio-lang', lang)
    } catch {
      // ignore storage errors
    }
  }, [lang])

  return (
    <div className="min-h-screen bg-canvas text-ink">
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} />
        <About lang={lang} />
        <Skills lang={lang} />
        <Projects lang={lang} />
        <Experience lang={lang} />
        <Certificates lang={lang} />
      </main>
      <Contact lang={lang} />
    </div>
  )
}
