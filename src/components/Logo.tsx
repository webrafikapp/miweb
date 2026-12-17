/** Orbit "G" in ink with a Majorelle-blue dot circling it. */
export function LogoMark({ size = 32, animated = true }: { size?: number; animated?: boolean }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <path
        d="M50 18 A22 22 0 1 0 54 34 L36 34"
        fill="none"
        stroke="#0b0b0c"
        strokeWidth="6"
        strokeLinecap="round"
      />
      <g className={animated ? 'logo-orbit' : undefined} style={{ transformOrigin: '32px 32px' }}>
        <circle cx="32" cy="4" r="3.6" fill="#2340e8" />
      </g>
    </svg>
  )
}

export function Logo({
  size = 28,
  animated = true,
  withWordmark = true,
  className = '',
}: {
  size?: number
  animated?: boolean
  withWordmark?: boolean
  className?: string
}) {
  return (
    <span className={`inline-flex items-center gap-2 ${className}`}>
      <LogoMark size={size} animated={animated} />
      {withWordmark && <span className="font-display text-[21px] font-extrabold text-ink">GoWebs</span>}
    </span>
  )
}
