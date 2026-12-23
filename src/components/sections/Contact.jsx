import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Mail, MapPin, Send, CheckCircle2, AlertCircle, Loader2, Copy } from 'lucide-react'
import { profile, contactEndpoint } from '../../data/portfolio.js'
import Section from '../ui/Section.jsx'
import Reveal from '../ui/Reveal.jsx'
import Card from '../ui/Card.jsx'
import Button from '../ui/Button.jsx'
import SocialLinks from '../ui/SocialLinks.jsx'

const empty = { name: '', email: '', subject: '', message: '' }
const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function validate(v) {
  const e = {}
  if (v.name.trim().length < 2) e.name = 'Please enter your name.'
  if (!emailRe.test(v.email.trim())) e.email = 'Please enter a valid email address.'
  if (v.subject.trim().length < 3) e.subject = 'Please add a short subject.'
  if (v.message.trim().length < 10) e.message = 'Your message should be at least 10 characters.'
  return e
}

const fields = [
  { name: 'name', label: 'Name', type: 'text', autoComplete: 'name', placeholder: 'Your name' },
  { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
  { name: 'subject', label: 'Subject', type: 'text', autoComplete: 'off', placeholder: 'What is this about?', full: true },
]

const mailtoHref = (v) =>
  `mailto:${profile.email}?subject=${encodeURIComponent(v.subject.trim() || 'Hello from your portfolio')}&body=${encodeURIComponent(
    `${v.message.trim()}\n\n${v.name.trim()}${v.email.trim() ? ` (${v.email.trim()})` : ''}`,
  )}`

const inputCls = (err) =>
  `w-full rounded-xl border bg-bg/60 px-4 py-3 text-base text-ink placeholder:text-muted/60 transition focus:outline-none focus:ring-2 ${err ? 'border-rose-400/70 focus:ring-rose-400/30' : 'border-line focus:border-accent focus:ring-accent/25'}`

export default function Contact() {
  const [values, setValues] = useState(empty)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState({ state: 'idle', msg: '' })
  const [copied, setCopied] = useState(false)

  const onChange = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const onSubmit = async (e) => {
    e.preventDefault()
    if (e.target.elements._honey.value) return // bot trap
    const errs = validate(values)
    setErrors(errs)
    if (Object.keys(errs).length) {
      document.getElementById(`contact-${Object.keys(errs)[0]}`)?.focus()
      return
    }
    setStatus({ state: 'sending', msg: '' })
    try {
      const res = await fetch(contactEndpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
        body: JSON.stringify({
          name: values.name.trim(),
          email: values.email.trim(),
          _subject: `Portfolio: ${values.subject.trim()}`,
          subject: values.subject.trim(),
          message: values.message.trim(),
          _template: 'table',
          _captcha: 'false',
        }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || 'The message could not be sent.')
      setStatus({ state: 'success', msg: "Thanks! Your message has been sent. I'll get back to you soon." })
      setValues(empty)
    } catch {
      // Keep what the visitor typed, and offer their own email app with the message filled in.
      setStatus({ state: 'error', msg: "Sorry, the message couldn't be sent from this form right now. Please send it from your email app instead, your message is already filled in." })
    }
  }

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 2000) } catch { /* clipboard unavailable */ }
  }

  return (
    <Section id="contact" label="Get in touch" title="Let's work together"
      lead="Have a project, an internship opportunity or just want to say hello? Send me a message and I'll reply by email.">
      <div className="grid gap-6 lg:grid-cols-[1fr_1.5fr]">
        <Reveal>
          <Card hover={false} className="flex h-full flex-col gap-4 sm:p-8">
            <div className="flex items-start gap-4 rounded-xl border border-line bg-white/[0.02] p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent"><Mail size={20} aria-hidden="true" /></span>
              <div className="min-w-0 flex-1">
                <p className="text-sm text-muted">Email</p>
                <a href={`mailto:${profile.email}`} className="break-all text-sm font-medium hover:text-accent sm:text-base">{profile.email}</a>
              </div>
              <button type="button" onClick={copyEmail} aria-label="Copy email address"
                className="grid h-11 w-11 shrink-0 place-items-center rounded-lg text-muted transition-colors hover:bg-white/[0.06] hover:text-ink">
                {copied ? <CheckCircle2 size={18} className="text-emerald-400" aria-hidden="true" /> : <Copy size={18} aria-hidden="true" />}
              </button>
            </div>
            <div className="flex items-start gap-4 rounded-xl border border-line bg-white/[0.02] p-4">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/12 text-accent"><MapPin size={20} aria-hidden="true" /></span>
              <div><p className="text-sm text-muted">Location</p><p className="font-medium">{profile.location}</p></div>
            </div>
            <div className="mt-auto pt-4">
              <p className="mb-3 text-sm text-muted">Find me online</p>
              <SocialLinks />
            </div>
          </Card>
        </Reveal>

        <Reveal delay={0.1}>
          <Card hover={false} className="sm:p-8">
            <form onSubmit={onSubmit} noValidate aria-describedby="form-status" className="grid gap-5 sm:grid-cols-2">
              <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
              {fields.map((f) => (
                <div key={f.name} className={f.full ? 'sm:col-span-2' : ''}>
                  <label htmlFor={`contact-${f.name}`} className="mb-2 block text-sm font-medium">{f.label}</label>
                  <input id={`contact-${f.name}`} name={f.name} type={f.type} autoComplete={f.autoComplete} placeholder={f.placeholder}
                    value={values[f.name]} onChange={onChange} required aria-invalid={!!errors[f.name]}
                    aria-describedby={errors[f.name] ? `contact-${f.name}-err` : undefined} className={inputCls(errors[f.name])} />
                  {errors[f.name] && <p id={`contact-${f.name}-err`} className="mt-1.5 text-sm text-rose-300">{errors[f.name]}</p>}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-medium">Message</label>
                <textarea id="contact-message" name="message" rows={6} placeholder="Tell me about your project or idea…"
                  value={values.message} onChange={onChange} required aria-invalid={!!errors.message}
                  aria-describedby={errors.message ? 'contact-message-err' : undefined} className={`${inputCls(errors.message)} resize-y`} />
                {errors.message && <p id="contact-message-err" className="mt-1.5 text-sm text-rose-300">{errors.message}</p>}
              </div>

              <div className="flex flex-col gap-4 sm:col-span-2">
                <Button type="submit" disabled={status.state === 'sending'} className="w-full sm:w-auto sm:self-start">
                  {status.state === 'sending'
                    ? <><Loader2 size={16} className="animate-spin" aria-hidden="true" /> Sending…</>
                    : <><Send size={16} aria-hidden="true" /> Send Message</>}
                </Button>
                <div id="form-status" role="status" aria-live="polite">
                  {status.state === 'sending' && <p className="text-sm text-muted">Sending can take up to a minute, please keep this page open.</p>}
                  <AnimatePresence>
                    {(status.state === 'success' || status.state === 'error') && (
                      <motion.p initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className={`flex items-start gap-2 rounded-xl border px-4 py-3 text-sm ${status.state === 'success' ? 'border-emerald-400/30 bg-emerald-400/10 text-emerald-200' : 'border-rose-400/30 bg-rose-400/10 text-rose-200'}`}>
                        {status.state === 'success'
                          ? <CheckCircle2 size={18} className="mt-0.5 shrink-0" aria-hidden="true" />
                          : <AlertCircle size={18} className="mt-0.5 shrink-0" aria-hidden="true" />}
                        <span className="break-words">
                          {status.msg}
                          {status.state === 'error' && (
                            <a href={mailtoHref(values)} className="mt-3 flex w-fit items-center gap-2 rounded-lg bg-white/10 px-3 py-2 font-semibold text-white hover:bg-white/20">
                              <Mail size={16} aria-hidden="true" /> Email {profile.email}
                            </a>
                          )}
                        </span>
                      </motion.p>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </form>
          </Card>
        </Reveal>
      </div>
    </Section>
  )
}
