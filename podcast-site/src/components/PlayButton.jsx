export default function PlayButton({ onClick, isPlaying, size = 'md' }) {
  const sizes = {
    sm: { btn: 'w-9 h-9', icon: 12 },
    md: { btn: 'w-12 h-12', icon: 16 },
    lg: { btn: 'w-14 h-14', icon: 20 },
    xl: { btn: 'w-16 h-16', icon: 22 },
  }
  const { btn, icon } = sizes[size]

  return (
    <button
      onClick={onClick}
      className={`${btn} rounded-full bg-acid hover:bg-acid-dim active:scale-95 transition-all duration-150 flex items-center justify-center flex-shrink-0 group shadow-lg`}
      aria-label={isPlaying ? 'Pause' : 'Play'}
    >
      {isPlaying ? (
        <svg width={icon} height={icon} viewBox="0 0 24 24" fill="#0A0A0F">
          <rect x="6" y="4" width="4" height="16" rx="1" />
          <rect x="14" y="4" width="4" height="16" rx="1" />
        </svg>
      ) : (
        <svg
          width={icon}
          height={icon}
          viewBox="0 0 24 24"
          fill="#0A0A0F"
          style={{ marginLeft: '2px' }}
        >
          <path d="M5 3l14 9-14 9V3z" />
        </svg>
      )}
    </button>
  )
}
