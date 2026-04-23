import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import EpisodeCard from '../components/EpisodeCard'
import { episodes } from '../data/episodes'

const platforms = [
  {
    name: 'Spotify',
    href: 'https://spotify.com',
    color: '#1DB954',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
      </svg>
    ),
  },
  {
    name: 'Apple Podcasts',
    href: 'https://podcasts.apple.com',
    color: '#B150E2',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M5.34 0A5.328 5.328 0 000 5.34v13.32A5.328 5.328 0 005.34 24h13.32A5.328 5.328 0 0024 18.66V5.34A5.328 5.328 0 0018.66 0zm6.525 2.568c2.336 0 4.448.902 6.056 2.587 1.228 1.302 1.936 2.848 2.155 4.73.074.652.074 2.143-.007 2.834-.29 2.495-1.655 4.7-3.761 6.17a8.456 8.456 0 01-1.23.678c-.185.08-.102.07 1.248-1.569.556-.68 1.042-1.316 1.042-1.316.17-.22.34-.44.34-.44a3.67 3.67 0 00-.22-4.7c-.576-.655-1.36-1.068-2.254-1.193-.281-.04-.887-.04-1.168 0-.894.125-1.68.538-2.255 1.193a3.67 3.67 0 00-.22 4.7s.17.22.34.44c0 0 .486.637 1.042 1.316 1.35 1.64 1.433 1.65 1.248 1.569a8.456 8.456 0 01-1.23-.678c-2.106-1.47-3.471-3.675-3.76-6.17-.082-.69-.082-2.182-.008-2.834.219-1.882.927-3.428 2.155-4.73a8.296 8.296 0 016.056-2.587zM12 8.387c1.996 0 3.615 1.618 3.615 3.614S13.996 15.614 12 15.614 8.385 13.997 8.385 12 10.004 8.387 12 8.387zm0 1.459a2.156 2.156 0 100 4.312 2.156 2.156 0 000-4.312z"/>
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    color: '#FF0000',
    icon: (
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor">
        <path d="M23.495 6.205a3.007 3.007 0 00-2.088-2.088c-1.87-.501-9.396-.501-9.396-.501s-7.507-.01-9.396.501A3.007 3.007 0 00.527 6.205a31.247 31.247 0 00-.522 5.805 31.247 31.247 0 00.522 5.783 3.007 3.007 0 002.088 2.088c1.868.502 9.396.502 9.396.502s7.506 0 9.396-.502a3.007 3.007 0 002.088-2.088 31.247 31.247 0 00.5-5.783 31.247 31.247 0 00-.5-5.805zM9.609 15.601V8.408l6.264 3.602z"/>
      </svg>
    ),
  },
]

export default function Home() {
  const [playingId, setPlayingId] = useState(null)
  const latest = episodes[0]
  const recentEpisodes = episodes.slice(1, 4)

  const handlePlay = (ep) => {
    setPlayingId(prev => prev === ep.id ? null : ep.id)
  }

  return (
    <>
      <Helmet>
        <title>SIGNAL — The Podcast for Bold Thinkers</title>
        <meta name="description" content="Sharp conversations with the world's most interesting minds. New episodes every week." />
      </Helmet>

      {/* Hero */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Background */}
        <div className="absolute inset-0 bg-ink">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-acid/8 rounded-full blur-3xl" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-sky/6 rounded-full blur-3xl" />
          <div className="absolute inset-0 opacity-[0.03]"
            style={{
              backgroundImage: 'repeating-linear-gradient(0deg, transparent, transparent 39px, rgba(200,255,0,0.5) 40px), repeating-linear-gradient(90deg, transparent, transparent 39px, rgba(200,255,0,0.5) 40px)'
            }}
          />
        </div>

        <div className="relative z-10 section-shell pt-28 pb-20">
          <div className="max-w-4xl">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-acid/30 bg-acid/5 mb-8 animate-fade-up shadow-lg shadow-acid/10">
              <span className="w-1.5 h-1.5 rounded-full bg-acid animate-pulse-slow" />
              <span className="text-xs font-mono text-acid tracking-widest">NEW EP EVERY MONDAY</span>
            </div>

            <h1 className="font-display text-[clamp(4rem,12vw,9rem)] leading-none text-light mb-6 animate-fade-up" style={{ animationDelay: '0.1s' }}>
              WHERE BIG
              <br />
              <span className="text-gradient">IDEAS</span>
              <br />
              GET LOUD
            </h1>

              <p className="text-light/70 text-lg md:text-xl max-w-xl leading-relaxed mb-10 animate-fade-up" style={{ animationDelay: '0.2s' }}>
              Sharp conversations with scientists, founders, artists, and contrarians reshaping our world. No fluff. No filler. Just signal.
            </p>

            <div className="flex flex-wrap items-center gap-4 animate-fade-up" style={{ animationDelay: '0.3s' }}>
              <Link
                to="/episodes"
                  className="btn-primary group"
              >
                Browse All Episodes
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" className="group-hover:translate-x-0.5 transition-transform">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                to="/subscribe"
                  className="btn-secondary"
              >
                Follow the Podcast
              </Link>
            </div>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 mt-16 pt-8 border-t border-border/60 animate-fade-up" style={{ animationDelay: '0.4s' }}>
              {[
                { value: '47+', label: 'Episodes' },
                { value: '200K+', label: 'Monthly Listeners' },
                { value: '4.9★', label: 'Rating' },
              ].map((s) => (
                <div key={s.label}>
                  <p className="font-display text-3xl text-acid">{s.value}</p>
                  <p className="text-xs text-muted mt-0.5 uppercase tracking-widest">{s.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Scroll hint */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted animate-bounce">
          <span className="text-xs font-mono tracking-widest">SCROLL</span>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 5v14M5 12l7 7 7-7" />
          </svg>
        </div>
      </section>

      {/* Latest Episode */}
      <section className="py-20 bg-ink-2/45 backdrop-blur-[2px]">
        <div className="section-shell">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow mb-2">Latest Drop</p>
              <h2 className="section-title">Featured Episode</h2>
            </div>
            <Link to="/episodes" className="hidden sm:flex items-center gap-2 text-sm text-muted hover:text-acid transition-colors">
              All Episodes
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <EpisodeCard
            episode={latest}
            variant="featured"
            onPlay={handlePlay}
            isPlaying={playingId === latest.id}
          />
        </div>
      </section>

      {/* Recent Episodes */}
      <section className="py-20">
        <div className="section-shell">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="eyebrow mb-2">Keep Listening</p>
              <h2 className="section-title">Recent Episodes</h2>
            </div>
            <Link to="/episodes" className="hidden sm:flex items-center gap-2 text-sm text-muted hover:text-acid transition-colors">
              View All
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {recentEpisodes.map((ep) => (
              <EpisodeCard
                key={ep.id}
                episode={ep}
                onPlay={handlePlay}
                isPlaying={playingId === ep.id}
              />
            ))}
          </div>
          <div className="mt-8 sm:hidden">
            <Link to="/episodes" className="flex items-center justify-center gap-2 py-3 border border-border rounded text-sm text-muted hover:text-acid hover:border-acid/40 transition-all">
              View All Episodes
            </Link>
          </div>
        </div>
      </section>

      {/* Platform Subscribe */}
      <section className="py-20 bg-ink-2/45 backdrop-blur-[2px]">
        <div className="section-shell">
          <div className="text-center mb-12">
            <p className="eyebrow mb-3">Never Miss a Drop</p>
            <h2 className="font-display text-4xl md:text-6xl text-light mb-4">Subscribe & Follow</h2>
            <p className="text-light/60 max-w-md mx-auto">
              Listen wherever you get your podcasts. New episodes every Monday.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {platforms.map((p) => (
              <a
                key={p.name}
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 px-6 py-4 rounded-xl bg-surface/80 border border-border/80 hover:border-white/20 transition-all group min-w-[200px] backdrop-blur-sm"
                style={{ '--platform-color': p.color }}
              >
                <span style={{ color: p.color }}>{p.icon}</span>
                <div>
                  <p className="text-xs text-muted">Listen on</p>
                  <p className="text-sm font-semibold text-light group-hover:text-white transition-colors">{p.name}</p>
                </div>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="ml-auto text-muted group-hover:text-white transition-colors">
                  <path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3" />
                </svg>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-acid/10 to-sky/5" />
        </div>
        <div className="relative z-10 section-shell max-w-3xl text-center">
          <h2 className="font-display text-5xl md:text-7xl text-light mb-6">
            READY TO THINK
            <br />
            <span className="text-gradient">DIFFERENTLY?</span>
          </h2>
          <p className="text-light/60 text-lg mb-10">
            Join hundreds of thousands of curious minds who start their week with SIGNAL.
          </p>
          <Link
            to="/episodes"
            className="btn-primary px-8 py-4 text-lg"
          >
            Start Listening
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
          </Link>
        </div>
      </section>
    </>
  )
}
