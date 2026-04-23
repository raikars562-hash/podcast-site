import { Link } from 'react-router-dom'
import PlayButton from './PlayButton'

export default function EpisodeCard({ episode, variant = 'default', onPlay, isPlaying }) {
  if (variant === 'featured') {
    return (
      <div className="group relative rounded-2xl overflow-hidden bg-surface border border-border hover:border-acid/40 transition-all duration-300">
        <div className="absolute inset-0 bg-gradient-to-br from-acid/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
        <div className="flex flex-col lg:flex-row">
          <div className="relative lg:w-80 xl:w-96 flex-shrink-0">
            <img
              src={episode.cover}
              alt={episode.title}
              className="w-full h-56 lg:h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />
            <div className="absolute top-4 left-4">
              <span className="px-2 py-1 bg-acid text-ink text-xs font-bold rounded">
                EP {episode.number}
              </span>
            </div>
          </div>
          <div className="p-6 lg:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="text-xs font-mono text-acid">{episode.date}</span>
                <span className="text-border">·</span>
                <span className="text-xs font-mono text-muted">{episode.duration}</span>
              </div>
              <h3 className="font-display text-2xl lg:text-3xl text-light mb-3 leading-tight">
                {episode.title}
              </h3>
              <p className="text-muted text-sm font-medium mb-2">with {episode.guest}</p>
              <p className="text-light/70 text-sm leading-relaxed line-clamp-3">
                {episode.description}
              </p>
            </div>
            <div className="flex items-center gap-4 mt-6">
              <PlayButton
                onClick={() => onPlay && onPlay(episode)}
                isPlaying={isPlaying}
                size="lg"
              />
              <Link
                to={`/episodes/${episode.id}`}
                className="text-sm text-acid hover:text-acid-dim font-medium tracking-wide transition-colors flex items-center gap-1"
              >
                Full Episode
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="group relative rounded-xl overflow-hidden bg-surface border border-border hover:border-acid/30 transition-all duration-300 hover:-translate-y-0.5">
      <div className="absolute inset-0 bg-gradient-to-br from-acid/3 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="relative">
        <div className="relative overflow-hidden">
          <img
            src={episode.cover}
            alt={episode.title}
            className="w-full h-44 object-cover group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-transparent" />
          <div className="absolute top-3 left-3">
            <span className="px-2 py-0.5 bg-ink/80 backdrop-blur text-acid text-xs font-mono rounded border border-acid/20">
              EP {episode.number}
            </span>
          </div>
          <div className="absolute bottom-3 right-3">
            <PlayButton
              onClick={() => onPlay && onPlay(episode)}
              isPlaying={isPlaying}
              size="sm"
            />
          </div>
        </div>
        <div className="p-4">
          <div className="flex items-center gap-2 mb-2">
            <span className="text-xs text-muted font-mono">{episode.duration}</span>
            <span className="text-border text-xs">·</span>
            <span className="text-xs text-muted">{episode.date}</span>
          </div>
          <h3 className="font-display text-lg text-light leading-tight mb-1 group-hover:text-acid transition-colors">
            {episode.title}
          </h3>
          <p className="text-xs text-muted mb-3">with {episode.guest}</p>
          <p className="text-sm text-light/60 leading-relaxed line-clamp-2">
            {episode.shortDescription}
          </p>
          <div className="flex gap-2 mt-3 flex-wrap">
            {episode.tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-xs px-2 py-0.5 rounded-full bg-ink-3 text-muted border border-border">
                {tag}
              </span>
            ))}
          </div>
          <Link
            to={`/episodes/${episode.id}`}
            className="mt-4 block text-xs text-acid hover:text-acid-dim font-medium transition-colors"
          >
            Show notes & chapters →
          </Link>
        </div>
      </div>
    </div>
  )
}
