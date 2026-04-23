import { Helmet } from 'react-helmet-async'

const platforms = [
  {
    name: 'Spotify',
    description: 'Listen on Spotify — stream episodes, download for offline, follow the show.',
    href: 'https://spotify.com',
    color: '#1DB954',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
  },
  {
    name: 'Apple Podcasts',
    description: 'Subscribe on Apple Podcasts — perfect for iPhone and Mac users.',
    href: 'https://podcasts.apple.com',
    color: '#B150E2',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.228 1.302 1.936 2.848 2.155 4.73.074.652.074 2.143-.007 2.834-.29 2.495-1.655 4.7-3.761 6.17a8.456 8.456 0 01-1.23.678c-.185.08-.102.07 1.248-1.569.556-.68 1.042-1.316 1.042-1.316.17-.22.34-.44.34-.44a3.67 3.67 0 00-.22-4.7c-.576-.655-1.36-1.068-2.254-1.193-.281-.04-.887-.04-1.168 0-.894.125-1.68.538-2.255 1.193a3.67 3.67 0 00-.22 4.7s.17.22.34.44c0 0 .486.637 1.042 1.316 1.35 1.64 1.433 1.65 1.248 1.569a8.456 8.456 0 01-1.23-.678c-2.106-1.47-3.471-3.675-3.76-6.17-.082-.69-.082-2.182-.008-2.834.219-1.882.927-3.428 2.155-4.73a8.296 8.296 0 016.056-2.587zM12 8.387c1.996 0 3.615 1.618 3.615 3.614S13.996 15.614 12 15.614 8.385 13.997 8.385 12 10.004 8.387 12 8.387zm0 1.459a2.156 2.156 0 100 4.312 2.156 2.156 0 000-4.312z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    description: 'Watch full video episodes and clips on our YouTube channel.',
    href: 'https://youtube.com',
    color: '#FF0000',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
      </svg>
    ),
  },
  {
    name: 'Google Podcasts',
    description: 'Follow SIGNAL on Google Podcasts for Android and web.',
    href: 'https://podcasts.google.com',
    color: '#4285F4',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0a12 12 0 100 24A12 12 0 0012 0zm-1.5 6a1.5 1.5 0 113 0v5.25a1.5 1.5 0 01-3 0V6zm1.5 14.25a1.5 1.5 0 110-3 1.5 1.5 0 010 3zm5.25-7.5h-1.5a3.75 3.75 0 00-7.5 0H6.75a5.25 5.25 0 0010.5 0z"/>
      </svg>
    ),
  },
  {
    name: 'Pocket Casts',
    description: 'Add SIGNAL to your Pocket Casts queue — great for power listeners.',
    href: 'https://pocketcasts.com',
    color: '#F43E37',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.372 0 0 5.372 0 12s5.372 12 12 12 12-5.372 12-12S18.628 0 12 0zm0 4.362a7.638 7.638 0 110 15.276A7.638 7.638 0 0112 4.362zm0 3.272a4.366 4.366 0 100 8.732 4.366 4.366 0 000-8.732zm0 2.91a1.456 1.456 0 110 2.912 1.456 1.456 0 010-2.912z"/>
      </svg>
    ),
  },
  {
    name: 'RSS Feed',
    description: 'Subscribe via RSS in any podcast app that supports custom feeds.',
    href: '#',
    color: '#FFA500',
    icon: (
      <svg width="36" height="36" viewBox="0 0 24 24" fill="currentColor">
        <path d="M6.18 15.64a2.18 2.18 0 012.18 2.18C8.36 19.01 7.38 20 6.18 20C4.98 20 4 19.01 4 17.82a2.18 2.18 0 012.18-2.18M4 4.44A15.56 15.56 0 0119.56 20h-2.83A12.73 12.73 0 004 7.27V4.44m0 5.66a9.9 9.9 0 019.9 9.9h-2.83A7.07 7.07 0 004 12.93V10.1z"/>
      </svg>
    ),
  },
]

const benefits = [
  {
    title: 'Monday Episode Alerts',
    description: 'Get notified the minute each new conversation drops.',
  },
  {
    title: 'Guest Resources',
    description: 'Links, books, and tools shared by guests in every episode.',
  },
  {
    title: 'Behind-the-Scenes Notes',
    description: 'Short host notes on what happened before and after recording.',
  },
]

const faqs = [
  {
    question: 'How often do you publish?',
    answer: 'A full episode goes live every Monday, plus occasional bonus clips during the week.',
  },
  {
    question: 'Is the newsletter free?',
    answer: 'Yes — always free. You can unsubscribe in one click at any time.',
  },
  {
    question: 'Which platform should I choose?',
    answer: 'Choose the one you already use daily. All platforms publish at the same time.',
  },
]

export default function Subscribe() {
  return (
    <>
      <Helmet>
        <title>Subscribe — SIGNAL Podcast</title>
        <meta name="description" content="Follow SIGNAL on Spotify, Apple Podcasts, YouTube, and more. New episodes every Monday." />
      </Helmet>

      <section className="pt-28 pb-10 lg:pt-36 lg:pb-16 relative overflow-hidden">
        <div className="subscribe-aurora" />
        <div className="section-shell relative z-10 grid lg:grid-cols-[1.15fr,0.85fr] gap-10 items-end">
          <div>
            <p className="eyebrow mb-4">Never Miss an Episode</p>
            <h1 className="font-display text-5xl md:text-7xl xl:text-[6.2rem] leading-[0.9] text-light mb-5">
              SUBSCRIBE.
              <br />
              <span className="text-gradient">STAY IN SIGNAL.</span>
            </h1>
            <p className="text-light/65 text-base md:text-lg max-w-2xl leading-relaxed">
              We release sharp, practical conversations every Monday. Pick your listening app,
              join the weekly newsletter, and stay connected to every drop.
            </p>
          </div>

          <div className="surface-card p-6 lg:p-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-acid mb-3">This Week</p>
            <h2 className="font-display text-3xl text-light mb-3">What You Get</h2>
            <div className="space-y-3">
              {benefits.map((benefit, index) => (
                <div key={benefit.title} className="flex gap-4 items-start">
                  <div className="w-7 h-7 rounded-full border border-acid/40 text-acid text-xs font-mono flex items-center justify-center mt-0.5">
                    {index + 1}
                  </div>
                  <div>
                    <p className="text-light text-sm font-semibold">{benefit.title}</p>
                    <p className="text-muted text-sm leading-relaxed">{benefit.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-shell pb-24 grid xl:grid-cols-[1.1fr,0.9fr] gap-10">
        <div className="surface-card p-6 sm:p-8 lg:p-10">
          <div className="mb-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-sky mb-3">Choose Your Platform</p>
            <h2 className="font-display text-4xl text-light mb-3">Listen Anywhere</h2>
            <p className="text-light/60 max-w-xl">
              Same show, same release time — choose the app you love and follow with one click.
            </p>
          </div>

          <div className="space-y-4">
            {platforms.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="platform-row group"
              >
                <div
                  className="platform-row__icon"
                  style={{ backgroundColor: `${p.color}1F`, color: p.color }}
                >
                  {p.icon}
                </div>

                <div className="min-w-0">
                  <h3 className="font-display text-2xl text-light group-hover:text-white transition-colors">
                    {p.name}
                  </h3>
                  <p className="text-sm text-muted leading-relaxed">{p.description}</p>
                </div>

                <div className="platform-row__arrow" style={{ color: p.color }}>
                  ↗
                </div>
              </a>
            ))}
          </div>
        </div>

        <div className="space-y-8">
          <div className="surface-card p-6 sm:p-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-acid mb-3">Newsletter</p>
            <h2 className="font-display text-4xl text-light mb-4">Weekly Signal Brief</h2>
            <p className="text-light/60 mb-6 leading-relaxed">
              Episode drops, guest notes, and one short insight from Jordan every week.
              Clean, useful, no spam.
            </p>

            <form onSubmit={e => e.preventDefault()} className="space-y-3">
              <input
                type="email"
                placeholder="your@email.com"
                className="w-full bg-ink-3/80 border border-border/80 rounded-xl px-4 py-3 text-sm text-light placeholder:text-muted focus:outline-none focus:border-acid"
              />
              <button type="submit" className="btn-primary w-full">
                Subscribe to Newsletter
              </button>
            </form>

            <p className="text-xs text-muted mt-3">One email per week. Unsubscribe anytime.</p>
          </div>

          <div className="surface-card-soft p-6 sm:p-8">
            <p className="text-xs font-mono uppercase tracking-[0.2em] text-muted mb-4">Common Questions</p>
            <div className="space-y-3">
              {faqs.map((faq) => (
                <details key={faq.question} className="rounded-lg border border-border/70 bg-ink-3/40 px-4 py-3 group">
                  <summary className="text-sm font-medium text-light list-none cursor-pointer flex items-center justify-between gap-3">
                    {faq.question}
                    <span className="text-muted group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-sm text-light/65 mt-3 leading-relaxed">{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
