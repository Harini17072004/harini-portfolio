import { useState } from 'react'
import type { FormEvent, ChangeEvent } from 'react'
import { Mail, MapPin, Send, LoaderCircle, CheckCircle2, AlertCircle } from 'lucide-react'
import { GitHubIcon, GitLabIcon, LinkedInIcon } from '../ui/BrandIcons'
import { Container } from '../layout/Container'
import { SectionHeading } from '../ui/SectionHeading'
import { Reveal } from '../ui/Reveal'
import { profile } from '../../data/profile'

const socials = [
  { label: 'GitHub', href: 'https://github.com/Harini17072004', icon: GitHubIcon },
  { label: 'GitLab', href: 'https://code.swecha.org/Dasari_Harini', icon: GitLabIcon },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/in/harini-dasari2004', icon: LinkedInIcon },
]

type FormData = { name: string; email: string; subject: string; message: string }
type FormErrors = Partial<Record<keyof FormData, string>>

const initial: FormData = { name: '', email: '', subject: '', message: '' }
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required.'
  if (!data.email.trim()) errors.email = 'Email is required.'
  else if (!emailPattern.test(data.email.trim())) errors.email = 'Please enter a valid email address.'
  if (!data.subject.trim()) errors.subject = 'Subject is required.'
  if (!data.message.trim()) errors.message = 'Message is required.'
  else if (data.message.trim().length < 10) errors.message = 'Please add a bit more detail (at least 10 characters).'
  return errors
}

export function ContactSection() {
  const [data, setData] = useState<FormData>(initial)
  const [errors, setErrors] = useState<FormErrors>({})
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle')
  const [statusMessage, setStatusMessage] = useState('')

  const onChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setData((prev) => ({ ...prev, [name]: value }))
    setErrors((prev) => {
      if (!prev[name as keyof FormData]) return prev
      const next = { ...prev }
      delete next[name as keyof FormData]
      return next
    })
  }

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatus('idle')
    setStatusMessage('')

    const nextErrors = validate(data)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length > 0) {
      setStatus('error')
      setStatusMessage('Please fix the highlighted fields before continuing.')
      return
    }

    // Mailto fallback (no backend/email service configured). This opens the user's email app.
    setStatus('submitting')
    try {
      const subject = encodeURIComponent(data.subject.trim())
      const body = encodeURIComponent(
        `Name: ${data.name.trim()}\nEmail: ${data.email.trim()}\n\n${data.message.trim()}\n\n---\nSent via portfolio contact form (mailto draft)`
      )
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`
      setStatus('success')
      setStatusMessage('Your email app should open with a pre-filled draft. This website does not send messages automatically (no backend configured).')
      setData(initial)
    } catch {
      setStatus('error')
      setStatusMessage('Could not open your email app. Please email me directly using the address shown.')
    }
  }

  const inputClass = (hasError?: string) =>
    `mt-2 w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink-900 placeholder:text-slate-400 outline-none transition-all duration-200 focus:ring-4 ${
      hasError
        ? 'border-red-300 focus:border-red-400 focus:ring-red-100'
        : 'border-slate-300 focus:border-brand-400 focus:ring-brand-100'
    }`

  return (
    <section id="contact" className="bg-surface-alt py-20 md:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <Reveal variant="fadeSlideUp">
            <div>
              <SectionHeading
                eyebrow="Contact"
                title="Let's connect"
                description="I'm open to entry-level opportunities in Python, full-stack, software, and AI/ML development. Feel free to reach out."
              />
              <div className="mt-8 space-y-4">
                <a href={`mailto:${profile.email}`} className="group flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-brand-300 hover:shadow-md hover:-translate-y-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 group-hover:scale-105 transition-transform duration-300"><Mail size={18} aria-hidden="true" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Professional Email</p>
                    <p className="text-sm font-medium text-ink-900 group-hover:text-brand-700 break-all">{profile.email}</p>
                  </div>
                </a>
                <div className="flex items-center gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-violet-50 text-accent-600 ring-1 ring-violet-100"><MapPin size={18} aria-hidden="true" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Location</p>
                    <p className="text-sm font-medium text-ink-900">{profile.location}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8">
                <p className="text-sm font-medium text-ink-700">Profiles</p>
                <div className="mt-3 flex flex-wrap gap-3">
                  {socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-ink-700 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-300 hover:text-brand-700 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                    >
                      <Icon size={16} aria-hidden="true" /> {label}
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-xs leading-5 text-ink-500">No phone number is published on this site.</p>
              </div>
            </div>
          </Reveal>

          <Reveal variant="fadeSlideUp" delay={0.1}>
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <h3 className="text-xl font-semibold text-ink-900">Send a message</h3>
              <p className="mt-2 text-sm leading-6 text-ink-500">
                No backend/email service is configured. Submitting this form will open your email app with a pre-filled draft to <span className="font-medium text-ink-700">{profile.email}</span>.
              </p>

              <form className="mt-6 space-y-5" onSubmit={onSubmit} noValidate>
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-ink-700">Name <span className="text-red-500">*</span></label>
                  <input id="name" name="name" value={data.name} onChange={onChange} required autoComplete="name" aria-invalid={!!errors.name} aria-describedby={errors.name ? 'name-error' : undefined} className={inputClass(errors.name)} placeholder="Your name" />
                  {errors.name ? <p id="name-error" className="mt-2 text-xs text-red-600">{errors.name}</p> : null}
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-ink-700">Email <span className="text-red-500">*</span></label>
                  <input id="email" name="email" type="email" value={data.email} onChange={onChange} required autoComplete="email" aria-invalid={!!errors.email} aria-describedby={errors.email ? 'email-error' : undefined} className={inputClass(errors.email)} placeholder="you@example.com" />
                  {errors.email ? <p id="email-error" className="mt-2 text-xs text-red-600">{errors.email}</p> : null}
                </div>

                <div>
                  <label htmlFor="subject" className="block text-sm font-medium text-ink-700">Subject <span className="text-red-500">*</span></label>
                  <input id="subject" name="subject" value={data.subject} onChange={onChange} required aria-invalid={!!errors.subject} aria-describedby={errors.subject ? 'subject-error' : undefined} className={inputClass(errors.subject)} placeholder="Opportunity / collaboration / question" />
                  {errors.subject ? <p id="subject-error" className="mt-2 text-xs text-red-600">{errors.subject}</p> : null}
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-ink-700">Message <span className="text-red-500">*</span></label>
                  <textarea id="message" name="message" value={data.message} onChange={onChange} required rows={5} aria-invalid={!!errors.message} aria-describedby={errors.message ? 'message-error' : undefined} className={`${inputClass(errors.message)} resize-y`} placeholder="Hi Harini, I'd like to connect about..." />
                  {errors.message ? <p id="message-error" className="mt-2 text-xs text-red-600">{errors.message}</p> : null}
                </div>

                <div className="flex flex-wrap items-center gap-4">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-lg disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
                  >
                    {status === 'submitting' ? <LoaderCircle size={16} className="animate-spin" aria-hidden="true" /> : <Send size={16} aria-hidden="true" />}
                    {status === 'submitting' ? 'Opening email app...' : 'Open Email Draft'}
                  </button>
                  <p className="text-xs text-ink-500">No API keys. No automatic sending.</p>
                </div>

                <div aria-live="polite" className="min-h-6">
                  {status === 'success' && (
                    <div className="flex items-start gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-800">
                      <CheckCircle2 size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <p>{statusMessage}</p>
                    </div>
                  )}
                  {status === 'error' && (
                    <div className="flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                      <AlertCircle size={16} className="mt-0.5 shrink-0" aria-hidden="true" />
                      <p>{statusMessage}</p>
                    </div>
                  )}
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  )
}