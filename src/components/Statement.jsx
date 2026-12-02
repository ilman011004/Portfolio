import { useEffect, useMemo, useRef, useState } from 'react'
import { profile } from '../data'

export default function Statement({ lang }) {
  const ref = useRef(null)
  const [litCount, setLitCount] = useState(0)

  // Flatten manifesto segments into individual words while preserving accent flags
  const words = useMemo(() => {
    const out = []
    for (const seg of profile.manifesto[lang]) {
      const parts = seg.text.split(/\s+/).filter(Boolean)
      for (const word of parts) {
        out.push({ word, accent: Boolean(seg.accent) })
      }
    }
    return out
  }, [lang])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduced) {
      setLitCount(words.length)
      return
    }

    let raf = 0
    const update = () => {
      raf = 0
      const el = ref.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const vh = window.innerHeight
      const start = vh * 0.88
      const end = vh * 0.34
      const progress = Math.max(0, Math.min(1, (start - rect.top) / Math.max(1, start - end + rect.height * 0.55)))
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4
      setLitCount(atBottom ? words.length : Math.round(progress * words.length))
    }

    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [words.length])

  return (
    <section
      aria-label={lang === 'id' ? 'Ringkasan fokus engineering' : 'Engineering focus'}
      className="flex min-h-[calc(100svh-76px)] items-center border-b border-line bg-ground py-24 sm:py-32"
    >
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <p
          ref={ref}
          className="mx-auto max-w-5xl font-display text-[clamp(1.6rem,3.6vw,3.2rem)] font-normal leading-[1.2] tracking-[-0.025em]"
        >
          {words.map((item, idx) => (
            <span
              key={`${lang}-${idx}`}
              data-lit={idx < litCount ? 'true' : 'false'}
              data-accent={item.accent ? 'true' : undefined}
              className="wh-word"
            >
              {item.word}
              {idx < words.length - 1 ? ' ' : ''}
            </span>
          ))}
        </p>
      </div>
    </section>
  )
}
