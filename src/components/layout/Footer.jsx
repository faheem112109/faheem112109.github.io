import { navLinks, profile } from '../../data/portfolio.js'
import SocialLinks from '../ui/SocialLinks.jsx'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="border-t border-line bg-surface/50 px-4 pb-10 pt-14 sm:px-6">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-[1.3fr_1fr_auto] md:items-start">
        <div>
          <a href="#home" className="font-display text-xl font-bold">{profile.logo}<span className="text-accent">.</span></a>
          <p className="mt-3 font-medium">{profile.name}</p>
          <p className="text-sm text-muted">{profile.title}</p>
        </div>
        <nav aria-label="Footer">
          <ul className="grid grid-cols-2 gap-x-8 gap-y-2 text-sm sm:grid-cols-3">
            {navLinks.map((l) => (
              <li key={l.id}><a href={`#${l.id}`} className="text-muted transition-colors hover:text-ink">{l.label}</a></li>
            ))}
          </ul>
        </nav>
        <SocialLinks />
      </div>
      <div className="mx-auto mt-12 max-w-6xl border-t border-line pt-6 text-sm text-muted">
        © {year} {profile.name}. All rights reserved.
      </div>
    </footer>
  )
}
