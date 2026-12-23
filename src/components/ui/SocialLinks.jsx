import { socials } from '../../data/portfolio.js'
import { GithubIcon, LinkedinIcon } from './BrandIcons.jsx'

const box =
  'grid h-11 w-11 place-items-center rounded-xl border border-line bg-white/[0.03] text-muted transition duration-200'

/** GitHub + LinkedIn icons. A link left empty in portfolio.js renders as a muted "coming soon" icon, never a dead link. */
export default function SocialLinks({ className = '' }) {
  const items = [
    { name: 'GitHub', url: socials.github, Icon: GithubIcon },
    { name: 'LinkedIn', url: socials.linkedin, Icon: LinkedinIcon },
  ]
  return (
    <div className={`flex gap-3 ${className}`}>
      {items.map(({ name, url, Icon }) =>
        url ? (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" aria-label={`${name} profile`}
            className={`${box} hover:-translate-y-0.5 hover:border-accent/60 hover:text-ink`}>
            <Icon />
          </a>
        ) : (
          <span key={name} title={`${name} profile coming soon`} aria-label={`${name} profile coming soon`} role="img"
            className={`${box} cursor-default opacity-50`}>
            <Icon />
          </span>
        ),
      )}
    </div>
  )
}
