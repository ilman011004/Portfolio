import Reveal from './Reveal'

export default function Section({
  id,
  eyebrow,
  title,
  intro,
  rightSlot,
  children,
  tone = 'plain',
  className = '',
}) {
  return (
    <section
      id={id}
      className={`border-b border-line py-20 md:py-28 ${
        tone === 'sheet' ? 'bg-sheet' : 'bg-canvas'
      } ${className}`}
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-6">
        <Reveal>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              {eyebrow && (
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-cobalt">
                  {eyebrow}
                </p>
              )}
              <h2 className="mt-2.5 font-display text-3xl font-extrabold tracking-tight text-ink sm:text-4xl md:text-[2.75rem] md:leading-[1.08]">
                {title}
              </h2>
              {intro && (
                <p className="mt-3.5 text-base leading-relaxed text-muted sm:text-[1.0625rem]">
                  {intro}
                </p>
              )}
            </div>
            {rightSlot && <div className="shrink-0">{rightSlot}</div>}
          </div>
        </Reveal>

        <div className="mt-12">{children}</div>
      </div>
    </section>
  )
}
