import { GraduationCap, MapPin, Mail } from 'lucide-react'
import { about, profile, education } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'

export default function About() {
  const uni = education[0]
  const facts = [
    { Icon: GraduationCap, label: 'Studying', value: `${uni.degree}, ${uni.school}` },
    { Icon: MapPin, label: 'Based in', value: profile.location },
    { Icon: Mail, label: 'Email', value: profile.email },
  ]
  return (
    <Section id="about" label="About me" title="About Me">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr]">
        <Reveal>
          {about.paragraphs.map((p) => (
            <p key={p.slice(0, 20)} className="mb-5 text-base leading-relaxed text-muted sm:text-lg">{p}</p>
          ))}
          <dl className="mt-8 grid gap-3">
            {facts.map(({ Icon: I, label, value }) => (
              <div key={label} className="flex items-center gap-4 rounded-xl border border-line bg-surface/60 px-4 py-3">
                <I size={20} className="shrink-0 text-accent" aria-hidden="true" />
                <dt className="w-20 shrink-0 text-sm text-muted">{label}</dt>
                <dd className="break-words text-sm font-medium">{value}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="grid gap-4 sm:grid-cols-2">
          {about.highlights.map((h, i) => (
            <Reveal key={h.title} delay={i * 0.06} className={i === about.highlights.length - 1 ? 'sm:col-span-2' : ''}>
              <Card className="h-full">
                <span className="mb-4 grid h-11 w-11 place-items-center rounded-xl bg-accent/12 text-accent"><Icon name={h.icon} size={20} /></span>
                <h3 className="font-display font-semibold">{h.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{h.text}</p>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  )
}
