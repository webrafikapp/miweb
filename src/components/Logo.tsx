/** Orbit "G" in the current text colour with a dot circling it (Majorelle blue, or orange on dark). */
export function LogoMark({ size = 32, animated = true, dot = '#ff5b1f' }: { size?: number; animated?: boolean; dot?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <path
        d="M50 18 A22 22 0 1 0 54 34 L36 34"
        fill="none"
        stroke="currentColor"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <g className={animated ? 'logo-orbit' : undefined} style={{ transformOrigin: '32px 32px' }}>
        <circle cx="32" cy="4" r="3.6" fill={dot} />
      </g>
    </svg>
  )
}

export function Logo({
  size = 28,
  animated = true,
  withWordmark = true,
  className = '',
  onDark = false,
}: {
  size?: number
  animated?: boolean
  withWordmark?: boolean
  className?: string
  onDark?: boolean
}) {
  return (
    <span className={`inline-flex items-center gap-2 transition-colors ${onDark ? 'text-white' : 'text-ink'} ${className}`}>
      <LogoMark size={size} animated={animated} dot="#ff5b1f" />
      {withWordmark && <span className="font-display text-[21px] font-extrabold">GoWebs</span>}
    </span>
  )
}
