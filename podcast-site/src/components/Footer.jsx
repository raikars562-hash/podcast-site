import { Link } from 'react-router-dom'
import { useState } from 'react'
import { contentService } from '../services/contentService'

const footerLinks = [
  { to: '/episodes', label: 'Episodes' },
  { to: '/guests', label: 'Guests' },
  { to: '/about', label: 'About' },
  { to: '/subscribe', label: 'Subscribe' },
  { to: '/contact', label: 'Contact' },
]

const platforms = [
  { name: 'Spotify', href: 'https://spotify.com', color: '#1DB954' },
  { name: 'Apple', href: 'https://podcasts.apple.com', color: '#B150E2' },
  { name: 'YouTube', href: 'https://youtube.com', color: '#FF0000' },
]

export default function Footer() {
  const [email, setEmail] = useState('')
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')

  const onSubscribe = async (e) => {
    e.preventDefault()
    setStatus('loading')
    setMessage('')
    try {
      await contentService.subscribe({ email, source: 'footer' })
      setStatus('success')
      setMessage('Subscribed successfully!')
      setEmail('')
    } catch (err) {
      setStatus('error')
      setMessage(err.message || 'Subscription failed')
    }
  }

  return (
    <footer className="mt-10 border-t border-border/70 bg-ink/40 backdrop-blur-sm">
      <div className="section-shell py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-14">
          {/* Brand */}
          <div>
            <Link to="/" className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-acid rounded-lg flex items-center justify-center shadow-lg shadow-acid/20">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2L2 7v10l10 5 10-5V7L12 2z" fill="#0A0A0F" />
                </svg>
              </div>
              <span className="font-display text-[1.8rem] text-white tracking-[0.12em]">SIGNAL</span>
            </Link>
            <p className="text-muted text-sm leading-relaxed max-w-xs">
              Bold ideas. Sharp minds. Conversations that change how you see the world.
            </p>
            <div className="flex gap-3 mt-6 flex-wrap">
              {platforms.map((p) => (
                <a
                  key={p.name}
                  href={p.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg border border-border/80 text-xs text-muted hover:text-light hover:border-light/30 transition-all bg-surface/35"
                  style={{ '--platform-color': p.color }}
                >
                  {p.name}
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="eyebrow mb-4">Navigate</h4>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-light/70 text-sm hover:text-acid transition-colors inline-flex items-center gap-2"
                  >
                    <span className="w-1 h-1 rounded-full bg-acid/50" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="eyebrow mb-4">Stay in the Loop</h4>
            <p className="text-sm text-muted mb-4 leading-relaxed">
              New episode drops and show notes straight to your inbox.
            </p>
            <form onSubmit={onSubscribe} className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="flex-1 bg-surface/70 border border-border/80 rounded-lg px-3 py-2.5 text-sm text-light placeholder:text-muted focus:outline-none focus:border-acid transition-colors"
                required
              />
              <button
                type="submit"
                disabled={status === 'loading'}
                className="px-4 py-2.5 bg-acid text-ink text-sm font-semibold rounded-lg hover:bg-acid-dim transition-colors"
              >
                {status === 'loading' ? '...' : 'Join'}
              </button>
            </form>
            {message && <p className="text-xs mt-2 text-muted">{message}</p>}
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-border/70 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-xs text-muted">
            © {new Date().getFullYear()} SIGNAL Podcast. All rights reserved.
          </p>
          <p className="text-xs text-muted">
            Made with intention. Hosted with{' '}
            <span className="text-acid">↑</span>
          </p>
        </div>
      </div>
    </footer>
  )
}
