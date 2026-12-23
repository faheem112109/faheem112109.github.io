import { GraduationCap, School } from 'lucide-react'
import { education } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'

export default function Education() {
  return (
    <Section id="education" label="Academic journey" title="Education">
      <ol className="relative ml-3 border-l border-line sm:ml-5">
        {education.map((ed, i) => {
          const I = i === 0 ? GraduationCap : School
          return (
            <li key={ed.degree} className="relative mb-8 pl-10 last:mb-0 sm:pl-14">
              <span className={`absolute -left-[21px] top-6 grid h-10 w-10 place-items-center rounded-full border ${ed.current ? 'border-accent bg-accent text-white shadow-[0_0_0_6px_rgb(139_123_255/0.15)]' : 'border-line bg-surface-2 text-muted'}`}>
                <I size={18} aria-hidden="true" />
              </span>
              <Reveal delay={i * 0.1}>
                <Card className="sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-xl font-semibold">{ed.degree}</h3>
                    <span className="rounded-full border border-line bg-white/[0.03] px-3 py-1 text-sm text-muted">{ed.period}</span>
                  </div>
                  <p className="mt-1 text-accent">{ed.school}</p>
                  {ed.note && (
                    <p className="mt-3 inline-flex items-center gap-2 text-sm text-muted">
                      {ed.current && <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" />} {ed.note}
                    </p>
                  )}
                </Card>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </Section>
  )
}
