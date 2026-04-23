import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import GuestCard from '../components/GuestCard'
import PageHeader from '../components/PageHeader'
import { guests } from '../data/guests'

const allTopics = ['All', ...new Set(guests.flatMap(g => g.topics))]

export default function Guests() {
  const [activeFilter, setActiveFilter] = useState('All')
  const [search, setSearch] = useState('')

  const filtered = guests.filter(g => {
    const matchTopic = activeFilter === 'All' || g.topics.includes(activeFilter)
    const matchSearch = !search ||
      g.name.toLowerCase().includes(search.toLowerCase()) ||
      g.title.toLowerCase().includes(search.toLowerCase()) ||
      g.organization.toLowerCase().includes(search.toLowerCase())
    return matchTopic && matchSearch
  })

  return (
    <>
      <Helmet>
        <title>Guests — SIGNAL Podcast</title>
        <meta name="description" content="Meet the scientists, founders, artists, and thinkers who have joined us on SIGNAL." />
      </Helmet>

      <PageHeader
        label="The Minds Behind the Signal"
        title="OUR"
        accent="GUESTS"
        subtitle="Scientists, founders, artists, designers, and contrarians — the people worth listening to."
      />

      <div className="section-shell pb-24">
        {/* Controls */}
        <div className="surface-card p-4 sm:p-5 flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"
              className="absolute left-3 top-1/2 -translate-y-1/2 text-muted pointer-events-none">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search guests…"
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="w-full bg-ink-3/70 border border-border/80 rounded-lg pl-10 pr-4 py-2.5 text-sm text-light placeholder:text-muted focus:outline-none focus:border-acid transition-colors"
            />
          </div>
        </div>

        {/* Topic Filters */}
        <div className="flex flex-wrap gap-2 mb-10">
          {allTopics.map(topic => (
            <button
              key={topic}
              onClick={() => setActiveFilter(topic)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                activeFilter === topic
                  ? 'bg-acid text-ink'
                  : 'bg-surface/65 border border-border/80 text-muted hover:text-light hover:border-light/30'
              }`}
            >
              {topic}
            </button>
          ))}
        </div>

        <p className="text-xs font-mono text-muted mb-6">
          {filtered.length} guest{filtered.length !== 1 ? 's' : ''} found
        </p>

        {filtered.length === 0 ? (
          <div className="surface-card text-center py-20">
            <p className="font-display text-4xl text-muted mb-4">No Results</p>
            <button
              onClick={() => { setSearch(''); setActiveFilter('All') }}
              className="text-xs text-acid hover:text-acid-dim transition-colors"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map(guest => (
              <GuestCard key={guest.id} guest={guest} />
            ))}
          </div>
        )}

        {/* Guest CTA */}
        <div className="mt-20 rounded-2xl bg-surface/80 border border-border/80 p-8 lg:p-12 text-center relative overflow-hidden backdrop-blur-sm">
          <div className="absolute inset-0 bg-gradient-to-br from-acid/5 to-sky/3 pointer-events-none" />
          <div className="relative z-10">
            <p className="text-xs font-mono text-acid tracking-widest uppercase mb-3">Want to be on the show?</p>
            <h2 className="font-display text-4xl lg:text-5xl text-light mb-4">
              Pitch Yourself as a Guest
            </h2>
            <p className="text-light/60 max-w-lg mx-auto mb-8 leading-relaxed">
              We're always looking for people with bold ideas and a genuine point of view. If that's you, we'd love to hear your story.
            </p>
            <a
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 bg-acid text-ink font-semibold rounded hover:bg-acid-dim transition-colors"
            >
              Send a Guest Pitch
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M5 12h14M12 5l7 7-7 7" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  )
}
