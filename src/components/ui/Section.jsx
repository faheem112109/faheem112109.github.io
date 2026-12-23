import Reveal from './Reveal.jsx'

export default function Section({ id, label, title, lead, children, className = '' }) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={`relative px-4 py-20 sm:px-6 md:py-28 ${className}`}>
      <div className="mx-auto max-w-6xl">
        <Reveal className="mb-12 max-w-2xl md:mb-14">
          {label && <p className="mb-3 text-sm font-medium text-accent">{label}</p>}
          <h2 id={`${id}-title`} className="font-display text-3xl font-bold leading-tight sm:text-4xl md:text-[44px]">
            {title}
          </h2>
          {lead && <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">{lead}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}
