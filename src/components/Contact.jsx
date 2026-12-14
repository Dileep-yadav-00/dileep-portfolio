import { useState } from 'react'
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react'
import { profile } from '../data/portfolio'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'

const initialForm = {
  name: '',
  email: '',
  subject: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [errors, setErrors] = useState({})
  const [status, setStatus] = useState('idle') // 'idle' | 'submitting' | 'success' | 'error'
  const [statusMessage, setStatusMessage] = useState('')

  const apiEndpoint = import.meta.env.VITE_CONTACT_API_URL?.trim() || ''
  const hasGithub = Boolean(profile.github?.trim())

  const validate = () => {
    const nextErrors = {}
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = 'Please enter your name (at least 2 characters).'
    }
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.'
    }
    if (!form.subject.trim() || form.subject.trim().length < 3) {
      nextErrors.subject = 'Please enter a subject (at least 3 characters).'
    }
    if (!form.message.trim() || form.message.trim().length < 10) {
      nextErrors.message = 'Please enter a message (at least 10 characters).'
    }
    return nextErrors
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }))
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const validationErrors = validate()
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      return
    }

    setErrors({})
    setStatus('submitting')
    setStatusMessage('')

    if (apiEndpoint) {
      try {
        const res = await fetch(apiEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: form.name.trim(),
            email: form.email.trim(),
            subject: form.subject.trim(),
            message: form.message.trim(),
          }),
        })

        if (!res.ok) {
          throw new Error('Failed to submit form')
        }

        setStatus('success')
        setStatusMessage('Thank you! Your message has been sent successfully.')
        setForm(initialForm)
      } catch {
        setStatus('error')
        setStatusMessage(
          `Something went wrong sending your message. Please email me directly at ${profile.email}.`
        )
      }
      return
    }

    // Fallback to mailto: when VITE_CONTACT_API_URL is not configured
    const mailtoSubject = encodeURIComponent(form.subject.trim())
    const mailtoBody = encodeURIComponent(
      `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
    )
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`

    setStatus('success')
    setStatusMessage(
      'Opening your email client to send the message. You can also reach me directly using the contact buttons.'
    )
    setForm(initialForm)
  }

  return (
    <section id="contact" className="relative py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's connect"
          subtitle="Open to software development internship opportunities and technical conversations. Feel free to reach out."
        />

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Contact Form */}
          <Reveal className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="glass-card rounded-2xl p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="name"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Name
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className={`mt-2 w-full rounded-xl border bg-[#050816]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 ${
                      errors.name ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="email"
                    className="block text-sm font-medium text-slate-200"
                  >
                    Email
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className={`mt-2 w-full rounded-xl border bg-[#050816]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 ${
                      errors.email ? 'border-rose-500/70' : 'border-white/10'
                    }`}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="subject"
                  className="block text-sm font-medium text-slate-200"
                >
                  Subject
                </label>
                <input
                  id="subject"
                  name="subject"
                  type="text"
                  value={form.subject}
                  onChange={handleChange}
                  placeholder="Internship opportunity / Project inquiry"
                  aria-invalid={Boolean(errors.subject)}
                  className={`mt-2 w-full rounded-xl border bg-[#050816]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 ${
                    errors.subject ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.subject && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
                )}
              </div>

              <div className="mt-5">
                <label
                  htmlFor="message"
                  className="block text-sm font-medium text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Write your message here..."
                  aria-invalid={Boolean(errors.message)}
                  className={`mt-2 w-full resize-none rounded-xl border bg-[#050816]/80 px-4 py-3 text-sm text-white placeholder-slate-500 outline-none transition-colors focus:border-purple-500 ${
                    errors.message ? 'border-rose-500/70' : 'border-white/10'
                  }`}
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-3.5 text-sm text-emerald-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/30 bg-rose-500/10 p-3.5 text-sm text-rose-300"
                >
                  <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  <span>{statusMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-6 py-3.5 text-sm font-semibold text-white shadow-glow transition-all hover:opacity-95 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {status === 'submitting' ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </Reveal>

          {/* Direct Contact & Social Links */}
          <Reveal delay={0.12} className="lg:col-span-5">
            <div className="glass-card flex h-full flex-col justify-between rounded-2xl p-6 sm:p-8">
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Direct Contact
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  Prefer reaching out directly? Use any of the channels below to
                  connect with me.
                </p>

                <div className="mt-6 flex flex-col gap-3.5">
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-slate-200 transition-colors hover:border-purple-500/40 hover:bg-white/10"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-purple-500/15 text-purple-300">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-slate-400">Email</p>
                      <p className="truncate font-semibold text-white">
                        {profile.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={`tel:${profile.phone.replace(/\s+/g, '')}`}
                    className="flex items-center gap-3.5 rounded-xl border border-white/10 bg-white/5 p-4 text-sm font-medium text-slate-200 transition-colors hover:border-blue-500/40 hover:bg-white/10"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/15 text-blue-300">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-xs text-slate-400">Call</p>
                      <p className="font-semibold text-white">{profile.phone}</p>
                    </div>
                  </a>
                </div>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <p className="text-xs font-medium uppercase tracking-wider text-slate-400">
                  Profiles
                </p>
                <div className="mt-3 grid grid-cols-2 gap-3">
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-blue-400/50 hover:bg-blue-500/10"
                  >
                    <Linkedin className="h-4 w-4 text-blue-400" />
                    LinkedIn
                  </a>

                  {hasGithub ? (
                    <a
                      href={profile.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/5 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-purple-400/50 hover:bg-purple-500/10"
                    >
                      <Github className="h-4 w-4 text-purple-400" />
                      GitHub
                    </a>
                  ) : (
                    <button
                      type="button"
                      disabled
                      aria-disabled="true"
                      title="GitHub URL can be configured in src/data/portfolio.js"
                      className="inline-flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-500"
                    >
                      <Github className="h-4 w-4" />
                      GitHub
                    </button>
                  )}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
