import { Link } from 'react-router-dom'
import { episodes } from '../data/episodes'

export default function GuestCard({ guest }) {
  const guestEpisodes = episodes.filter(ep => guest.episodeIds.includes(ep.id))

  return (
    <div className="group relative rounded-xl bg-surface border border-border hover:border-acid/30 transition-all duration-300 overflow-hidden hover:-translate-y-0.5">
      <div className="absolute inset-0 bg-gradient-to-br from-acid/3 to-sky/2 opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative p-6">
        <div className="flex items-start gap-4 mb-4">
          <div className="relative flex-shrink-0">
            <img
              src={guest.image}
              alt={guest.name}
              className="w-16 h-16 rounded-full object-cover border-2 border-border group-hover:border-acid/40 transition-colors"
            />
            <div className="absolute inset-0 rounded-full ring-2 ring-acid/0 group-hover:ring-acid/20 transition-all" />
          </div>
          <div>
            <h3 className="font-display text-xl text-light group-hover:text-acid transition-colors leading-tight">
              {guest.name}
            </h3>
            <p className="text-xs text-acid font-mono mt-0.5">{guest.title}</p>
            <p className="text-xs text-muted mt-0.5">{guest.organization}</p>
          </div>
        </div>

        <p className="text-sm text-light/60 leading-relaxed line-clamp-3 mb-4">
          {guest.shortBio}
        </p>

        <div className="flex flex-wrap gap-1.5 mb-4">
          {guest.topics.map((topic) => (
            <span
              key={topic}
              className="text-xs px-2 py-0.5 rounded-full bg-ink-3 text-muted border border-border"
            >
              {topic}
            </span>
          ))}
        </div>

        {guestEpisodes.length > 0 && (
          <div className="pt-4 border-t border-border">
            <p className="text-xs text-muted uppercase tracking-wider font-semibold mb-2">Episodes</p>
            {guestEpisodes.map((ep) => (
              <Link
                key={ep.id}
                to={`/episodes/${ep.id}`}
                className="flex items-center gap-2 py-1.5 group/link"
              >
                <span className="text-xs font-mono text-acid">EP {ep.number}</span>
                <span className="text-xs text-light/60 group-hover/link:text-light transition-colors line-clamp-1">
                  {ep.title}
                </span>
              </Link>
            ))}
          </div>
        )}

        <div className="flex gap-3 mt-4 pt-4 border-t border-border">
          {guest.twitter && (
            <a href={guest.twitter} target="_blank" rel="noopener noreferrer"
              className="text-xs text-muted hover:text-acid transition-colors font-medium">
              Twitter ↗
            </a>
          )}
          {guest.linkedin && (
            <a href={guest.linkedin} target="_blank" rel="noopener noreferrer"
              className="text-xs text-muted hover:text-acid transition-colors font-medium">
              LinkedIn ↗
            </a>
          )}
          {guest.website && (
            <a href={guest.website} target="_blank" rel="noopener noreferrer"
              className="text-xs text-muted hover:text-acid transition-colors font-medium">
              Website ↗
            </a>
          )}
        </div>
      </div>
    </div>
  )
}
