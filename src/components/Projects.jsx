import { useEffect, useState } from 'react'
import {
  LuArrowUpRight,
  LuCircleCheck,
  LuExternalLink,
  LuFileText,
  LuLayers,
  LuSmartphone,
  LuX,
} from 'react-icons/lu'
import { FaGithub } from 'react-icons/fa6'
import Section from './Section'
import Reveal from './Reveal'
import { projects, uiText } from '../data'

function LaundryPreview({ lang }) {
  return (
    <div className="flex h-full w-full flex-col justify-between bg-gradient-to-br from-[#eef2fa] via-[#f5f4f0] to-[#e9eef8] p-4 sm:p-5">
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-ink px-2.5 py-1 font-mono text-[10px] font-semibold text-white">
          <LuSmartphone size={11} aria-hidden="true" />
          <span>FLUTTER + PRISMA</span>
        </span>
        <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-cobalt">
          Multi-Branch POS
        </span>
      </div>

      {/* Stylized App UI Preview */}
      <div className="my-2 grid grid-cols-[1.15fr_0.85fr] gap-2.5">
        <div className="rounded-xl border border-line bg-white p-3 shadow-xs">
          <p className="font-mono text-[9px] font-semibold uppercase tracking-wider text-muted">
            {lang === 'id' ? 'Dashboard Pemilik' : 'Owner Dashboard'}
          </p>
          <p className="mt-0.5 font-display text-sm font-extrabold text-ink">
            {lang === 'id' ? 'Pantau Multi-Cabang' : 'Multi-Branch Control'}
          </p>
          <div className="mt-2.5 grid grid-cols-2 gap-1.5">
            <div className="rounded-lg bg-cobalt-soft/80 p-2">
              <span className="block font-mono text-[9px] text-cobalt">
                {lang === 'id' ? 'Kasir & Nota' : 'Cashier POS'}
              </span>
              <span className="font-display text-xs font-bold text-ink">Role-Based</span>
            </div>
            <div className="rounded-lg bg-canvas p-2">
              <span className="block font-mono text-[9px] text-muted">
                {lang === 'id' ? 'Keuangan' : 'Cashflow'}
              </span>
              <span className="font-display text-xs font-bold text-ink">
                {lang === 'id' ? 'Kas & Laporan' : 'P&L Reports'}
              </span>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-xl bg-ink p-3 text-white shadow-xs">
          <span className="font-mono text-[9px] uppercase tracking-wider text-marigold">
            {lang === 'id' ? 'Alur Pesanan' : 'Order Flow'}
          </span>
          <div className="space-y-1.5 py-1">
            {[
              lang === 'id' ? 'Catat Pesanan' : 'Order Intake',
              lang === 'id' ? 'Cetak Nota' : 'Receipt Gen',
              lang === 'id' ? 'Pengiriman' : 'Delivery Track',
            ].map((step) => (
              <div key={step} className="flex items-center gap-1.5 text-[10px] font-medium text-slate-200">
                <span className="size-1.5 shrink-0 rounded-full bg-emerald" />
                <span className="truncate">{step}</span>
              </div>
            ))}
          </div>
          <span className="font-mono text-[9px] text-slate-400">PostgreSQL API</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-medium text-muted">
        <span>{lang === 'id' ? 'Pemilik · Banyak Kasir' : 'Owner · Multi-Cashier'}</span>
        <span className="font-mono text-ink/70">REST API</span>
      </div>
    </div>
  )
}

function ProjectVisual({ project, lang, featured = false, onOpen }) {
  const [failed, setFailed] = useState(false)
  const t = uiText[lang]
  const hasImage = Boolean(project.image && !failed)

  return (
    <button
      type="button"
      onClick={() => onOpen(project)}
      aria-label={`${t.projectActions.caseStudy}: ${project.title}`}
      className={`group/thumb relative block w-full cursor-pointer overflow-hidden bg-studio text-left focus-visible:outline-offset-0 ${
        featured ? 'aspect-[16/11] rounded-2xl lg:aspect-auto lg:h-full lg:min-h-[21rem]' : 'aspect-[16/11] rounded-t-2xl'
      }`}
    >
      {hasImage ? (
        <img
          src={project.image}
          alt={`Mockup proyek ${project.title}`}
          loading={featured ? 'eager' : 'lazy'}
          onError={() => setFailed(true)}
          className="h-full w-full object-contain p-2 transition-transform duration-500 ease-out group-hover/thumb:scale-[1.035] sm:p-3"
        />
      ) : (
        <LaundryPreview lang={lang} />
      )}

      {/* Subtle Floating Category / Live Pill */}
      <div className="pointer-events-none absolute left-3 top-3 flex items-center gap-1.5">
        {project.demo ? (
          <span className="inline-flex items-center gap-1.5 rounded-full bg-ink/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-white backdrop-blur-xs">
            <span className="size-1.5 rounded-full bg-emerald" />
            <span>Live</span>
          </span>
        ) : (
          <span className="rounded-full border border-ink/10 bg-white/90 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink backdrop-blur-xs">
            {project.type === 'Aplikasi' ? 'Mobile App' : 'Web App'}
          </span>
        )}
      </div>

      {/* Hover Inspect Chip */}
      <span className="pointer-events-none absolute bottom-3 right-3 inline-flex translate-y-1 items-center gap-1.5 rounded-full bg-ink/90 px-3 py-1.5 text-xs font-semibold text-white opacity-0 shadow-md transition-all duration-200 group-hover/thumb:translate-y-0 group-hover/thumb:opacity-100">
        <LuFileText size={13} aria-hidden="true" />
        <span>{t.projectActions.caseStudy}</span>
      </span>
    </button>
  )
}

function ProjectModal({ project, lang, onClose }) {
  const t = uiText[lang].projectActions
  const [imgFailed, setImgFailed] = useState(false)

  useEffect(() => {
    setImgFailed(false)
  }, [project])

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKey)
    }
  }, [project, onClose])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-project-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/75 p-3 backdrop-blur-xs sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl border border-line bg-sheet shadow-2xl"
      >
        {/* Sticky Header */}
        <div className="flex items-start justify-between gap-4 border-b border-line bg-sheet px-5 py-4 sm:px-7">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-cobalt-soft px-2.5 py-0.5 font-mono text-[11px] font-semibold text-cobalt">
                {project.tag[lang]}
              </span>
              <span className="font-mono text-xs text-muted">{project.year}</span>
            </div>
            <h3
              id="modal-project-title"
              className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="grid size-10 shrink-0 place-items-center rounded-xl border border-line bg-canvas text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
          >
            <LuX size={19} />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto px-5 py-6 sm:px-7">
          {/* Mockup Stage */}
          <div className="overflow-hidden rounded-2xl border border-line bg-studio">
            {project.image && !imgFailed ? (
              <img
                src={project.image}
                alt={`Mockup lengkap ${project.title}`}
                onError={() => setImgFailed(true)}
                className="mx-auto max-h-[24rem] w-full object-contain p-3 sm:p-4"
              />
            ) : (
              <div className="h-64">
                <LaundryPreview lang={lang} />
              </div>
            )}
          </div>

          {/* Role & Client Metadata */}
          <dl className="mt-6 grid gap-4 rounded-2xl border border-line bg-canvas/70 p-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                {t.role}
              </dt>
              <dd className="mt-1 text-sm font-bold text-ink">{project.role[lang]}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-muted">
                {t.client}
              </dt>
              <dd className="mt-1 text-sm font-bold text-ink">{project.client}</dd>
            </div>
          </dl>

          {/* Challenge & Solution */}
          <div className="mt-6 grid gap-5 md:grid-cols-2">
            <div className="rounded-2xl border border-line bg-sheet p-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                {t.challenge}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.challenge[lang]}
              </p>
            </div>
            <div className="rounded-2xl border border-line bg-sheet p-5">
              <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-cobalt">
                {t.solution}
              </h4>
              <p className="mt-2.5 text-sm leading-relaxed text-muted">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          {/* Key Features */}
          <div className="mt-6">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-ink">
              {t.features}
            </h4>
            <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
              {project.features[lang].map((feat) => (
                <li
                  key={feat}
                  className="flex items-start gap-2.5 rounded-xl border border-line/80 bg-canvas/50 p-3 text-sm text-ink"
                >
                  <LuCircleCheck size={17} className="mt-0.5 shrink-0 text-cobalt" aria-hidden="true" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Impact Callout */}
          <div className="mt-6 rounded-2xl bg-ink p-5 text-sheet">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-marigold">
              {t.impact}
            </h4>
            <p className="mt-2 text-sm leading-relaxed text-slate-200 sm:text-base">
              {project.impact[lang]}
            </p>
          </div>

          {/* Tech Stack */}
          <div className="mt-6">
            <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-muted">
              {t.stack}
            </h4>
            <ul className="mt-2.5 flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <li
                  key={s}
                  className="rounded-lg border border-line bg-canvas px-3 py-1 font-mono text-xs font-semibold text-ink"
                >
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Sticky Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-canvas/70 px-5 py-4 sm:px-7">
          <div className="flex flex-wrap items-center gap-2.5">
            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-cobalt px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-cobalt-deep"
              >
                <span>{t.liveDemo}</span>
                <LuExternalLink size={15} aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-ink/25 bg-sheet px-5 py-2.5 text-sm font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
              >
                <FaGithub size={15} aria-hidden="true" />
                <span>{t.github}</span>
              </a>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full px-4 py-2 text-sm font-semibold text-muted transition-colors hover:text-ink"
          >
            {t.close}
          </button>
        </div>
      </div>
    </div>
  )
}

export default function Projects({ lang }) {
  const [activeFilter, setActiveFilter] = useState('Semua')
  const [selectedProject, setSelectedProject] = useState(null)

  const t = uiText[lang]
  const sec = t.sections.projects

  const counts = {
    Semua: projects.length,
    Web: projects.filter((p) => p.type === 'Web').length,
    Aplikasi: projects.filter((p) => p.type === 'Aplikasi').length,
  }

  const filterButtons = [
    { key: 'Semua', label: t.filters.all },
    { key: 'Web', label: t.filters.web },
    { key: 'Aplikasi', label: t.filters.app },
  ]

  const filtered = projects.filter((p) => activeFilter === 'Semua' || p.type === activeFilter)
  const featured = filtered.find((p) => p.featured)
  const rest = filtered.filter((p) => p !== featured)

  return (
    <Section
      id="proyek"
      eyebrow={sec.eyebrow}
      title={sec.title}
      intro={sec.intro}
      tone="sheet"
      rightSlot={
        <div
          role="group"
          aria-label="Filter proyek"
          className="inline-flex flex-wrap items-center gap-1.5 rounded-2xl border border-line bg-canvas p-1.5"
        >
          {filterButtons.map((btn) => {
            const isSelected = activeFilter === btn.key
            return (
              <button
                key={btn.key}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveFilter(btn.key)}
                className={`inline-flex items-center gap-1.5 rounded-xl px-4 py-2 text-sm font-semibold transition-all ${
                  isSelected
                    ? 'bg-ink text-sheet shadow-xs'
                    : 'text-muted hover:text-ink'
                }`}
              >
                <span>{btn.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                    isSelected ? 'bg-white/15 text-marigold' : 'bg-sheet text-muted'
                  }`}
                >
                  {counts[btn.key]}
                </span>
              </button>
            )
          })}
        </div>
      }
    >
      {/* Featured Flagship Case Study */}
      {featured && (
        <Reveal>
          <article className="dark-grid mb-8 grid overflow-hidden rounded-3xl border border-ink-soft bg-ink p-4 text-sheet shadow-[0_24px_64px_-32px_rgba(14,19,32,0.55)] lg:grid-cols-[1.05fr_0.95fr] lg:gap-8 lg:p-7">
            <ProjectVisual
              project={featured}
              lang={lang}
              featured
              onOpen={setSelectedProject}
            />

            <div className="flex flex-col justify-center px-1 pt-6 lg:px-2 lg:py-2">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="rounded-full bg-marigold px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-ink">
                  {t.featuredLabel}
                </span>
                <span className="font-mono text-xs text-slate-300">
                  {featured.client}
                </span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-extrabold tracking-tight text-white sm:text-[2.15rem] sm:leading-tight">
                {featured.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {featured.description[lang]}
              </p>

              {/* Impact Strip */}
              <div className="mt-5 rounded-2xl border border-white/10 bg-white/[0.04] p-4">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-marigold">
                  {t.projectActions.impact}
                </p>
                <p className="mt-1 text-sm text-slate-200">{featured.impact[lang]}</p>
              </div>

              {/* Stack */}
              <ul className="mt-5 flex flex-wrap gap-2">
                {featured.stack.map((s) => (
                  <li
                    key={s}
                    className="rounded-lg border border-white/15 bg-white/5 px-3 py-1 font-mono text-xs font-medium text-slate-100"
                  >
                    {s}
                  </li>
                ))}
              </ul>

              {/* Actions */}
              <div className="mt-7 flex flex-wrap items-center gap-3">
                {featured.demo && (
                  <a
                    href={featured.demo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-marigold px-5 py-2.5 text-sm font-bold text-ink transition-colors hover:bg-white"
                  >
                    <span>{t.projectActions.liveDemo}</span>
                    <LuArrowUpRight size={16} aria-hidden="true" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => setSelectedProject(featured)}
                  className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white hover:text-ink"
                >
                  <LuLayers size={15} aria-hidden="true" />
                  <span>{t.projectActions.caseStudy}</span>
                </button>
                {featured.repo && (
                  <a
                    href={featured.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 px-2 py-2 text-sm font-semibold text-slate-300 transition-colors hover:text-marigold"
                  >
                    <FaGithub size={16} aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}
              </div>
            </div>
          </article>
        </Reveal>
      )}

      {/* Grid of Remaining Projects */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {rest.map((project, idx) => (
          <Reveal key={project.id} delay={idx * 55}>
            <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-sheet transition-all duration-250 hover:-translate-y-1 hover:border-cobalt/35 hover:shadow-[0_20px_44px_-26px_rgba(14,19,32,0.22)]">
              <ProjectVisual
                project={project}
                lang={lang}
                onOpen={setSelectedProject}
              />

              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="truncate font-mono text-[11px] font-semibold text-cobalt">
                    {project.tag[lang]}
                  </span>
                  <span className="shrink-0 font-mono text-xs text-muted">
                    {project.year}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-xl font-bold tracking-tight text-ink">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="text-left transition-colors hover:text-cobalt"
                  >
                    {project.title}
                  </button>
                </h3>

                <p className="mt-2 line-clamp-3 flex-1 text-sm leading-relaxed text-muted">
                  {project.description[lang]}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {project.stack.map((s) => (
                    <li
                      key={s}
                      className="rounded-md bg-canvas px-2.5 py-0.5 font-mono text-[11px] font-medium text-ink/85"
                    >
                      {s}
                    </li>
                  ))}
                </ul>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-line pt-4">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center gap-1.5 text-sm font-bold text-cobalt transition-colors hover:text-cobalt-deep"
                  >
                    <span>{t.projectActions.caseStudy}</span>
                    <LuArrowUpRight size={15} aria-hidden="true" />
                  </button>

                  <div className="flex items-center gap-2">
                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`${t.projectActions.liveDemo}: ${project.title}`}
                        className="grid size-8 place-items-center rounded-lg border border-line text-ink transition-colors hover:border-cobalt hover:bg-cobalt hover:text-white"
                      >
                        <LuExternalLink size={14} />
                      </a>
                    )}
                    {project.repo && (
                      <a
                        href={project.repo}
                        target="_blank"
                        rel="noreferrer"
                        aria-label={`GitHub ${project.title}`}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-line px-2.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
                      >
                        <FaGithub size={13} aria-hidden="true" />
                        <span>GitHub</span>
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Interactive Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </Section>
  )
}
