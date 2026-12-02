import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuX } from 'react-icons/lu'
import { projects, uiText } from '../data'

function LaundryArchitectureVisual({ lang, compact = false }) {
  const nodes = [
    {
      step: '01',
      title: lang === 'id' ? 'Klien Mobile (Flutter)' : 'Mobile Client (Flutter)',
      detail: lang === 'id' ? 'Pemilik & Kasir multi-cabang' : 'Owner & multi-branch Cashiers',
    },
    {
      step: '02',
      title: 'Express.js REST API',
      detail: lang === 'id' ? 'Pesanan, nota, pengiriman & kas' : 'Orders, receipts, delivery & cashbook',
    },
    {
      step: '03',
      title: 'Prisma ORM + PostgreSQL',
      detail: lang === 'id' ? 'Skema relasional & laporan keuangan' : 'Relational schema & P&L reports',
    },
  ]

  return (
    <div
      role="img"
      aria-label={
        lang === 'id'
          ? 'Diagram arsitektur Laundry App: Flutter ke Express.js REST API ke Prisma ORM dan PostgreSQL'
          : 'Laundry App architecture diagram: Flutter to Express.js REST API to Prisma ORM and PostgreSQL'
      }
      className={`flex h-full w-full flex-col justify-between bg-surface ${
        compact ? 'p-4' : 'p-5 sm:p-7'
      }`}
    >
      <div className="flex items-center justify-between gap-3 border-b border-line pb-2 font-mono text-[11px] text-muted">
        <span className="font-medium text-ink">Laundry App</span>
        <span>{lang === 'id' ? 'Arsitektur' : 'Architecture'}</span>
      </div>

      <ol className="my-1.5 divide-y divide-line">
        {nodes.map((node) => (
          <li
            key={node.step}
            className={`grid grid-cols-[1.75rem_1fr] items-baseline gap-2 ${
              compact ? 'py-1.5' : 'py-2.5 sm:py-3'
            }`}
          >
            <span className="font-mono text-[11px] text-accent-text num">{node.step}</span>
            <div className="min-w-0">
              <p className={`font-medium text-ink ${compact ? 'text-xs' : 'text-sm sm:text-[0.9375rem]'}`}>
                {node.title}
              </p>
              <p className={`text-muted ${compact ? 'truncate text-[11px]' : 'mt-0.5 text-xs sm:text-sm'}`}>
                {node.detail}
              </p>
            </div>
          </li>
        ))}
      </ol>

      <div className="flex items-center justify-between border-t border-line pt-2 font-mono text-[11px] text-muted">
        <span>Multi-Branch POS</span>
        <span>REST / SQL</span>
      </div>
    </div>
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-dark/80 p-4 sm:p-6"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-[10px] border border-line bg-paper"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 py-5 sm:px-8">
          <div className="min-w-0">
            <p className="font-mono text-xs text-muted num">
              {project.index} · {project.year} · {project.tag[lang]}
            </p>
            <h3
              id="modal-project-title"
              className="mt-1.5 font-display text-2xl font-medium tracking-[-0.03em] text-ink sm:text-3xl"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="grid size-10 shrink-0 cursor-pointer place-items-center rounded-full border border-line-strong text-ink transition-colors hover:border-ink hover:bg-ink hover:text-ground"
          >
            <LuX size={18} />
          </button>
        </div>

        <div className="overflow-y-auto px-6 py-6 sm:px-8">
          <div
            className={`overflow-hidden rounded-[6px] border border-line ${
              project.image && !imgFailed ? 'bg-[#eceae3]' : 'bg-surface'
            }`}
          >
            {project.image && !imgFailed ? (
              <img
                src={project.image}
                alt={project.title}
                onError={() => setImgFailed(true)}
                className="mx-auto aspect-[4/3.4] max-h-[26rem] w-full object-cover object-center mix-blend-multiply"
              />
            ) : (
              <LaundryArchitectureVisual lang={lang} />
            )}
          </div>

          <dl className="mt-7 grid gap-4 border-y border-line py-4 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-xs text-muted">{t.role}</dt>
              <dd className="mt-1 text-[0.9375rem] font-medium text-ink">{project.role[lang]}</dd>
            </div>
            <div>
              <dt className="font-mono text-xs text-muted">{t.client}</dt>
              <dd className="mt-1 text-[0.9375rem] font-medium text-ink">{project.client}</dd>
            </div>
          </dl>

          <div className="mt-7 grid gap-8 md:grid-cols-2">
            <div>
              <h4 className="font-mono text-xs font-medium text-accent-text">{t.challenge}</h4>
              <p className="mt-2 text-[0.9375rem] leading-[1.68] text-ink-soft">
                {project.challenge[lang]}
              </p>
            </div>
            <div>
              <h4 className="font-mono text-xs font-medium text-accent-text">{t.solution}</h4>
              <p className="mt-2 text-[0.9375rem] leading-[1.68] text-ink-soft">
                {project.solution[lang]}
              </p>
            </div>
          </div>

          <div className="mt-8 border-t border-line pt-6">
            <h4 className="font-mono text-xs font-medium text-ink">{t.features}</h4>
            <ul className="mt-3 divide-y divide-line">
              {project.features[lang].map((feat) => (
                <li key={feat} className="py-2.5 text-[0.9375rem] leading-relaxed text-ink-soft">
                  {feat}
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <h4 className="font-mono text-xs font-medium text-ink">{t.impact}</h4>
            <p className="mt-2 text-[0.9375rem] leading-[1.68] text-ink">
              {project.impact[lang]}
            </p>
          </div>

          <div className="mt-6 border-t border-line pt-6">
            <h4 className="font-mono text-xs text-muted">{t.stack}</h4>
            <p className="mt-1.5 font-mono text-sm text-ink">
              {project.stack.join(' · ')}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-ground px-6 py-4 sm:px-8">
          <div className="flex flex-wrap items-center gap-3">
            {project.demo && (
              <a href={project.demo} target="_blank" rel="noreferrer" className="pill-primary">
                <span>{t.liveDemo}</span>
                <LuArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
            {project.repo && (
              <a href={project.repo} target="_blank" rel="noreferrer" className="pill-secondary">
                <span>{t.github}</span>
                <LuArrowUpRight size={15} aria-hidden="true" />
              </a>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="min-h-[44px] cursor-pointer px-2 text-sm font-medium text-muted transition-colors hover:text-ink"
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
  const [hoveredProject, setHoveredProject] = useState(null)
  const [selectedProject, setSelectedProject] = useState(null)

  // Floating cursor-following preview state (smooth spring lerp via rAF)
  const previewRef = useRef(null)
  const targetPos = useRef({ x: 0, y: 0 })
  const currentPos = useRef({ x: 0, y: 0, rot: 0 })
  const hoveredRef = useRef(false)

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

  useEffect(() => {
    hoveredRef.current = Boolean(hoveredProject)
  }, [hoveredProject])

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (reduced || !finePointer) return

    let rafId = 0
    const tick = () => {
      const el = previewRef.current
      if (el) {
        const dx = targetPos.current.x - currentPos.current.x
        const dy = targetPos.current.y - currentPos.current.y
        currentPos.current.x += dx * 0.14
        currentPos.current.y += dy * 0.14
        const targetRot = Math.max(-5, Math.min(5, dx * 0.08))
        currentPos.current.rot += (targetRot - currentPos.current.rot) * 0.14

        el.style.transform = `translate3d(${currentPos.current.x}px, ${currentPos.current.y}px, 0) rotate(${currentPos.current.rot.toFixed(2)}deg) scale(${hoveredRef.current ? 1 : 0.92})`
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const onIndexPointerMove = (e) => {
    const cardW = 370
    const cardH = 300
    const margin = 24
    const nextX = Math.min(window.innerWidth - cardW - margin, Math.max(margin, e.clientX + 28))
    const nextY = Math.min(window.innerHeight - cardH - margin, Math.max(88, e.clientY - cardH * 0.5))
    if (!hoveredRef.current) {
      currentPos.current.x = nextX
      currentPos.current.y = nextY
    }
    targetPos.current = { x: nextX, y: nextY }
  }

  return (
    <section id="proyek" className="border-b border-line bg-ground py-20 sm:py-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Header + Filter */}
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-muted">{sec.label}</p>
            <h2 className="mt-2 font-display text-[clamp(2.25rem,4.8vw,4rem)] font-medium leading-[1.02] tracking-[-0.04em] text-ink">
              {sec.title}
            </h2>
            <p className="mt-3 max-w-[56ch] text-base text-muted">
              {lang === 'id'
                ? 'Arahkan kursor untuk pratinjau visual, klik proyek untuk membuka studi kasus dan tautan live.'
                : 'Hover any row for a live mockup preview, click to open the full case study and live links.'}
            </p>
          </div>

          <div
            role="group"
            aria-label={lang === 'id' ? 'Filter proyek' : 'Filter projects'}
            className="flex items-center gap-6 border-b border-line"
          >
            {filterButtons.map((btn) => {
              const isSelected = activeFilter === btn.key
              return (
                <button
                  key={btn.key}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => setActiveFilter(btn.key)}
                  className={`relative -mb-px min-h-[44px] cursor-pointer pb-2.5 text-[0.9375rem] font-medium transition-colors ${
                    isSelected ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  <span>{btn.label}</span>
                  <span className="ml-1.5 font-mono text-xs text-muted num">
                    {String(counts[btn.key]).padStart(2, '0')}
                  </span>
                  {isSelected && (
                    <span
                      className="absolute inset-x-0 bottom-0 h-[2px] bg-accent"
                      aria-hidden="true"
                    />
                  )}
                </button>
              )
            })}
          </div>
        </div>

        {/* Alternating Oversized Monumental Index + Floating Hover Preview */}
        <ol
          onPointerMove={onIndexPointerMove}
          onPointerLeave={() => setHoveredProject(null)}
          className="mt-12 divide-y divide-line border-y border-line"
        >
          {filtered.map((project, i) => {
            const numLabel = String(i + 1).padStart(2, '0')
            const isReversed = i % 2 === 1
            const isHovered = hoveredProject?.id === project.id

            return (
              <li
                key={project.id}
                data-active={isHovered ? 'true' : 'false'}
                onMouseEnter={() => setHoveredProject(project)}
                className="group"
              >
                <button
                  type="button"
                  data-cursor={lang === 'id' ? 'Studi Kasus' : 'Case Study'}
                  onClick={() => setSelectedProject(project)}
                  onFocus={() => setHoveredProject(project)}
                  onBlur={() => setHoveredProject(null)}
                  className={`flex w-full cursor-pointer flex-col gap-5 py-8 text-left transition-colors duration-200 sm:py-11 lg:flex-row lg:items-center lg:justify-between lg:gap-10 ${
                    isReversed ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Oversized Outlined Numeral */}
                  <span className="hollow-num shrink-0 font-display text-[clamp(3.3rem,7.4vw,6.4rem)] font-medium leading-[0.85] tracking-[-0.04em] num">
                    {numLabel}
                  </span>

                  {/* Giant Project Title + Stack & Status */}
                  <div
                    className={`min-w-0 flex-1 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isReversed
                        ? 'lg:text-left lg:group-hover:translate-x-2.5'
                        : 'lg:text-right lg:group-hover:-translate-x-2.5'
                    }`}
                  >
                    <h3 className="font-display text-[clamp(1.75rem,4.2vw,3.55rem)] font-medium uppercase leading-[1.02] tracking-[-0.035em] text-ink transition-colors group-hover:text-accent">
                      {project.title}
                    </h3>

                    <div
                      className={`mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1.5 font-mono text-xs text-muted ${
                        isReversed ? 'lg:justify-start' : 'lg:justify-end'
                      }`}
                    >
                      {project.demo && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-2.5 py-0.5 font-medium text-accent-text">
                          <span className="size-1.5 rounded-full bg-accent" aria-hidden="true" />
                          <span>Live</span>
                        </span>
                      )}
                      <span className="text-ink-soft">{project.tag[lang]}</span>
                      <span className="hidden text-line-strong sm:inline" aria-hidden="true">
                        /
                      </span>
                      <span className="hidden sm:inline">{project.stack.slice(0, 4).join(' · ')}</span>
                      <span className="text-line-strong" aria-hidden="true">
                        /
                      </span>
                      <span className="num">{project.year}</span>
                      <LuArrowUpRight
                        size={15}
                        className="text-ink transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                        aria-hidden="true"
                      />
                    </div>
                  </div>

                  {/* Mobile / Tablet Inline Visual Preview */}
                  <div
                    className={`mt-2 block aspect-[4/3.2] w-full overflow-hidden rounded-[6px] border border-line lg:hidden ${
                      project.image ? 'bg-[#eceae3]' : 'bg-surface'
                    }`}
                  >
                    {project.image ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        className="h-full w-full object-cover object-center mix-blend-multiply"
                      />
                    ) : (
                      <LaundryArchitectureVisual lang={lang} />
                    )}
                  </div>
                </button>
              </li>
            )
          })}
        </ol>
      </div>

      {/* Desktop Spring-Interpolated Floating Cursor Preview */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className={`pointer-events-none fixed left-0 top-0 z-40 hidden w-[370px] overflow-hidden rounded-[8px] border border-line bg-paper shadow-[0_28px_70px_-24px_rgba(14,14,13,0.48)] transition-opacity duration-200 lg:block ${
          hoveredProject ? 'opacity-100' : 'opacity-0'
        }`}
      >
        {hoveredProject && (
          <div>
            <div
              className={`aspect-[4/3.1] w-full overflow-hidden ${
                hoveredProject.image ? 'bg-[#eceae3]' : 'bg-surface'
              }`}
            >
              {hoveredProject.image ? (
                <img
                  src={hoveredProject.image}
                  alt=""
                  className="h-full w-full object-cover object-center mix-blend-multiply"
                />
              ) : (
                <LaundryArchitectureVisual lang={lang} compact />
              )}
            </div>
            <div className="flex items-center justify-between gap-3 border-t border-line bg-paper px-3.5 py-2.5 font-mono text-[11px]">
              <span className="truncate font-medium text-ink">{hoveredProject.title}</span>
              <span className="shrink-0 text-accent-text">
                {hoveredProject.demo
                  ? hoveredProject.demo.replace(/^https?:\/\//, '').replace(/\/$/, '')
                  : lang === 'id'
                    ? 'Buka studi kasus ↗'
                    : 'Case study ↗'}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* Full Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        lang={lang}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  )
}
