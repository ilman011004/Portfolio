import { useEffect, useState } from 'react'
import { LuX } from 'react-icons/lu'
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
    <section id="sertifikat" className="bg-surface py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{sec.label}</p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-medium leading-[1.04] tracking-[-0.035em] text-ink">
              {sec.title}
            </h2>
          </div>
          <p className="max-w-md text-sm text-muted sm:text-base">{sec.intro}</p>
        </div>

        <div className="mt-12 grid gap-x-8 gap-y-12 md:grid-cols-2">
          {certificates.map((cert) => (
            <article key={cert.title.id} className="group flex flex-col">
              {cert.image && (
                <button
                  type="button"
                  data-cursor={lang === 'id' ? 'Perbesar' : 'Zoom'}
                  onClick={() => setActive(cert)}
                  aria-label={`${t.certZoom}: ${cert.title[lang]}`}
                  className="block w-full cursor-zoom-in overflow-hidden rounded-[6px] border border-line bg-paper p-3 text-left sm:p-4"
                >
                  <img
                    src={cert.image}
                    alt={cert.title[lang]}
                    loading="lazy"
                    className="aspect-[16/10.5] w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.025]"
                  />
                </button>
              )}

              <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3.5">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-medium leading-snug tracking-[-0.015em] text-ink sm:text-xl">
                    <button
                      type="button"
                      onClick={() => setActive(cert)}
                      className="u-link cursor-pointer text-left"
                    >
                      {cert.title[lang]}
                    </button>
                  </h3>
                  <p className="mt-1 text-sm text-muted">{cert.issuer}</p>
                </div>
                <span className="shrink-0 font-mono text-xs text-muted num">
                  {cert.year}
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {active && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={active.title[lang]}
          onClick={() => setActive(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-dark/80 p-4 sm:p-6"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-[8px] border border-line bg-paper"
          >
            <div className="flex items-center justify-between gap-4 border-b border-line px-6 py-4">
              <div className="min-w-0">
                <p className="truncate font-display text-lg font-medium text-ink sm:text-xl">
                  {active.title[lang]}
                </p>
                <p className="truncate font-mono text-xs text-muted num">
                  {active.issuer} · {active.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActive(null)}
                aria-label={t.projectActions.close}
                className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ground"
              >
                <LuX size={18} />
              </button>
            </div>
            <div className="bg-ground p-4 sm:p-6">
              <img
                src={active.image}
                alt={active.title[lang]}
                className="mx-auto max-h-[76vh] w-full object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
