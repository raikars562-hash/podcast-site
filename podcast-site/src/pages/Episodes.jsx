import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import EpisodeCard from '../components/EpisodeCard'
import PageHeader from '../components/PageHeader'
import { episodes } from '../data/episodes'

const allTags = ['All', ...new Set(episodes.flatMap(e => e.tags))]

export default function Episodes() {
  const [playingId, setPlayingId] = useState(null)
  const [activeTag, setActiveTag] = useState('All')
  const [layout, setLayout] = useState('grid')
  const [search, setSearch] = useState('')

  const handlePlay = (ep) => {
    setPlayingId(prev => prev === ep.id ? null : ep.id)
  }

  const filtered = episodes.filter(ep => {
    const matchTag = activeTag === 'All' || ep.tags.includes(activeTag)
    const matchSearch = !search ||
      ep.title.toLowerCase().includes(search.toLowerCase()) ||
      ep.guest.toLowerCase().includes(search.toLowerCase()) ||
      ep.description.toLowerCase().includes(search.toLowerCase())
    return matchTag && matchSearch
  })

  return (
    <>
      <Helmet>
        <title>Episodes — SIGNAL Podcast</title>
        <meta name="description" content="Browse all SIGNAL podcast episodes. Deep conversations with scientists, founders, artists, and contrarians." />
      </Helmet>

      <PageHeader
        label="The Archive"
        title="ALL"
        accent="EPISODES"
        subtitle="Every conversation we've ever had, ready to stream. Filter by topic or search by name."
      />

      <div className="section-shell pb-24">
        {/* Controls */}
        <div className="surface-card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 mb-8">
          {/* Search */}
          <div className="relative flex-1">
            <svg
              width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none"
            >
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search episodes or guests…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-ink-3/70 border border-border/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-light placeholder:text-muted focus:outline-none focus:border-acid transition-colors"
            />
          </div>

          {/* Layout toggle */}
          <div className="flex items-center gap-1 bg-ink-3/70 border border-border/80 rounded-lg p-1">
            <button
              onClick={() => setLayout('grid')}
              className={`p-2 rounded transition-colors ${layout === 'grid' ? 'bg-acid text-ink' : 'text-muted hover:text-light'}`}
              aria-label="Grid layout"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <rect x="3" y="3" width="7" height="7" rx="1" />
                <rect x="14" y="3" width="7" height="7" rx="1" />
                <rect x="3" y="14" width="7" height="7" rx="1" />
                <rect x="14" y="14" width="7" height="7" rx="1" />
              </svg>
            </button>
            <button
              onClick={() => setLayout('list')}
              className={`p-2 rounded transition-colors ${layout === 'list' ? 'bg-acid text-ink' : 'text-muted hover:text-light'}`}
              aria-label="List layout"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Tag Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setActiveTag(tag)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeTag === tag
                  ? 'bg-acid text-ink'
                  : 'bg-surface/65 border border-border/80 text-muted hover:text-light hover:border-light/30'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>

        {/* Results count */}
        <p className="text-xs font-mono text-muted mb-6">
          {filtered.length} episode{filtered.length !== 1 ? 's' : ''} found
        </p>

        {/* Episodes Grid / List */}
        {filtered.length === 0 ? (
            <div className="surface-card text-center py-20">
            <p className="font-display text-4xl text-muted mb-4">No Results</p>
            <p className="text-light/40 text-sm">Try a different search or filter.</p>
            <button
              onClick={() => { setSearch(''); setActiveTag('All') }}
              className="mt-4 text-xs text-acid hover:text-acid-dim transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : layout === 'grid' ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(ep => (
              <EpisodeCard
                key={ep.id}
                episode={ep}
                onPlay={handlePlay}
                isPlaying={playingId === ep.id}
              />
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map(ep => (
              <ListEpisodeRow
                key={ep.id}
                episode={ep}
                onPlay={handlePlay}
                isPlaying={playingId === ep.id}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

function ListEpisodeRow({ episode, onPlay, isPlaying }) {
  return (
    <div className="group flex items-center gap-4 p-4 bg-surface/75 border border-border/80 rounded-xl hover:border-acid/30 transition-all backdrop-blur-sm">
      <img
        src={episode.cover}
        alt={episode.title}
        className="w-14 h-14 rounded-lg object-cover flex-shrink-0"
      />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-0.5">
          <span className="text-xs font-mono text-acid">EP {episode.number}</span>
          <span className="text-border text-xs">·</span>
          <span className="text-xs text-muted">{episode.date}</span>
        </div>
        <h3 className="font-display text-lg text-light truncate group-hover:text-acid transition-colors">
          {episode.title}
        </h3>
        <p className="text-xs text-muted">with {episode.guest} · {episode.duration}</p>
      </div>
      <div className="flex items-center gap-3 ml-4">
        <button
          onClick={() => onPlay(episode)}
          className="w-10 h-10 rounded-full bg-acid hover:bg-acid-dim flex items-center justify-center transition-colors flex-shrink-0"
          aria-label={isPlaying ? 'Pause' : 'Play'}
        >
          {isPlaying ? (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0A0F">
              <rect x="6" y="4" width="4" height="16" rx="1" />
              <rect x="14" y="4" width="4" height="16" rx="1" />
            </svg>
          ) : (
            <svg width="14" height="14" viewBox="0 0 24 24" fill="#0A0A0F" style={{ marginLeft: '2px' }}>
              <path d="M5 3l14 9-14 9V3z" />
            </svg>
          )}
        </button>
      </div>
    </div>
  )
}
