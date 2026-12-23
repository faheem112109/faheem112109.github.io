import { useEffect, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Download, Mail, MapPin, GraduationCap, Atom } from 'lucide-react'
import { profile } from '../../data/portfolio.js'
import Button from '../ui/Button.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'

function useTypewriter(words, { type = 70, erase = 40, hold = 1600 } = {}) {
  const reduce = useReducedMotion()
  const [i, setI] = useState(0)
  const [text, setText] = useState(reduce ? words[0] : '')
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (reduce) {
      const t = setInterval(() => setI((n) => (n + 1) % words.length), 2500)
      return () => clearInterval(t)
    }
    const word = words[i]
    let t
    if (!deleting && text === word) t = setTimeout(() => setDeleting(true), hold)
    else if (deleting && text === '') { setDeleting(false); setI((n) => (n + 1) % words.length) }
    else t = setTimeout(() => setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1)), deleting ? erase : type)
    return () => clearTimeout(t)
  }, [text, deleting, i, words, reduce, type, erase, hold])

  return reduce ? words[i] : text
}

const fade = (d) => ({ initial: { opacity: 0, y: 20 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.6, delay: d, ease: [0.22, 1, 0.36, 1] } })

function Initials() {
  const letters = profile.name.split(' ').filter((w) => w.length > 2).map((w) => w[0]).join('')
  return <span className="font-display text-6xl font-bold text-white/90 sm:text-7xl">{letters}</span>
}

function ProfileVisual() {
  return (
    <motion.div {...fade(0.25)} className="relative mx-auto w-full max-w-md">
      <div aria-hidden="true" className="absolute -inset-10 rounded-full bg-accent/20 blur-3xl" />
      <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-2xl">
        <div className="relative grid aspect-square place-items-center overflow-hidden rounded-2xl bg-[radial-gradient(circle_at_30%_20%,#2a2466,transparent_60%),radial-gradient(circle_at_80%_90%,#13306b,transparent_55%),#0b0d16]">
          {profile.profileImage ? (
            <img src={profile.profileImage} alt={`Photo of ${profile.name}`} className="h-full w-full scale-[1.08] object-cover object-[50%_18%]" width="864" height="1184" loading="eager" />
          ) : (
            <>
              <div aria-hidden="true" className="grid-bg absolute inset-0 opacity-60" />
              <div className="relative grid h-40 w-40 place-items-center rounded-full border border-white/15 bg-white/[0.04] sm:h-48 sm:w-48">
                <Initials />
              </div>
            </>
          )}
        </div>
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="font-display font-semibold">{profile.name}</p>
            <p className="text-sm text-muted">{profile.title}</p>
          </div>
          {profile.availability && <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-emerald-400" aria-hidden="true" /> {profile.availability}
          </span>}
        </div>
      </div>

      <motion.div aria-hidden="true" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -left-4 top-8 hidden rounded-xl border border-line bg-surface-2/95 px-4 py-3 font-mono text-xs leading-relaxed shadow-xl backdrop-blur sm:block md:-left-10">
        <span className="text-accent">const</span> dev = {'{'}<br />
        &nbsp;&nbsp;stack: <span className="text-emerald-300">'MERN'</span>,<br />
        &nbsp;&nbsp;learning: <span className="text-sky-300">true</span><br />
        {'}'}
      </motion.div>
      <motion.div aria-hidden="true" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-3 bottom-24 hidden items-center gap-2 rounded-xl border border-line bg-surface-2/95 px-3 py-2 text-xs font-medium shadow-xl backdrop-blur sm:flex md:-right-8">
        <span className="grid h-7 w-7 place-items-center rounded-lg bg-accent-2/20 text-sky-300"><Atom size={15} /></span> React.js
      </motion.div>
    </motion.div>
  )
}

export default function Hero() {
  const role = useTypewriter(profile.roles)
  return (
    <section id="home" aria-labelledby="home-title" className="relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 md:pb-28 md:pt-40">
      <div aria-hidden="true" className="grid-bg pointer-events-none absolute inset-0" />
      <div aria-hidden="true" className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-accent/15 blur-[120px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 lg:grid-cols-[1.15fr_1fr]">
        <div>
          <motion.p {...fade(0)} className="mb-5 inline-flex flex-wrap items-center gap-x-4 gap-y-2 rounded-full border border-line bg-white/[0.03] px-4 py-1.5 text-sm text-muted">
            <span className="inline-flex items-center gap-1.5"><GraduationCap size={15} className="text-accent" aria-hidden="true" /> BS CS, 7th semester</span>
            <span className="inline-flex items-center gap-1.5"><MapPin size={15} className="text-accent" aria-hidden="true" /> {profile.location}</span>
          </motion.p>

          <motion.h1 {...fade(0.05)} id="home-title" className="font-display text-4xl font-bold leading-[1.08] sm:text-5xl md:text-6xl">
            Hi, I'm <span className="bg-gradient-to-r from-accent to-accent-2 bg-clip-text text-transparent">{profile.name}</span>
          </motion.h1>

          <motion.p {...fade(0.1)} className="mt-4 font-display text-xl font-semibold text-ink/90 sm:text-2xl">{profile.title}</motion.p>

          <motion.p {...fade(0.15)} className="mt-3 h-8 text-lg text-muted sm:text-xl" aria-live="off">
            <span className="sr-only">Roles: {profile.roles.join(', ')}. </span>
            <span aria-hidden="true">I'm a <span className="font-semibold text-accent">{role}</span><span className="caret" /></span>
          </motion.p>

          <motion.p {...fade(0.2)} className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">{profile.intro}</motion.p>

          <motion.div {...fade(0.25)} className="mt-9 flex flex-wrap gap-3">
            <Button href="#projects">View My Projects <ArrowRight size={16} aria-hidden="true" /></Button>
            <Button href={profile.cvUrl} variant="secondary" external><Download size={16} aria-hidden="true" /> Download CV</Button>
            <Button href="#contact" variant="secondary"><Mail size={16} aria-hidden="true" /> Contact Me</Button>
          </motion.div>

          <motion.div {...fade(0.3)} className="mt-9 flex flex-wrap items-center gap-4">
            <SocialLinks />
            <span className="h-px w-10 bg-line" aria-hidden="true" />
            <a href={`mailto:${profile.email}`} className="break-all text-sm text-muted transition-colors hover:text-ink">{profile.email}</a>
          </motion.div>
        </div>

        <ProfileVisual />
      </div>
    </section>
  )
}
