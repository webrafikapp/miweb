import { useId } from 'react'

interface LogoProps {
  size?: number
  animated?: boolean
  withWordmark?: boolean
  className?: string
}

/** Orbit "G" with a pink dot circling it, plus the GOWEBS wordmark. */
export function LogoMark({ size = 32, animated = true }: { size?: number; animated?: boolean }) {
  const id = useId()
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true" className="shrink-0">
      <defs>
        <linearGradient id={`g${id}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#22d3ee" />
          <stop offset="1" stopColor="#8b5cf6" />
        </linearGradient>
      </defs>
      <path
        d="M50 18 A22 22 0 1 0 54 34 L36 34"
        fill="none"
        stroke={`url(#g${id})`}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      <g className={animated ? 'logo-orbit' : undefined} style={{ transformOrigin: '32px 32px' }}>
        <circle cx="32" cy="4" r="3.2" fill="#f0abfc" />
      </g>
    </svg>
  )
}

export function Logo({ size = 30, animated = true, withWordmark = true, className = '' }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <LogoMark size={size} animated={animated} />
      {withWordmark && <span className="font-display text-[15px] tracking-[0.04em] text-text">GOWEBS</span>}
    </span>
  )
}
