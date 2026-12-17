import { useReducedMotion } from 'motion/react'

/** Letter-by-letter blur-to-sharp reveal. Screen readers get the plain text. */
export function SplitTitle({
  text,
  as: Tag = 'h1',
  className = '',
  delay = 0.15,
}: {
  text: string
  as?: 'h1' | 'h2'
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <Tag className={className}>{text}</Tag>
  let i = 0
  const words = text.split(' ')
  return (
    <Tag className={className} aria-label={text}>
      {words.map((w, wi) => (
        <span key={wi} aria-hidden="true">
          <span className="inline-block whitespace-nowrap">
            {[...w].map((c, ci) => (
              <span key={ci} className="split-ch" style={{ animationDelay: `${delay + i++ * 0.018}s` }}>
                {c}
              </span>
            ))}
          </span>
          {wi < words.length - 1 ? ' ' : null}
        </span>
      ))}
    </Tag>
  )
}
