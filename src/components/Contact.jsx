import { useState } from 'react'
import { LuArrowUp, LuArrowUpRight, LuCheck, LuCopy, LuDownload } from 'react-icons/lu'
import { profile, uiText } from '../data'

export default function Contact({ lang }) {
  const [copied, setCopied] = useState(false)
  const t = uiText[lang]
  const c = t.contact

  const waMessage = encodeURIComponent(
    lang === 'id'
      ? 'Halo Ilman, saya tertarik mendiskusikan peluang Fullstack Developer atau kolaborasi setelah melihat portofolio Anda.'
      : 'Hi Ilman, I saw your portfolio and would like to discuss a Fullstack Developer role or collaboration.',
  )
  const waHref = `https://wa.me/${profile.whatsapp}?text=${waMessage}`

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }

  const contactRows = [
    {
      label: 'Email',
      value: profile.email,
      actionType: 'copy',
    },
    {
      label: 'WhatsApp',
      value: profile.phone,
      href: waHref,
      actionLabel: c.chat,
    },
    {
      label: 'GitHub',
      value: profile.githubHandle,
      href: profile.github,
      actionLabel: c.open,
    },
    {
      label: 'LinkedIn',
      value: profile.linkedinHandle,
      href: profile.linkedin,
      actionLabel: c.open,
    },
    {
      label: 'Instagram',
      value: `@${profile.instagramHandle}`,
      href: profile.instagram,
      actionLabel: c.open,
    },
  ]

  return (
    <footer id="kontak" className="bg-dark pb-10 pt-20 text-on-dark sm:pt-28">
      <div className="mx-auto max-w-[1360px] px-5 sm:px-8 lg:px-12">
        {/* Monumental Staggered Closing Heading */}
        <h2 className="font-display text-[clamp(3rem,10.5vw,9.2rem)] font-medium uppercase leading-[0.88] tracking-[-0.045em] text-on-dark">
          <span className="block">{c.line1}</span>
          <span className="mt-1 block sm:text-right">
            {c.line2.replace('.', '')}
            <span className="text-accent">.</span>
          </span>
        </h2>

        {/* Split: Pitch + Interactive Copy/Action Rows */}
        <div className="mt-14 grid gap-12 border-t border-dark-line pt-10 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-between gap-8 lg:col-span-5">
            <div>
              <p className="max-w-[44ch] text-base leading-[1.7] text-dark-muted sm:text-lg">
                {c.subtitle}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href={`mailto:${profile.email}`} className="pill-dark-primary">
                  <span>{profile.email}</span>
                  <LuArrowUpRight size={15} aria-hidden="true" />
                </a>

                {profile.cv && (
                  <a
                    href={profile.cv}
                    download
                    className="inline-flex min-h-[2.85rem] items-center gap-2 rounded-full border border-dark-line px-5 text-sm font-medium text-on-dark transition-colors hover:border-on-dark"
                  >
                    <LuDownload size={15} aria-hidden="true" />
                    <span>{t.downloadCv}</span>
                  </a>
                )}
              </div>
            </div>

            <p className="font-mono text-xs text-dark-muted">
              {profile.location[lang]}
            </p>
          </div>

          {/* Interactive Contact Tracklist Rows */}
          <ul className="divide-y divide-dark-line border-y border-dark-line lg:col-span-7">
            {contactRows.map((row) => (
              <li key={row.label} className="group">
                {row.actionType === 'copy' ? (
                  <button
                    type="button"
                    data-cursor={copied ? c.copied : c.copy}
                    onClick={copyEmail}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 py-4 text-left transition-colors hover:text-accent sm:py-5"
                  >
                    <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-8">
                      <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-dark-muted">
                        {row.label}
                      </span>
                      <span className="truncate font-display text-base font-medium text-on-dark transition-colors group-hover:text-accent sm:text-lg">
                        {row.value}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-dark-line px-3.5 py-1.5 font-mono text-xs text-on-dark transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-white">
                      {copied ? <LuCheck size={13} aria-hidden="true" /> : <LuCopy size={13} aria-hidden="true" />}
                      <span>{copied ? c.copied : c.copy}</span>
                    </span>
                  </button>
                ) : (
                  <a
                    href={row.href}
                    target="_blank"
                    rel="noreferrer"
                    className="flex w-full items-center justify-between gap-4 py-4 transition-colors sm:py-5"
                  >
                    <div className="flex min-w-0 flex-col gap-0.5 sm:flex-row sm:items-baseline sm:gap-8">
                      <span className="w-24 shrink-0 font-mono text-xs uppercase tracking-wider text-dark-muted">
                        {row.label}
                      </span>
                      <span className="truncate font-display text-base font-medium text-on-dark transition-colors group-hover:text-accent sm:text-lg">
                        {row.value}
                      </span>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-dark-line px-3.5 py-1.5 font-mono text-xs text-dark-muted transition-colors group-hover:border-accent group-hover:text-on-dark">
                      <span>{row.actionLabel}</span>
                      <LuArrowUpRight size={13} aria-hidden="true" />
                    </span>
                  </a>
                )}
              </li>
            ))}
          </ul>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-dark-line pt-6 font-mono text-xs text-dark-muted">
          <p>
            © {new Date().getFullYear()} {profile.name} · Fullstack Developer
          </p>

          <a
            href="#top"
            className="u-link text-on-dark hover:text-accent"
          >
            <span>{c.backToTop}</span>
            <LuArrowUp size={13} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  )
}
