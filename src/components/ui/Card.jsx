import { motion } from 'framer-motion'

export default function Card({ as = 'div', className = '', children, hover = true, ...props }) {
  const M = motion[as]
  return (
    <M
      whileHover={hover ? { y: -4 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      className={`rounded-2xl border border-line bg-surface/80 p-6 shadow-[0_1px_0_0_rgb(255_255_255/0.04)_inset] transition-colors duration-300 ${hover ? 'hover:border-accent/40' : ''} ${className}`}
      {...props}
    >
      {children}
    </M>
  )
}
