import { useEffect, useRef, useState } from 'react'
import { LuArrowDown, LuArrowUpRight, LuDownload } from 'react-icons/lu'
import { aboutChapters, profile, uiText } from '../data'

function clamp01(v) {
  return Math.max(0, Math.min(1, v))
}

function easeInOutCubic(t) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2
}

const HEADER_H = 0

// Soft horizontal edge feather applied ONCE on the center photo viewport so left/right dark wings stay untouched
const STAGE_FEATHER_MASK = {
  WebkitMaskImage:
    'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
  maskImage:
    'linear-gradient(to right, transparent 0%, black 18%, black 82%, transparent 100%)',
}

export default function About({ lang }) {
  const trackRef = useRef(null)
  const rigRef = useRef(null)
  const pointerTarget = useRef({ x: 0, y: 0 })
  const pointerSmooth = useRef({ x: 0, y: 0 })

  const [progress, setProgress] = useState(0)
  const [reducedMotion, setReducedMotion] = useState(false)

  const t = uiText[lang]

  // Scroll-driven timeline controlling ONLY the center photo transitions
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const syncReduced = () => setReducedMotion(mq.matches)
    syncReduced()
    mq.addEventListener?.('change', syncReduced)

    if (mq.matches) {
      return () => mq.removeEventListener?.('change', syncReduced)
    }

    let raf = 0
    const update = () => {
      raf = 0
      const el = trackRef.current
      if (!el) return
      const rect = el.getBoundingClientRect()
      const totalScroll = Math.max(1, el.offsetHeight - (window.innerHeight - HEADER_H))
      const walked = HEADER_H - rect.top
      setProgress(clamp01(walked / totalScroll))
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
      mq.removeEventListener?.('change', syncReduced)
    }
  }, [])

  // Gentle handheld parallax float on the center photo only
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches
    if (reduced || !fine) return

    let rafId = 0
    const tick = () => {
      pointerSmooth.current.x += (pointerTarget.current.x - pointerSmooth.current.x) * 0.065
      pointerSmooth.current.y += (pointerTarget.current.y - pointerSmooth.current.y) * 0.065
      if (rigRef.current) {
        const px = (pointerSmooth.current.x * -0.9).toFixed(3)
        const py = (pointerSmooth.current.y * -0.55).toFixed(3)
        rigRef.current.style.transform = `translate3d(${px}%, ${py}%, 0)`
      }
      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [])

  const onStagePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    if (!rect.width || !rect.height) return
    pointerTarget.current = {
      x: ((e.clientX - rect.left) / rect.width - 0.5) * 2,
      y: ((e.clientY - rect.top) / rect.height - 0.5) * 2,
    }
  }

  const onStagePointerLeave = () => {
    pointerTarget.current = { x: 0, y: 0 }
  }

  // Multi-directional photo-only transitions (NO orange line, NO zoom, dark wings stay 100% steady):
  // Photo 01 (0.00..0.34): Formal Studio -> gentle pan Left -> Right
  // Wipe 1->2 (0.24..0.44): Graduation sweeps Right -> Left inside center stage
  // Photo 02 (0.34..0.68): UMM Graduation -> gentle pan Right -> Left + tilt Up -> Down
  // Wipe 2->3 (0.58..0.78): Red Jacket sweeps Top -> Bottom inside center stage
  // Photo 03 (0.68..1.00): Low-Angle Red Jacket -> gentle crane Bottom -> Top + Left -> Right
  const s1 = clamp01(progress / 0.42)
  const wipe12 = easeInOutCubic(clamp01((progress - 0.24) / 0.2))
  const s2 = clamp01((progress - 0.26) / 0.5)
  const wipe23 = easeInOutCubic(clamp01((progress - 0.58) / 0.2))
  const s3 = clamp01((progress - 0.62) / 0.38)

  const activeIndex = progress < 0.34 ? 0 : progress < 0.69 ? 1 : 2

  // Subtle unzoomed directional drift (scale 1.03 strictly as edge bleed buffer)
  const cam1X = -1.1 + s1 * 2.2 - wipe12 * 1.4
  const cam1Y = 0.4 - s1 * 0.8

  const cam2X = (1 - wipe12) * 1.6 + 1.0 - s2 * 2.0
  const cam2Y = -0.6 + s2 * 1.2 - wipe23 * 0.8

  const cam3X = -1.0 + s3 * 2.0
  const cam3Y = (1 - wipe23) * -1.2 + 0.7 - s3 * 1.4

  // Static unified editorial copy — ONLY the center photo changes while scrolling
  const staticBio =
    lang === 'id'
      ? {
          eyebrow: 'Tentang saya',
          headline: 'Lulusan S1 Informatika.',
          copy: 'Saya Ilman, lulusan Informatika UMM yang fokus sebagai Fullstack Developer. Saya menikmati seluruh proses membangun aplikasi web dan mobile—dari menata data dan API di belakang layar sampai memastikan tampilannya nyaman dipakai sehari-hari. Beberapa karya saya seperti permatabtl.org dan yppiarrasyid.or.id sudah aktif digunakan langsung.',
          meta: 'IPK 3.67 / 4.00 · HKI 2025 · English CEFR C1',
        }
      : {
          eyebrow: 'About me',
          headline: 'B.Sc. Informatics graduate.',
          copy: 'I’m Ilman, an Informatics graduate from UMM focused on fullstack development. I enjoy the full craft of building web and mobile apps—from shaping data and APIs behind the scenes to polishing interfaces people actually enjoy using, including live sites like permatabtl.org and yppiarrasyid.or.id.',
          meta: 'GPA 3.67 / 4.00 · HKI 2025 · English CEFR C1',
        }

  // Accessible static fallback for prefers-reduced-motion
  if (reducedMotion) {
    return (
      <section
        id="tentang"
        data-cursor-theme="dark"
        className="border-b border-dark-line bg-[#0e0f0e] py-20 text-on-dark"
      >
        <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-8">
            <h2 className="font-display text-4xl font-bold uppercase leading-none tracking-[-0.04em] text-[#FF461F] sm:text-6xl">
              Ilman Nafian
            </h2>
            <p className="font-mono text-xs uppercase tracking-wider text-on-dark/75">
              Fullstack Developer · {profile.location[lang]}
            </p>
          </div>

          <p className="mt-6 max-w-2xl text-sm leading-relaxed text-on-dark/85">{staticBio.copy}</p>

          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {aboutChapters.map((ch) => (
              <article key={ch.num} className="flex flex-col">
                <div className="aspect-[3/4] overflow-hidden bg-dark-surface">
                  <img
                    src={ch.image}
                    alt={`${profile.name} — ${ch.tag[lang]}`}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <p className="mt-3 font-mono text-xs text-[#FF461F] num">
                  {ch.num} · {ch.tag[lang]}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="tentang"
      ref={trackRef}
      data-cursor-theme="dark"
      aria-label={lang === 'id' ? 'Tentang Ilman Nafian' : 'About Ilman Nafian'}
      className="relative h-[320svh] bg-[#0e0f0e]"
    >
      {/* Full-Screen Single-Frame Dark Editorial Stage (ONLY Center Photo Changes) */}
      <div
        onPointerMove={onStagePointerMove}
        onPointerLeave={onStagePointerLeave}
        className="sticky top-0 h-[100svh] min-h-[480px] w-full overflow-hidden border-b border-white/10 bg-[#0e0f0e]"
      >
        {/* Constant Moody Dark Studio Backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 52% 90% at 50% 50%, #1d1f1c 0%, #121311 58%, #0b0c0b 100%)',
          }}
          aria-hidden="true"
        />

        {/* CENTER FEATHERED PHOTO STAGE (Only This Layer Swaps Photos — Zero Box, Zero Zoom) */}
        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <div
            style={STAGE_FEATHER_MASK}
            className="relative h-full w-full max-w-[min(100%,calc(100svh*0.84))] overflow-hidden"
          >
            {/* Subtle Handheld Camera Rig */}
            <div ref={rigRef} className="absolute -inset-[1.8%] will-change-transform">
              {/* PHOTO 01 — Studio Formal Suit (Pan Left -> Right) */}
              <div className="absolute inset-0 overflow-hidden bg-[#eaebef]">
                <img
                  src={aboutChapters[0].image}
                  alt={`${profile.name} — ${aboutChapters[0].tag[lang]}`}
                  style={{
                    transform: `translate3d(${cam1X.toFixed(2)}%, ${cam1Y.toFixed(2)}%, 0) scale(1.03)`,
                  }}
                  className="h-full w-full object-cover object-[50%_18%] will-change-transform"
                />
              </div>

              {/* PHOTO 02 — UMM Campus Graduation (Wipes Right -> Left, Pure Photo Edge) */}
              <div
                className="absolute inset-0 overflow-hidden bg-[#121614] will-change-[clip-path]"
                style={{
                  clipPath: `inset(0% 0% 0% ${((1 - wipe12) * 100).toFixed(2)}%)`,
                }}
              >
                <img
                  src={aboutChapters[1].image}
                  alt={`${profile.name} — ${aboutChapters[1].tag[lang]}`}
                  style={{
                    transform: `translate3d(${cam2X.toFixed(2)}%, ${cam2Y.toFixed(2)}%, 0) scale(1.03)`,
                  }}
                  className="h-full w-full object-cover object-[50%_42%] will-change-transform"
                />
              </div>

              {/* PHOTO 03 — Low-Angle Red Jacket & Open Sky (Wipes Top -> Bottom, Pure Photo Edge) */}
              <div
                className="absolute inset-0 overflow-hidden bg-[#c5d6e0] will-change-[clip-path]"
                style={{
                  clipPath: `inset(0% 0% ${((1 - wipe23) * 100).toFixed(2)}% 0%)`,
                }}
              >
                <img
                  src={aboutChapters[2].image}
                  alt={`${profile.name} — ${aboutChapters[2].tag[lang]}`}
                  style={{
                    transform: `translate3d(${cam3X.toFixed(2)}%, ${cam3Y.toFixed(2)}%, 0) scale(1.03)`,
                  }}
                  className="h-full w-full object-cover object-[50%_48%] will-change-transform"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Subtle Dark Top/Bottom Edge Polish Over Stage for Consistent Bottom Bar Contrast */}
        <div
          className="pointer-events-none absolute inset-0 z-10"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,12,11,0.42) 0%, rgba(11,12,11,0) 14%, rgba(11,12,11,0) 80%, rgba(11,12,11,0.72) 100%)',
          }}
          aria-hidden="true"
        />

        {/* Mobile Bottom Scrim */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-60 bg-gradient-to-t from-black/90 via-black/65 to-transparent lg:hidden"
          aria-hidden="true"
        />

        {/* STEADY DARK EDITORIAL HUD (Always Crisp On-Dark Typography) */}
        <div className="relative z-20 mx-auto flex h-full w-full max-w-[1400px] flex-col justify-between px-5 py-6 text-on-dark sm:px-8 sm:py-7 lg:px-12 lg:py-8">
          {/* TOP STRIP: Left & Right Only — Top-Right Staggered Below Floating Glass Menu Pill */}
          <div className="flex shrink-0 items-start justify-between gap-4">
            <div className="pt-2 font-mono text-[10px] uppercase leading-relaxed tracking-[0.12em] sm:text-[11px]">
              <p className="text-on-dark/90">
                <span>{lang === 'id' ? 'Berbasis di ' : 'Based in '}</span>
                <strong className="font-bold text-white">Tanah Bumbu</strong>
              </p>
            </div>

            <div className="pt-14 text-right sm:pt-16">
              <p className="font-display text-[clamp(1.25rem,min(2.6vw,4.3svh),2.45rem)] font-bold uppercase leading-[0.88] tracking-[-0.04em] text-[#FF461F]">
                <span className="block">Fullstack</span>
                <span className="block">Developer</span>
              </p>
              <p className="mt-1.5 hidden font-mono text-[10px] uppercase tracking-[0.12em] text-on-dark/80 sm:block sm:text-[11px]">
                Laravel · React · Next.js · Flutter
              </p>
            </div>
          </div>

          {/* MIDDLE ROW: Steady Left Bio + Steady Right Live Portals & CV */}
          <div className="my-auto flex min-h-0 flex-1 flex-col justify-end py-2 lg:flex-row lg:items-center lg:justify-between">
            {/* LEFT WING */}
            <div className="flex flex-col justify-center lg:max-w-[23.5rem]">
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-on-dark/75 sm:text-[11px]">
                {staticBio.eyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(2.25rem,min(5vw,7.6svh),4.8rem)] font-bold uppercase leading-[0.84] tracking-[-0.045em] text-[#FF461F]">
                <span className="block">Ilman</span>
                <span className="block">Nafian</span>
              </h2>

              <div className="mt-3 max-w-[31ch] xl:mt-4">
                <h3 className="font-display text-[clamp(0.95rem,min(1.5vw,2.5svh),1.25rem)] font-medium leading-snug tracking-[-0.02em] text-on-dark">
                  {staticBio.headline}
                </h3>
                <p className="mt-1.5 text-[clamp(0.75rem,min(1.02vw,1.9svh),0.875rem)] leading-[1.54] text-on-dark/85">
                  {staticBio.copy}
                </p>
                <p className="mt-2 inline-flex items-center gap-2 font-mono text-[11px] font-medium text-on-dark">
                  <span className="size-1.5 shrink-0 bg-[#FF461F]" aria-hidden="true" />
                  <span>{staticBio.meta}</span>
                </p>
              </div>
            </div>

            {/* RIGHT BOTTOM CALLOUT (Desktop Only) */}
            <div className="hidden flex-col items-end justify-end self-end pb-1 text-right lg:flex lg:max-w-[19rem]">
              <span className="mb-3 block size-7 bg-[#FF461F] xl:size-9" aria-hidden="true" />
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#FF5530] sm:text-[11px]">
                {lang === 'id' ? 'Live di produksi' : 'Live in production'}
              </p>
              <div className="mt-1 flex flex-col items-end gap-1 font-display text-sm font-semibold tracking-[-0.015em] xl:text-base">
                <a
                  href="https://permatabtl.org/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={lang === 'id' ? 'Buka' : 'Visit'}
                  className="u-link text-on-dark hover:text-[#FF5530]"
                >
                  <span>permatabtl.org</span>
                  <LuArrowUpRight size={13} aria-hidden="true" />
                </a>
                <a
                  href="https://yppiarrasyid.or.id/"
                  target="_blank"
                  rel="noreferrer"
                  data-cursor={lang === 'id' ? 'Buka' : 'Visit'}
                  className="u-link text-on-dark hover:text-[#FF5530]"
                >
                  <span>yppiarrasyid.or.id</span>
                  <LuArrowUpRight size={13} aria-hidden="true" />
                </a>
              </div>

              {profile.cv && (
                <a href={profile.cv} download className="pill-dark-primary mt-3 !min-h-[38px] !px-4 !text-xs">
                  <LuDownload size={13} aria-hidden="true" />
                  <span>{t.downloadCv}</span>
                </a>
              )}
            </div>
          </div>

          {/* SINGLE COMPACT BOTTOM BAR */}
          <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/15 pt-3">
            {/* Left: Signature Bessinski Hairline Progress Line + Sliding Half-Circle */}
            <div
              className="relative flex h-4 max-w-[260px] flex-1 items-center"
              aria-hidden="true"
            >
              <span className="h-[1px] w-full bg-[#FF461F]/55" />
              <span
                className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2"
                style={{ left: `${(6 + progress * 88).toFixed(2)}%` }}
              >
                <span className="relative block size-3.5 overflow-hidden rounded-full border border-[#FF461F]">
                  <span className="absolute inset-y-0 left-0 w-1/2 bg-[#FF461F]" />
                </span>
              </span>
            </div>

            {/* Right: Scroll Cue (+ Mobile-Only CV) */}
            <div className="flex items-center gap-3">
              {profile.cv && (
                <span className="lg:hidden">
                  <a href={profile.cv} download className="pill-dark-primary !min-h-[30px] !px-3 !text-xs">
                    <LuDownload size={12} aria-hidden="true" />
                    <span>CV</span>
                  </a>
                </span>
              )}
              <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.12em] text-on-dark/80 sm:text-[11px]">
                <span>
                  {activeIndex < 2
                    ? lang === 'id'
                      ? 'Gulir ganti foto'
                      : 'Scroll next photo'
                    : lang === 'id'
                      ? 'Lanjut ke stack'
                      : 'Continue to stack'}
                </span>
                <LuArrowDown size={12} className="text-[#FF461F]" aria-hidden="true" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
