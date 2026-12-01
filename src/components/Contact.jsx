import { useState } from 'react'
import {
  LuArrowUpRight,
  LuCheck,
  LuChevronUp,
  LuCopy,
  LuDownload,
  LuMail,
} from 'react-icons/lu'
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import Reveal from './Reveal'
import { profile, uiText } from '../data'

export default function Contact({ lang }) {
  const [copied, setCopied] = useState(false)
  const t = uiText[lang]
  const c = t.contact

  const waMessage = encodeURIComponent(
    lang === 'id'
      ? 'Halo Ilman, saya tertarik mendiskusikan peluang kerja / kolaborasi setelah melihat portofolio Anda.'
      : 'Hi Ilman, I viewed your portfolio and would like to discuss a role or collaboration opportunity.',
  )

  const channels = [
    {
      label: 'LinkedIn',
      value: 'in/nafianilman',
      href: profile.linkedin,
      Icon: FaLinkedinIn,
    },
    {
      label: 'GitHub',
      value: '@ilman011004',
      href: profile.github,
      Icon: FaGithub,
    },
    {
      label: 'WhatsApp',
      value: profile.phone,
      href: `https://wa.me/${profile.whatsapp}?text=${waMessage}`,
      Icon: FaWhatsapp,
    },
    {
      label: 'Instagram',
      value: `@${profile.instagramHandle}`,
      href: profile.instagram,
      Icon: FaInstagram,
    },
  ]

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2400)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  return (
    <footer id="kontak" className="dark-grid bg-ink pb-12 pt-20 text-sheet md:pt-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="max-w-3xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-marigold">
              {c.eyebrow}
            </p>
            <h2 className="mt-3 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl md:text-6xl md:leading-[1.05]">
              {c.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {c.subtitle}
            </p>
          </div>

          {/* Primary Recruiter Action Row */}
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2.5 rounded-full bg-marigold px-6 py-3.5 text-sm font-bold text-ink transition-all hover:-translate-y-0.5 hover:bg-white sm:text-base"
            >
              {copied ? (
                <LuCheck size={17} aria-hidden="true" />
              ) : (
                <LuCopy size={16} aria-hidden="true" />
              )}
              <span>{copied ? c.copied : profile.email}</span>
            </button>

            <a
              href={`mailto:${profile.email}`}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-5 py-3.5 text-sm font-semibold text-white transition-all hover:-translate-y-0.5 hover:border-white hover:bg-white hover:text-ink sm:text-base"
            >
              <LuMail size={16} aria-hidden="true" />
              <span>{c.sendEmail}</span>
            </a>

            <a
              href={`https://wa.me/${profile.whatsapp}?text=${waMessage}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-emerald/40 bg-emerald/10 px-5 py-3.5 text-sm font-semibold text-emerald transition-all hover:-translate-y-0.5 hover:bg-emerald hover:text-ink sm:text-base"
            >
              <FaWhatsapp size={17} aria-hidden="true" />
              <span>{c.chatWa}</span>
            </a>

            {profile.cv && (
              <a
                href={profile.cv}
                download
                className="inline-flex items-center gap-2 rounded-full border border-white/20 px-5 py-3.5 text-sm font-semibold text-slate-200 transition-colors hover:border-marigold hover:text-marigold sm:text-base"
              >
                <LuDownload size={16} aria-hidden="true" />
                <span>{t.downloadCv}</span>
              </a>
            )}
          </div>
        </Reveal>

        {/* Contact Channel Grid */}
        <ul className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {channels.map(({ label, value, href, Icon }) => (
            <li key={label}>
              <a
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-4 transition-all hover:-translate-y-0.5 hover:border-marigold/50 hover:bg-white/[0.06]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-white/10 text-white transition-colors group-hover:bg-marigold group-hover:text-ink">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-400">
                      {label}
                    </span>
                    <span className="block truncate text-sm font-semibold text-white group-hover:text-marigold">
                      {value}
                    </span>
                  </div>
                </div>
                <LuArrowUpRight
                  size={16}
                  className="shrink-0 text-slate-400 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-marigold"
                  aria-hidden="true"
                />
              </a>
            </li>
          ))}
        </ul>

        {/* Bottom Copyright Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-7 text-sm text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1">
            <p>
              © {new Date().getFullYear()} {profile.name}
            </p>
            <span className="hidden text-white/20 sm:inline">•</span>
            <p className="text-xs text-slate-400">{profile.location[lang]}</p>
          </div>

          <a
            href="#"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-semibold text-slate-300 transition-colors hover:border-white hover:text-white"
          >
            <LuChevronUp size={14} aria-hidden="true" />
            <span>{c.backToTop}</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
