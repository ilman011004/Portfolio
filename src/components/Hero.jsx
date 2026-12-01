import {
  LuArrowRight,
  LuArrowUpRight,
  LuDownload,
  LuMail,
  LuMapPin,
} from 'react-icons/lu'
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6'
import { highlights, profile, uiText } from '../data'

export default function Hero({ lang }) {
  const t = uiText[lang]

  return (
    <section className="canvas-grid relative overflow-hidden border-b border-line">
      <div className="mx-auto max-w-6xl px-5 pb-16 pt-12 sm:px-6 md:pb-24 md:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-[1.22fr_0.78fr] lg:gap-14">
          {/* Left Column: Value Proposition */}
          <div>
            {/* Availability + Location Row */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald/30 bg-sheet px-3.5 py-1.5 text-xs font-semibold text-ink shadow-2xs sm:text-[0.8125rem]">
                <span className="pulse-dot relative inline-block size-2 rounded-full bg-emerald" aria-hidden="true" />
                <span>{profile.availability[lang]}</span>
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet/80 px-3 py-1.5 text-xs font-medium text-muted">
                <LuMapPin size={13} className="text-cobalt" aria-hidden="true" />
                <span>{profile.location[lang]}</span>
              </span>
            </div>

            {/* Eyebrow */}
            <p className="mt-7 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cobalt sm:text-[0.8125rem]">
              {profile.name} · {profile.role[lang]}
            </p>

            {/* Headline */}
            <h1 className="mt-3 font-display text-[clamp(2.25rem,5.2vw,3.85rem)] font-extrabold leading-[1.04] tracking-[-0.03em] text-ink">
              {profile.headline[lang]}
            </h1>

            {/* Sub-copy */}
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted sm:text-[1.09375rem]">
              {profile.intro[lang]}
            </p>

            {/* Primary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="group inline-flex items-center gap-2 rounded-full bg-cobalt px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-cobalt/20 transition-all hover:-translate-y-0.5 hover:bg-cobalt-deep sm:text-base"
              >
                <span>{t.viewProjects}</span>
                <LuArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              {profile.cv && (
                <a
                  href={profile.cv}
                  download
                  className="inline-flex items-center gap-2 rounded-full border border-ink/20 bg-sheet px-6 py-3.5 text-sm font-semibold text-ink shadow-2xs transition-all hover:-translate-y-0.5 hover:border-ink hover:bg-ink hover:text-sheet sm:text-base"
                >
                  <LuDownload size={16} aria-hidden="true" />
                  <span>{t.downloadCv}</span>
                </a>
              )}
            </div>

            {/* Quick Recruiter Social Links */}
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm">
              <span className="font-mono text-xs uppercase tracking-wider text-muted">
                {lang === 'id' ? 'Tautan cepat:' : 'Quick links:'}
              </span>
              <div className="flex items-center gap-2">
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Ilman Nafian"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet px-3.5 py-1.5 font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <FaLinkedinIn size={13} aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Ilman Nafian"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet px-3.5 py-1.5 font-semibold text-ink transition-colors hover:border-ink hover:bg-ink hover:text-sheet"
                >
                  <FaGithub size={14} aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href="#kontak"
                  aria-label="Kontak Email"
                  className="inline-flex items-center gap-1.5 rounded-full border border-line bg-sheet px-3.5 py-1.5 font-semibold text-ink transition-colors hover:border-cobalt hover:text-cobalt"
                >
                  <LuMail size={14} aria-hidden="true" />
                  <span>Email</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Executive Profile & Live Production Card */}
          <div className="mx-auto w-full max-w-[23.5rem] lg:ml-auto lg:mr-0">
            <div className="relative rounded-3xl border border-line bg-sheet p-4 shadow-[0_24px_64px_-28px_rgba(14,19,32,0.18)]">
              {/* Subtle Architectural Corner Marks */}
              <span className="pointer-events-none absolute -left-1.5 -top-1.5 size-3 rounded-[3px] border-2 border-cobalt bg-sheet" aria-hidden="true" />
              <span className="pointer-events-none absolute -right-1.5 -top-1.5 size-3 rounded-[3px] border-2 border-cobalt bg-sheet" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 size-3 rounded-[3px] border-2 border-cobalt bg-sheet" aria-hidden="true" />
              <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 size-3 rounded-[3px] border-2 border-cobalt bg-sheet" aria-hidden="true" />

              {/* Portrait Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-line/80 bg-white">
                <img
                  src={profile.photo}
                  alt={`Foto profesional ${profile.name}`}
                  className="aspect-[4/4.35] w-full object-cover object-top"
                />
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2 rounded-xl border border-line/80 bg-sheet/95 px-3 py-2 backdrop-blur-sm">
                  <div className="min-w-0">
                    <p className="truncate font-display text-sm font-bold text-ink">
                      {profile.name}
                    </p>
                    <p className="truncate font-mono text-[11px] text-muted">
                      {lang === 'id' ? 'S1 Informatika · UMM' : 'B.Sc. Informatics · UMM'}
                    </p>
                  </div>
                  <span className="shrink-0 rounded-lg bg-cobalt-soft px-2.5 py-1 font-mono text-xs font-bold text-cobalt">
                    {lang === 'id' ? 'IPK 3.67' : 'GPA 3.67'}
                  </span>
                </div>
              </div>

              {/* Shipped Production Highlight */}
              <a
                href="https://permatabtl.org/"
                target="_blank"
                rel="noreferrer"
                className="group mt-3 flex items-center justify-between gap-3 rounded-2xl bg-ink p-3.5 text-sheet transition-colors hover:bg-ink-soft"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="size-2 rounded-full bg-emerald" aria-hidden="true" />
                    <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.14em] text-marigold">
                      {t.liveShipped}
                    </span>
                  </div>
                  <p className="mt-1 truncate font-display text-sm font-bold text-white">
                    Yayasan Permata Batulicin
                  </p>
                  <p className="truncate text-xs text-slate-300">
                    CSR PT. Arutmin Indonesia · permatabtl.org
                  </p>
                </div>
                <span className="grid size-9 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition-all group-hover:bg-marigold group-hover:text-ink">
                  <LuArrowUpRight size={17} aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>

        {/* Credibility / Impact Strip */}
        <dl className="mt-14 grid grid-cols-2 overflow-hidden rounded-2xl border border-line bg-sheet shadow-xs md:mt-16 lg:grid-cols-4 lg:divide-x lg:divide-line">
          {highlights.map((item, idx) => (
            <div
              key={item.metric + idx}
              className={`p-5 sm:p-6 ${idx % 2 === 1 ? 'border-l border-line lg:border-l-0' : ''} ${
                idx >= 2 ? 'border-t border-line lg:border-t-0' : ''
              }`}
            >
              <dd className="font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                <span>{item.metric}</span>
                {item.suffix && (
                  <span className="font-mono text-base font-semibold text-cobalt sm:text-lg">
                    {item.suffix}
                  </span>
                )}
              </dd>
              <dt className="mt-1 text-sm font-bold text-ink">{item.label[lang]}</dt>
              <p className="mt-0.5 text-xs text-muted">{item.detail[lang]}</p>
            </div>
          ))}
        </dl>
      </div>
    </section>
  )
}
