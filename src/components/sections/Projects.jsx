import { ExternalLink } from 'lucide-react'
import { projects } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'
import Tag from '../ui/Tag.jsx'
import Button from '../ui/Button.jsx'
import { GithubIcon } from '../ui/BrandIcons.jsx'
import ProjectThumb from './ProjectThumb.jsx'

function ProjectLink({ url, label, icon, variant }) {
  if (!url) {
    return (
      <Button variant={variant} disabled aria-label={`${label} coming soon`} title="Link coming soon" className="!py-2.5">
        {icon} {label} <span className="text-xs font-normal opacity-80">· soon</span>
      </Button>
    )
  }
  return <Button href={url} external variant={variant} className="!py-2.5">{icon} {label}</Button>
}

export default function Projects() {
  return (
    <Section id="projects" label="Selected work" title="Featured Projects"
      lead="A few things I've built, from an AI-powered inspection platform to smaller everyday tools.">
      <div className="grid gap-6 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.08} className={p.featured ? 'md:col-span-2' : ''}>
            <Card as="article" className={`group h-full !p-4 sm:!p-5 ${p.featured ? 'md:grid md:grid-cols-[1.15fr_1fr] md:items-center md:gap-8' : ''}`}>
              <ProjectThumb project={p} />
              <div className="px-1 pb-1 pt-5 md:pt-0">
                {p.featured && <p className="mb-2 text-sm font-medium text-accent">Featured project</p>}
                <h3 className={`font-display font-semibold leading-snug ${p.featured ? 'text-2xl' : 'mt-1 text-xl'}`}>{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">{p.description}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label="Technologies">
                  {p.tech.map((t) => <li key={t}><Tag>{t}</Tag></li>)}
                </ul>
                <div className="mt-6 flex flex-wrap gap-3">
                  <ProjectLink url={p.liveUrl} label="Live Demo" variant="primary" icon={<ExternalLink size={16} aria-hidden="true" />} />
                  <ProjectLink url={p.githubUrl} label="GitHub" variant="secondary" icon={<GithubIcon size={16} />} />
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
