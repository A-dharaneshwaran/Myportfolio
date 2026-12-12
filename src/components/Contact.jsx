import { useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { PROFILE } from '../data/profile'

const CURRENT_YEAR = new Date().getFullYear()

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [resumeNotice, setResumeNotice] = useState(false)

  const handleChange = (event) => {
    const { name, value } = event.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (event) => {
    event.preventDefault()

    if (
      !formData.name.trim() ||
      !formData.email.trim() ||
      !formData.message.trim()
    ) {
      setError('Please fill in your name, email, and message.')
      return
    }

    setSubmitted(true)
    setFormData({ name: '', email: '', message: '' })
  }

  const handleResumeClick = (event) => {
    if (!PROFILE.links.resume) {
      event.preventDefault()
      setResumeNotice((prev) => !prev)
    }
  }

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-display text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)]">
          04 / Contact
        </p>
        <h2
          id="contact-heading"
          className="font-display mt-2 max-w-3xl text-3xl font-bold uppercase tracking-tight text-[var(--text-primary)] sm:text-5xl"
        >
          Have an idea?{' '}
          <span className="text-[var(--accent)]">
            Let&apos;s build something together.
          </span>
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Contact Information */}
          <div className="space-y-6 text-sm lg:col-span-5">
            <div className="border-b border-[var(--border-subtle)] pb-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Email (Placeholder)
              </p>
              <p className="mt-1.5 text-base text-[var(--text-primary)]">
                {PROFILE.links.emailPlaceholder}
              </p>
            </div>

            <div className="border-b border-[var(--border-subtle)] pb-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                LinkedIn
              </p>
              <a
                href={PROFILE.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-base text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                <span>linkedin.com/in/dharaneshwarana</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="border-b border-[var(--border-subtle)] pb-4">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                GitHub
              </p>
              <a
                href={PROFILE.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-1.5 inline-flex items-center gap-1 text-base text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                <span>github.com/A-dharaneshwaran</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="pb-2">
              <p className="text-xs uppercase tracking-[0.18em] text-[var(--text-secondary)]">
                Resume
              </p>
              <a
                href={PROFILE.links.resume || '#resume'}
                target={PROFILE.links.resume ? '_blank' : undefined}
                rel={PROFILE.links.resume ? 'noopener noreferrer' : undefined}
                onClick={handleResumeClick}
                className="mt-1.5 inline-flex items-center gap-1 text-base text-[var(--text-primary)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
              >
                <span>Download Resume (Placeholder)</span>
              </a>
              {resumeNotice && !PROFILE.links.resume && (
                <p role="status" className="mt-2 text-xs text-[var(--text-secondary)]">
                  Resume PDF placeholder — link will be added later.
                </p>
              )}
            </div>
          </div>

          {/* Simple Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="space-y-5 border border-[var(--border-subtle)] bg-[var(--bg-primary)] p-6 sm:p-8"
            >
              <div>
                <label
                  htmlFor="contact-name"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)]"
                >
                  Name
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Your name"
                  required
                  className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-email"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)]"
                >
                  Email
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="you@example.com"
                  required
                  className="mt-2 w-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-medium uppercase tracking-[0.16em] text-[var(--text-primary)]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Write your message..."
                  required
                  className="mt-2 w-full resize-y border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-secondary)] focus:border-[var(--accent)] focus:outline-none"
                />
              </div>

              {error && (
                <p role="alert" className="text-xs text-[var(--accent)]">
                  {error}
                </p>
              )}

              {submitted && (
                <p role="status" className="text-xs text-[var(--status-green)]">
                  Contact form UI preview submitted. Email integration will be
                  added later.
                </p>
              )}

              <button
                type="submit"
                className="font-display border border-[var(--text-primary)] bg-[var(--text-primary)] px-6 py-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)]"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>

        <footer className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-[var(--border-subtle)] pt-8 text-xs text-[var(--text-secondary)] sm:flex-row sm:items-center">
          <p>
            © {CURRENT_YEAR} {PROFILE.name}
          </p>
          <a
            href="#home"
            className="uppercase tracking-[0.18em] text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            Back to top
          </a>
        </footer>
      </div>
    </section>
  )
}
