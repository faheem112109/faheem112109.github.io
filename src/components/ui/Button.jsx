const base =
  'inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold transition duration-200 min-h-11 disabled:cursor-not-allowed disabled:opacity-60'

const variants = {
  primary:
    'bg-accent text-white shadow-[0_8px_30px_-8px_rgb(139_123_255/0.7)] hover:bg-[#9d8fff] hover:-translate-y-0.5',
  secondary: 'border border-line bg-white/[0.03] text-ink hover:border-accent/60 hover:bg-white/[0.06] hover:-translate-y-0.5',
  ghost: 'text-muted hover:text-ink',
}

/** Renders an <a> when `href` is given, otherwise a <button>. */
export default function Button({ href, variant = 'primary', className = '', children, external, ...props }) {
  const cls = `${base} ${variants[variant]} ${className}`
  if (href) {
    const ext = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
    return (
      <a href={href} className={cls} {...ext} {...props}>
        {children}
      </a>
    )
  }
  return (
    <button type="button" className={cls} {...props}>
      {children}
    </button>
  )
}
