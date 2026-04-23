import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import PageHeader from '../components/PageHeader'
import { contentService } from '../services/contentService'

const formTypes = [
  { id: 'general', label: 'General Message' },
  { id: 'guest', label: 'Guest Pitch' },
  { id: 'sponsor', label: 'Sponsor Inquiry' },
]

function validate(fields) {
  const errors = {}
  if (!fields.name.trim()) errors.name = 'Name is required'
  if (!fields.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email)) {
    errors.email = 'Enter a valid email address'
  }
  if (!fields.message.trim()) {
    errors.message = 'Message is required'
  } else if (fields.message.trim().length < 20) {
    errors.message = 'Please write at least 20 characters'
  }
  if (fields.type === 'guest' && !fields.topic.trim()) {
    errors.topic = 'Please describe your area of expertise'
  }
  if (fields.type === 'sponsor' && !fields.company.trim()) {
    errors.company = 'Company name is required for sponsorships'
  }
  return errors
}

export default function Contact() {
  const [type, setType] = useState('general')
  const [submitted, setSubmitted] = useState(false)
  const [fields, setFields] = useState({
    name: '',
    email: '',
    company: '',
    topic: '',
    message: '',
    type: 'general',
  })
  const [errors, setErrors] = useState({})
  const [touched, setTouched] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const update = (key, val) => {
    setFields(f => ({ ...f, [key]: val }))
    if (touched[key]) {
      setErrors(e => ({ ...e, ...validate({ ...fields, [key]: val }) }))
    }
  }

  const handleBlur = (key) => {
    setTouched(t => ({ ...t, [key]: true }))
    setErrors(e => ({ ...e, ...validate(fields) }))
  }

  const handleTypeChange = (t) => {
    setType(t)
    setFields(f => ({ ...f, type: t }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const allTouched = { name: true, email: true, message: true, topic: true, company: true }
    setTouched(allTouched)
    const errs = validate(fields)
    setErrors(errs)
    if (Object.keys(errs).length !== 0) return

    setSubmitting(true)
    setSubmitError('')
    contentService
      .submitContact(fields)
      .then(() => setSubmitted(true))
      .catch((err) => setSubmitError(err.message || 'Failed to send message'))
      .finally(() => setSubmitting(false))
  }

  if (submitted) {
    return (
      <>
        <Helmet><title>Contact — SIGNAL Podcast</title></Helmet>
        <div className="min-h-screen flex items-center justify-center px-4">
          <div className="text-center max-w-lg">
            <div className="w-16 h-16 bg-acid/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2.5">
                <path d="M20 6L9 17l-5-5" />
              </svg>
            </div>
            <h2 className="font-display text-5xl text-light mb-4">Message Sent</h2>
            <p className="text-light/60 leading-relaxed mb-8">
              Thanks for reaching out! We read every message and typically reply within 2–3 business days.
            </p>
            <button
              onClick={() => { setSubmitted(false); setFields({ name: '', email: '', company: '', topic: '', message: '', type: 'general' }); setTouched({}); setErrors({}) }}
              className="px-6 py-3 bg-acid text-ink font-semibold rounded hover:bg-acid-dim transition-colors"
            >
              Send Another Message
            </button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Helmet>
        <title>Contact — SIGNAL Podcast</title>
        <meta name="description" content="Get in touch with SIGNAL. Whether you're pitching yourself as a guest, exploring sponsorship, or just saying hello." />
      </Helmet>

      <PageHeader
        label="Get in Touch"
        title="CONTACT"
        accent="US"
        subtitle="Whether you're pitching yourself as a guest, exploring a sponsorship, or just want to say hello — we'd love to hear from you."
      />

      <div className="section-shell pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">

          {/* Sidebar info */}
          <div className="space-y-8">
            <div className="surface-card p-6">
              <div className="w-10 h-10 bg-acid/10 rounded-lg flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2">
                  <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M23 21v-2a4 4 0 00-3-3.87M16 3.13a4 4 0 010 7.75" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-light mb-2">Guest Pitches</h3>
              <p className="text-sm text-light/60 leading-relaxed">
                Have a story or perspective worth sharing? We love hearing from people at the edge of their fields. Tell us what makes you interesting.
              </p>
            </div>

            <div className="surface-card p-6">
              <div className="w-10 h-10 bg-acid/10 rounded-lg flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-light mb-2">Sponsorships</h3>
              <p className="text-sm text-light/60 leading-relaxed">
                We partner with brands that align with our audience's values. Reach 200K+ engaged listeners who are thoughtful, curious, and action-oriented.
              </p>
            </div>

            <div className="surface-card p-6">
              <div className="w-10 h-10 bg-acid/10 rounded-lg flex items-center justify-center mb-4">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#C8FF00" strokeWidth="2">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <polyline points="22,6 12,13 2,6" />
                </svg>
              </div>
              <h3 className="font-display text-xl text-light mb-2">Response Time</h3>
              <p className="text-sm text-light/60 leading-relaxed">
                We read every message. Typical response time is 2–3 business days. For urgent matters, mention it in your message.
              </p>
            </div>
          </div>

          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} noValidate className="surface-card p-5 sm:p-6 lg:p-8 space-y-6">
              {/* Type selector */}
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-muted mb-3">
                  What's this about?
                </label>
                <div className="flex flex-wrap gap-2">
                  {formTypes.map(t => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => handleTypeChange(t.id)}
                      className={`px-4 py-2 rounded text-sm font-medium transition-all ${
                        type === t.id
                          ? 'bg-acid text-ink'
                          : 'bg-surface/70 border border-border/80 text-muted hover:text-light hover:border-light/30'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Name + Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <FormField
                  label="Your Name *"
                  id="name"
                  type="text"
                  placeholder="Jane Smith"
                  value={fields.name}
                  error={touched.name && errors.name}
                  onChange={v => update('name', v)}
                  onBlur={() => handleBlur('name')}
                />
                <FormField
                  label="Email Address *"
                  id="email"
                  type="email"
                  placeholder="jane@example.com"
                  value={fields.email}
                  error={touched.email && errors.email}
                  onChange={v => update('email', v)}
                  onBlur={() => handleBlur('email')}
                />
              </div>

              {/* Conditional fields */}
              {type === 'guest' && (
                <FormField
                  label="Area of Expertise *"
                  id="topic"
                  type="text"
                  placeholder="e.g. Climate technology, behavioral economics, urban design…"
                  value={fields.topic}
                  error={touched.topic && errors.topic}
                  onChange={v => update('topic', v)}
                  onBlur={() => handleBlur('topic')}
                />
              )}

              {type === 'sponsor' && (
                <FormField
                  label="Company Name *"
                  id="company"
                  type="text"
                  placeholder="Your company"
                  value={fields.company}
                  error={touched.company && errors.company}
                  onChange={v => update('company', v)}
                  onBlur={() => handleBlur('company')}
                />
              )}

              {/* Message */}
              <div>
                <label htmlFor="message" className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
                  {type === 'guest' ? 'Your Pitch *' : type === 'sponsor' ? 'Tell Us About Your Campaign *' : 'Message *'}
                </label>
                <textarea
                  id="message"
                  rows={7}
                  placeholder={
                    type === 'guest'
                      ? 'Tell us about yourself, what you\'d want to talk about, and why SIGNAL listeners should care...'
                      : type === 'sponsor'
                      ? 'Describe your product, target audience, and what kind of partnership you\'re envisioning...'
                      : 'What\'s on your mind?'
                  }
                  value={fields.message}
                  onChange={e => update('message', e.target.value)}
                  onBlur={() => handleBlur('message')}
                  className={`w-full bg-surface/70 border rounded-lg px-4 py-3 text-sm text-light placeholder:text-muted focus:outline-none transition-colors resize-none ${
                    touched.message && errors.message
                      ? 'border-coral focus:border-coral'
                      : 'border-border focus:border-acid'
                  }`}
                />
                {touched.message && errors.message && (
                  <p className="mt-1.5 text-xs text-coral">{errors.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto px-8 py-3.5 bg-acid text-ink font-semibold rounded hover:bg-acid-dim transition-colors flex items-center justify-center gap-2"
              >
                {submitting ? 'Sending...' : 'Send Message'}
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                </svg>
              </button>
              {submitError && (
                <p className="text-sm text-coral">{submitError}</p>
              )}
            </form>
          </div>
        </div>
      </div>
    </>
  )
}

function FormField({ label, id, type, placeholder, value, error, onChange, onBlur }) {
  return (
    <div>
      <label htmlFor={id} className="block text-xs font-semibold uppercase tracking-wider text-muted mb-2">
        {label}
      </label>
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={e => onChange(e.target.value)}
        onBlur={onBlur}
        className={`w-full bg-surface/70 border rounded-lg px-4 py-3 text-sm text-light placeholder:text-muted focus:outline-none transition-colors ${
          error ? 'border-coral focus:border-coral' : 'border-border focus:border-acid'
        }`}
      />
      {error && <p className="mt-1.5 text-xs text-coral">{error}</p>}
    </div>
  )
}
