import { motion } from 'framer-motion'
import { skills } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'
import Icon from '../ui/Icon.jsx'

export default function Skills() {
  return (
    <Section id="skills" label="What I work with" title="Technical Skills"
      lead="The languages, frameworks and tools I use to design, build and ship web applications.">
      <div className="grid gap-5 sm:grid-cols-2">
        {skills.map((group, gi) => (
          <Reveal key={group.category} delay={gi * 0.08}>
            <Card className="group h-full">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-accent/25 to-accent-2/20 text-accent transition-transform duration-300 group-hover:scale-110">
                  <Icon name={group.icon} size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold">{group.category}</h3>
                <span className="ml-auto text-xs text-muted">{group.items.length} skills</span>
              </div>
              <ul className="flex flex-wrap gap-2">
                {group.items.map((s) => (
                  <motion.li key={s} whileHover={{ y: -3 }}
                    className="cursor-default rounded-lg border border-line bg-white/[0.03] px-3.5 py-2 text-sm font-medium text-ink/90 transition-colors hover:border-accent/50 hover:bg-accent/10 hover:text-white">
                    {s}
                  </motion.li>
                ))}
              </ul>
            </Card>
          </Reveal>
        ))}
      </div>
    </Section>
  )
}
