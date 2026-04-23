import { useState, useRef, useEffect } from 'react'
import PlayButton from './PlayButton'

function formatTime(seconds) {
  if (!seconds || isNaN(seconds)) return '0:00'
  const m = Math.floor(seconds / 60)
  const s = Math.floor(seconds % 60)
  return `${m}:${s.toString().padStart(2, '0')}`
}

export default function AudioPlayer({ episode }) {
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [playbackRate, setPlaybackRate] = useState(1)
  const [loading, setLoading] = useState(false)
  const audioRef = useRef(null)

  const rates = [0.75, 1, 1.25, 1.5, 1.75, 2]

  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTimeUpdate = () => setCurrentTime(audio.currentTime)
    const onDurationChange = () => setDuration(audio.duration)
    const onEnded = () => setIsPlaying(false)
    const onWaiting = () => setLoading(true)
    const onCanPlay = () => setLoading(false)

    audio.addEventListener('timeupdate', onTimeUpdate)
    audio.addEventListener('durationchange', onDurationChange)
    audio.addEventListener('ended', onEnded)
    audio.addEventListener('waiting', onWaiting)
    audio.addEventListener('canplay', onCanPlay)

    return () => {
      audio.removeEventListener('timeupdate', onTimeUpdate)
      audio.removeEventListener('durationchange', onDurationChange)
      audio.removeEventListener('ended', onEnded)
      audio.removeEventListener('waiting', onWaiting)
      audio.removeEventListener('canplay', onCanPlay)
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume
    }
  }, [volume])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.playbackRate = playbackRate
    }
  }, [playbackRate])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
      setIsPlaying(false)
    } else {
      audio.play().then(() => setIsPlaying(true)).catch(console.error)
    }
  }

  const handleSeek = (e) => {
    const audio = audioRef.current
    if (!audio || !duration) return
    const newTime = (e.target.value / 100) * duration
    audio.currentTime = newTime
    setCurrentTime(newTime)
  }

  const skip = (seconds) => {
    const audio = audioRef.current
    if (!audio) return
    audio.currentTime = Math.max(0, Math.min(duration, audio.currentTime + seconds))
  }

  const cycleRate = () => {
    const idx = rates.indexOf(playbackRate)
    const next = rates[(idx + 1) % rates.length]
    setPlaybackRate(next)
  }

  const progress = duration ? (currentTime / duration) * 100 : 0

  return (
    <div className="rounded-2xl bg-surface border border-border p-6 lg:p-8">
      <audio ref={audioRef} src={episode.audioUrl} preload="metadata" />

      {/* Episode Info */}
      <div className="flex items-center gap-4 mb-6">
        <img
          src={episode.cover}
          alt={episode.title}
          className="w-16 h-16 rounded-xl object-cover flex-shrink-0"
        />
        <div>
          <p className="text-xs font-mono text-acid mb-1">EP {episode.number} · Now Playing</p>
          <h3 className="font-display text-lg text-light leading-tight">{episode.title}</h3>
          <p className="text-xs text-muted mt-0.5">with {episode.guest}</p>
        </div>
        {isPlaying && (
          <div className="ml-auto flex items-end gap-0.5 h-6">
            {[...Array(7)].map((_, i) => (
              <span key={i} className="waveform-bar" style={{ animationDelay: `${i * 0.1}s` }} />
            ))}
          </div>
        )}
      </div>

      {/* Progress Bar */}
      <div className="mb-4">
        <input
          type="range"
          min="0"
          max="100"
          value={progress}
          onChange={handleSeek}
          className="progress-bar w-full"
          style={{
            background: `linear-gradient(to right, #C8FF00 ${progress}%, #2E2E42 ${progress}%)`,
          }}
        />
        <div className="flex justify-between mt-1.5">
          <span className="text-xs font-mono text-muted">{formatTime(currentTime)}</span>
          <span className="text-xs font-mono text-muted">{formatTime(duration)}</span>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Skip Back */}
        <button
          onClick={() => skip(-15)}
          className="flex flex-col items-center text-muted hover:text-light transition-colors group"
          aria-label="Skip back 15s"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
            <path d="M3 3v5h5" />
          </svg>
          <span className="text-[9px] font-mono mt-0.5">15s</span>
        </button>

        {/* Main Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={() => skip(-30)}
            className="text-muted hover:text-light transition-colors"
            aria-label="Previous 30s"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="19 20 9 12 19 4 19 20" />
              <line x1="5" y1="19" x2="5" y2="5" />
            </svg>
          </button>

          <PlayButton onClick={togglePlay} isPlaying={isPlaying} size="xl" />

          <button
            onClick={() => skip(30)}
            className="text-muted hover:text-light transition-colors"
            aria-label="Next 30s"
          >
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polygon points="5 4 15 12 5 20 5 4" />
              <line x1="19" y1="5" x2="19" y2="19" />
            </svg>
          </button>
        </div>

        {/* Skip Forward */}
        <button
          onClick={() => skip(15)}
          className="flex flex-col items-center text-muted hover:text-light transition-colors"
          aria-label="Skip forward 15s"
        >
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8" />
            <path d="M21 3v5h-5" />
          </svg>
          <span className="text-[9px] font-mono mt-0.5">15s</span>
        </button>
      </div>

      {/* Bottom Controls */}
      <div className="flex items-center justify-between mt-6 pt-4 border-t border-border">
        {/* Speed */}
        <button
          onClick={cycleRate}
          className="px-3 py-1.5 rounded bg-ink-3 border border-border text-xs font-mono text-acid hover:border-acid/40 transition-all"
          aria-label="Change playback speed"
        >
          {playbackRate}×
        </button>

        {/* Volume */}
        <div className="flex items-center gap-2">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-muted flex-shrink-0">
            <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5" />
            {volume > 0 && <path d="M15.54 8.46a5 5 0 0 1 0 7.07" />}
            {volume > 0.5 && <path d="M19.07 4.93a10 10 0 0 1 0 14.14" />}
          </svg>
          <input
            type="range"
            min="0"
            max="1"
            step="0.05"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="progress-bar w-20"
            style={{
              background: `linear-gradient(to right, #C8FF00 ${volume * 100}%, #2E2E42 ${volume * 100}%)`,
            }}
          />
        </div>

        {/* Loading indicator */}
        {loading && (
          <span className="text-xs font-mono text-muted animate-pulse">Loading…</span>
        )}
      </div>
    </div>
  )
}
