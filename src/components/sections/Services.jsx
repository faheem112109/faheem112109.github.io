import { services } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'

export default function Services() {
  return (
    <Section id="services" label="How I can help" title="Services"
      lead="Ways I can help you bring a website or web application to life.">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.title} delay={(i % 3) * 0.08}>
            <Card className="group h-full">
              <span className="mb-5 grid h-12 w-12 place-items-center rounded-xl border border-line bg-white/[0.03] text-accent transition-colors duration-300 group-hover:border-accent/50 group-hover:bg-accent group-hover:text-white">
                <Icon name={s.icon} size={22} />
              </span>
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
