import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'

const values = [
  {
    icon: '⚡',
    title: 'No Fluff',
    description: 'Every episode earns its runtime. We cut the small talk and get straight to the ideas that matter.',
  },
  {
    icon: '🔭',
    title: 'Long-View Thinking',
    description: 'We\'re not chasing news cycles. We explore ideas with a 10-year horizon, not a 10-minute one.',
  },
  {
    icon: '🤝',
    title: 'Genuine Dialogue',
    description: 'Real conversations where the host pushes back, gets curious, and lets ideas breathe.',
  },
  {
    icon: '🌍',
    title: 'Diverse Perspectives',
    description: 'From Lagos to London, from labs to living rooms — we believe the most interesting thinking happens at the edges.',
  },
]

export default function About() {
  return (
    <>
      <Helmet>
        <title>About — SIGNAL Podcast</title>
        <meta name="description" content="Meet the team behind SIGNAL and learn what drives our mission to amplify bold thinking." />
      </Helmet>

      {/* Hero */}
      <div className="relative pt-28 pb-20 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-acid/5 rounded-full blur-3xl" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-mono text-acid tracking-widest uppercase mb-4">The Story</p>
          <h1 className="font-display text-6xl md:text-8xl lg:text-[9rem] text-light leading-none mb-8">
            ABOUT
            <br />
            <span className="text-gradient">SIGNAL</span>
          </h1>
          <p className="text-light/60 text-lg md:text-xl max-w-2xl leading-relaxed">
            SIGNAL was built on a simple belief: the most valuable conversations in the world happen between people who genuinely think differently — and the world deserves to listen in.
          </p>
        </div>
      </div>

      {/* Mission Statement */}
      <section className="py-20 bg-ink-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-4xl">
            <p className="text-xs font-mono text-acid tracking-widest uppercase mb-6">Our Mission</p>
            <blockquote className="font-display text-3xl md:text-4xl lg:text-5xl text-light leading-tight">
              "To amplify the ideas and people who are genuinely reshaping what's possible — one honest conversation at a time."
            </blockquote>
          </div>
        </div>
      </section>

      {/* Host Section */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono text-acid tracking-widest uppercase mb-10">Your Host</p>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
            <div className="relative">
              <div className="relative inline-block">
                <img
                  src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600&q=80"
                  alt="Jordan Blake, Host of SIGNAL"
                  className="w-full max-w-sm rounded-2xl object-cover aspect-[4/5]"
                />
                <div className="absolute -bottom-4 -right-4 w-full max-w-sm h-full rounded-2xl border-2 border-acid/30 pointer-events-none" />
              </div>
            </div>

            <div className="space-y-6">
              <div>
                <h2 className="font-display text-5xl text-light mb-1">Jordan Blake</h2>
                <p className="text-acid font-mono text-sm">Host & Executive Producer</p>
              </div>

              <p className="text-light/70 leading-relaxed text-base">
                Jordan Blake is a journalist, writer, and insatiably curious person who spent a decade covering technology and culture for major publications before founding SIGNAL in 2021. The show was born out of a frustration with shallow takes and a hunger for the kind of thinking that actually changes how you see the world.
              </p>

              <p className="text-light/70 leading-relaxed text-base">
                Jordan's approach is conversational but rigorous — part therapy, part interrogation, and always deeply human. The goal is never to impress, but to understand. In five seasons, Jordan has spoken with Nobel laureates, dropout founders, underground artists, and military strategists — finding the thread that connects them all.
              </p>

              <p className="text-light/70 leading-relaxed text-base">
                When not recording, Jordan is probably reading three books simultaneously, cooking something that may or may not work, and taking long walks with a lot of bad ideas that occasionally become good ones.
              </p>

              <div className="flex gap-4 pt-2">
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 border border-border rounded text-sm text-muted hover:text-acid hover:border-acid/40 transition-all">
                  Twitter
                </a>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                  className="px-4 py-2 border border-border rounded text-sm text-muted hover:text-acid hover:border-acid/40 transition-all">
                  LinkedIn
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-ink-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <p className="text-xs font-mono text-acid tracking-widest uppercase mb-4">What We Stand For</p>
          <h2 className="font-display text-4xl md:text-5xl text-light mb-12">Our Values</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {values.map((v) => (
              <div key={v.title} className="p-6 bg-surface border border-border rounded-xl hover:border-acid/30 transition-all group">
                <span className="text-3xl mb-4 block">{v.icon}</span>
                <h3 className="font-display text-2xl text-light mb-2 group-hover:text-acid transition-colors">{v.title}</h3>
                <p className="text-sm text-light/60 leading-relaxed">{v.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Numbers */}
      <section className="py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { value: '47', label: 'Episodes Published' },
              { value: '200K+', label: 'Monthly Listeners' },
              { value: '40+', label: 'Guests Featured' },
              { value: '4.9/5', label: 'Average Rating' },
            ].map((s) => (
              <div key={s.label} className="p-6 bg-surface border border-border rounded-xl text-center">
                <p className="font-display text-4xl md:text-5xl text-acid mb-2">{s.value}</p>
                <p className="text-xs text-muted uppercase tracking-widest">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-ink-2 px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="font-display text-4xl md:text-5xl text-light mb-6">Want to Join the Conversation?</h2>
          <p className="text-light/60 mb-8">Whether you're a potential guest, sponsor, or just want to say hello — the inbox is always open.</p>
          <div className="flex flex-wrap gap-4 justify-center">
            <Link to="/contact" className="px-6 py-3 bg-acid text-ink font-semibold rounded hover:bg-acid-dim transition-colors">
              Get in Touch
            </Link>
            <Link to="/episodes" className="px-6 py-3 border border-border text-light font-medium rounded hover:border-acid/40 hover:text-acid transition-all">
              Browse Episodes
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
