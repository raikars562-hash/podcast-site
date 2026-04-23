export default function PageHeader({ label, title, subtitle, accent }) {
  return (
    <div className="pt-28 pb-14 lg:pt-36 lg:pb-16 px-4 relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 -left-28 w-[420px] h-[420px] rounded-full bg-sky/10 blur-3xl" />
        <div className="absolute -top-16 right-0 w-[360px] h-[360px] rounded-full bg-acid/10 blur-3xl" />
      </div>
      <div className="section-shell relative z-10">
        {label && (
          <p className="eyebrow mb-4">{label}</p>
        )}
        <h1 className="font-display text-5xl md:text-7xl lg:text-[5.5rem] text-light leading-[0.95] mb-4">
          {accent ? (
            <>
              {title}{' '}
              <span className="text-gradient">{accent}</span>
            </>
          ) : (
            title
          )}
        </h1>
        {subtitle && (
          <p className="text-light/65 text-base md:text-lg max-w-2xl leading-relaxed">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}
