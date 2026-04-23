import { Link } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'

export default function NotFound() {
  return (
    <>
      <Helmet><title>404 — SIGNAL Podcast</title></Helmet>
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <p className="font-display text-[10rem] md:text-[14rem] leading-none text-light/5 select-none">404</p>
          <div className="-mt-16 relative z-10">
            <p className="text-xs font-mono text-acid tracking-widest uppercase mb-4">Signal Lost</p>
            <h1 className="font-display text-5xl md:text-6xl text-light mb-4">Page Not Found</h1>
            <p className="text-light/50 max-w-sm mx-auto mb-8 leading-relaxed">
              This frequency doesn't exist. Try tuning back to a page that does.
            </p>
            <div className="flex flex-wrap gap-4 justify-center">
              <Link to="/" className="px-6 py-3 bg-acid text-ink font-semibold rounded hover:bg-acid-dim transition-colors">
                Back to Home
              </Link>
              <Link to="/episodes" className="px-6 py-3 border border-border text-light rounded hover:border-acid/40 hover:text-acid transition-all">
                Browse Episodes
              </Link>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
