/** Simple line icons for the social links (generic glyphs, not official logos). */
export function SocialIcon({ name, className = 'h-4 w-4' }: { name: string; className?: string }) {
  const common = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.6, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const }
  switch (name.toLowerCase()) {
    case 'instagram':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect x="3.5" y="3.5" width="17" height="17" rx="5" {...common} />
          <circle cx="12" cy="12" r="4" {...common} />
          <circle cx="17.2" cy="6.8" r="0.9" fill="currentColor" />
        </svg>
      )
    case 'facebook':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M14 8h2.5V4.5H14A3.5 3.5 0 0 0 10.5 8v2.5H8V14h2.5v6.5H14V14h2.5l.5-3.5h-3V8.5c0-.3.2-.5.5-.5z" {...common} />
        </svg>
      )
    case 'youtube':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <rect x="2.5" y="5.5" width="19" height="13" rx="4" {...common} />
          <path d="M10.5 9.5v5l4.5-2.5z" fill="currentColor" />
        </svg>
      )
    case 'whatsapp':
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <path d="M4 20l1.2-4A8 8 0 1 1 8.3 19z" {...common} />
          <path d="M9 8.5c0 3 2.5 6.5 6 6.5l1-1.5-2-1-1 1c-1-.5-2-1.5-2.5-2.5l1-1-1-2-1.5 1z" fill="currentColor" />
        </svg>
      )
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} aria-hidden>
          <circle cx="12" cy="12" r="8.5" {...common} />
        </svg>
      )
  }
}
