import { useEffect, useState } from 'react'
import { LuAward, LuX, LuZoomIn } from 'react-icons/lu'
import Section from './Section'
import Reveal from './Reveal'
import { certificates, uiText } from '../data'

export default function Certificates({ lang }) {
  const [active, setActive] = useState(null)
  const t = uiText[lang]
  const sec = t.sections.certificates

  useEffect(() => {
    if (!active) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') setActive(null)
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  return (
    <Section
      id="sertifikat"
      eyebrow={sec.eyebrow}
      title={sec.title}
      intro={sec.intro}
      tone="sheet"
    >
      <div className="grid gap-6 md:grid-cols-2">
        {certificates.map((cert, idx) => (
          <Reveal key={cert.title.id} delay={idx * 65}>
            <article
              className={`group flex h-full flex-col overflow-hidden rounded-2xl border bg-sheet transition-all duration-250 hover:-translate-y-1 hover:shadow-[0_20px_44px_-26px_rgba(14,19,32,0.22)] ${
                cert.featured
                  ? 'border-cobalt/45 ring-1 ring-cobalt/15'
                  : 'border-line hover:border-cobalt/35'
              }`}
            >
              {cert.image && (
                <button
                  type="button"
                  onClick={() => setActive(cert)}
                  aria-label={`${t.certZoom}: ${cert.title[lang]}`}
                  className="relative block w-full cursor-zoom-in overflow-hidden border-b border-line bg-studio"
                >
                  <img
                    src={cert.image}
                    alt={`Sertifikat: ${cert.title[lang]}`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-contain p-3 transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <span className="pointer-events-none absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-full bg-ink/85 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-sm transition-opacity duration-200 group-hover:opacity-100">
                    <LuZoomIn size={13} aria-hidden="true" />
                    <span>{t.certZoom}</span>
                  </span>
                </button>
              )}

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 font-mono text-[11px] font-semibold ${
                        cert.featured
                          ? 'bg-cobalt text-white'
                          : 'bg-canvas text-ink'
                      }`}
                    >
                      {cert.featured && <LuAward size={12} aria-hidden="true" />}
                      <span>{cert.badge}</span>
                    </span>
                    <span className="font-mono text-xs font-semibold text-muted">
                      {cert.year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-lg font-bold leading-snug text-ink sm:text-xl">
                    {cert.title[lang]}
                  </h3>
                  <p className="mt-1.5 text-sm text-muted">{cert.issuer}</p>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title[lang]}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-3 backdrop-blur-xs sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-3xl border border-line bg-sheet shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-5 py-4">
              <div className="min-w-0">
                <p className="truncate font-display text-base font-bold text-ink sm:text-lg">
                  {active.title[lang]}
                </p>
                <p className="truncate text-xs text-muted">
                  {active.issuer} · {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={t.projectActions.close}
                className="grid size-9 shrink-0 place-items-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
              >
                <LuX size={18} />
              </button>
            </div>
            <div className="bg-studio p-3 sm:p-5">
              <img
                src={active.image}
                alt={`Sertifikat: ${active.title[lang]}`}
                className="mx-auto max-h-[76vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </Section>
  )
}
