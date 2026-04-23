import { useParams, Link, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { episodes } from '../data/episodes'
import AudioPlayer from '../components/AudioPlayer'
import EpisodeCard from '../components/EpisodeCard'
import { useState } from 'react'

export default function EpisodeDetail() {
  const { id } = useParams()
  const episode = episodes.find(e => e.id === id)
  const [playingId, setPlayingId] = useState(null)

  if (!episode) return <Navigate to="/episodes" replace />

  const related = episodes.filter(e => e.id !== id).slice(0, 3)

  return (
    <>
      <Helmet>
        <title>{episode.title} — SIGNAL Podcast</title>
        <meta name="description" content={episode.shortDescription} />
      </Helmet>

      {/* Hero */}
      <div className="relative pt-20 overflow-hidden">
        <div className="absolute inset-0">
          <img src={episode.cover} alt="" className="w-full h-full object-cover opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/80 to-ink" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12">
          <Link to="/episodes" className="inline-flex items-center gap-2 text-sm text-muted hover:text-acid transition-colors mb-8">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>
            All Episodes
          </Link>

          <div className="flex flex-col lg:flex-row gap-8 items-start">
            <img
              src={episode.cover}
              alt={episode.title}
              className="w-40 h-40 lg:w-52 lg:h-52 rounded-2xl object-cover shadow-2xl border border-border flex-shrink-0"
            />
            <div>
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="px-3 py-1 bg-acid text-ink text-xs font-bold rounded">EP {episode.number}</span>
                {episode.tags.map(tag => (
                  <span key={tag} className="px-2 py-1 bg-surface border border-border text-xs text-muted rounded">
                    {tag}
                  </span>
                ))}
              </div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl text-light leading-none mb-3">
                {episode.title}
              </h1>
              <p className="text-acid font-medium mb-2">with {episode.guest}</p>
              <div className="flex items-center gap-3 text-sm text-muted">
                <span className="font-mono">{episode.date}</span>
                <span>·</span>
                <span className="font-mono">{episode.duration}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">

          {/* Left: Player + Show Notes */}
          <div className="lg:col-span-2 space-y-8">
            {/* Audio Player */}
            <AudioPlayer episode={episode} />

            {/* Description */}
            <div className="rounded-xl bg-surface border border-border p-6 lg:p-8">
              <h2 className="font-display text-2xl text-light mb-4">About This Episode</h2>
              <p className="text-light/70 leading-relaxed">{episode.description}</p>
            </div>

            {/* Show Notes */}
            <div className="rounded-xl bg-surface border border-border p-6 lg:p-8">
              <h2 className="font-display text-2xl text-light mb-6">Show Notes</h2>
              <div className="prose-content text-light/70 leading-relaxed space-y-4">
                {episode.showNotes.split('\n\n').map((block, i) => {
                  if (block.startsWith('**') && block.endsWith('**')) {
                    return (
                      <h3 key={i} className="font-semibold text-light text-base">
                        {block.replace(/\*\*/g, '')}
                      </h3>
                    )
                  }
                  if (block.startsWith('- ') || block.includes('\n- ')) {
                    const items = block.split('\n').filter(l => l.startsWith('- '))
                    return (
                      <ul key={i} className="space-y-1.5 pl-4">
                        {items.map((item, j) => (
                          <li key={j} className="flex items-start gap-2 text-sm">
                            <span className="text-acid mt-1.5 text-xs">▸</span>
                            <span>{item.replace('- ', '').replace(/\*\*/g, '')}</span>
                          </li>
                        ))}
                      </ul>
                    )
                  }
                  return (
                    <p key={i} className="text-sm leading-relaxed">
                      {block.replace(/\*\*/g, '')}
                    </p>
                  )
                })}
              </div>
            </div>
          </div>

          {/* Right: Chapters + Guest */}
          <div className="space-y-6">
            {/* Chapters */}
            <div className="rounded-xl bg-surface border border-border p-6">
              <h2 className="font-display text-xl text-light mb-4">Chapters</h2>
              <div className="space-y-1">
                {episode.chapters.map((ch, i) => (
                  <div
                    key={i}
                    className="flex items-center gap-3 py-2.5 px-3 rounded-lg hover:bg-ink-3 transition-colors cursor-pointer group"
                  >
                    <span className="text-xs font-mono text-acid min-w-[42px]">{ch.time}</span>
                    <span className="text-sm text-light/70 group-hover:text-light transition-colors flex-1">{ch.title}</span>
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                      <path d="M5 3l14 9-14 9V3z" />
                    </svg>
                  </div>
                ))}
              </div>
            </div>

            {/* Guest Quick Card */}
            <div className="rounded-xl bg-surface border border-border p-6">
              <h2 className="font-display text-xl text-light mb-4">This Week's Guest</h2>
              <p className="text-sm font-semibold text-acid mb-1">{episode.guest}</p>
              <p className="text-xs text-light/50 leading-relaxed mb-4">
                Listen to the full episode to hear {episode.guest.split(' ')[0]}'s perspective on {episode.tags.join(', ').toLowerCase()}.
              </p>
              <Link
                to="/guests"
                className="text-xs text-acid hover:text-acid-dim font-medium transition-colors"
              >
                See all guests →
              </Link>
            </div>

            {/* Share */}
            <div className="rounded-xl bg-surface border border-border p-6">
              <h2 className="font-display text-xl text-light mb-4">Share</h2>
              <div className="flex gap-3">
                <a href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`Listening to "${episode.title}" on SIGNAL 🎙️`)}`}
                  target="_blank" rel="noopener noreferrer"
                  className="flex-1 py-2 text-center text-xs font-medium text-muted border border-border rounded hover:text-acid hover:border-acid/40 transition-all">
                  Twitter
                </a>
                <button
                  onClick={() => navigator.clipboard.writeText(window.location.href)}
                  className="flex-1 py-2 text-center text-xs font-medium text-muted border border-border rounded hover:text-acid hover:border-acid/40 transition-all"
                >
                  Copy Link
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Related Episodes */}
        <div className="mt-20">
          <div className="flex items-end justify-between mb-8">
            <div>
              <p className="text-xs font-mono text-acid tracking-widest uppercase mb-2">Keep Going</p>
              <h2 className="font-display text-4xl text-light">More Episodes</h2>
            </div>
            <Link to="/episodes" className="hidden sm:flex items-center gap-2 text-sm text-muted hover:text-acid transition-colors">
              All Episodes →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {related.map(ep => (
              <EpisodeCard
                key={ep.id}
                episode={ep}
                onPlay={(e) => setPlayingId(prev => prev === e.id ? null : e.id)}
                isPlaying={playingId === ep.id}
              />
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
