export function LeafMark({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden>
      <defs>
        <linearGradient id="leaf-gold" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#f6dc94" />
          <stop offset="0.5" stopColor="#d4a24c" />
          <stop offset="1" stopColor="#a8772a" />
        </linearGradient>
      </defs>
      <path d="M24 38C14 34 8 24 12 12c8 4 13 14 12 26z" fill="url(#leaf-gold)" />
      <path d="M24 38c10-4 16-14 12-26-8 4-13 14-12 26z" fill="url(#leaf-gold)" />
      <path d="M24 34c-4-7-4-16 0-24 4 8 4 17 0 24z" fill="#4c8a3a" />
    </svg>
  )
}

export function Logo({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LeafMark className="h-7 w-8 shrink-0" />
      <span className="flex flex-col leading-none">
        <span className="font-brand text-[0.62rem] font-semibold tracking-[0.3em] text-gold">J.J</span>
        <span className={`font-brand font-semibold tracking-[0.14em] gold-text ${compact ? 'text-base' : 'text-lg'}`}>CRAVORA</span>
      </span>
    </span>
  )
}
