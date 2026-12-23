import { Briefcase, Check } from 'lucide-react'
import { experience } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'

export default function Experience() {
  return (
    <Section id="experience" label="Hands-on work" title="Experience">
      <div className="grid gap-6">
        {experience.map((e) => (
          <Reveal key={e.role}>
            <Card hover={false} className="grid gap-6 sm:p-8 md:grid-cols-[auto_1fr]">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-accent/25 to-accent-2/20 text-accent">
                <Briefcase size={24} aria-hidden="true" />
              </span>
              <div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="font-display text-xl font-semibold sm:text-2xl">{e.role}</h3>
                  {e.period && <span className="text-sm text-muted">{e.period}</span>}
                </div>
                {e.org && <p className="mt-1 text-accent">{e.org}</p>}
                <p className="mt-3 max-w-3xl leading-relaxed text-muted">{e.description}</p>
                <ul className="mt-5 grid gap-3 md:grid-cols-3">
                  {e.points.map((pt) => (
                    <li key={pt} className="flex gap-3 rounded-xl border border-line bg-white/[0.02] p-4 text-sm leading-relaxed text-ink/85">
                      <Check size={18} className="mt-0.5 shrink-0 text-emerald-400" aria-hidden="true" /> {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
