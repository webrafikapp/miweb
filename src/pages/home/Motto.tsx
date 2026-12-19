import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'motion/react'
import { fr } from '../../content/fr'

function Word({ word, i, total, progress }: { word: string; i: number; total: number; progress: MotionValue<number> }) {
  const start = i / total
  const opacity = useTransform(progress, [start, start + 1 / total], [0.18, 1])
  return <motion.span style={{ opacity }}>{word} </motion.span>
}

/** The motto, large; each word lights up from dim to ivory as you scroll through it. */
export function Motto() {
  const text = fr.home.motto
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 60%'] })
  const words = text.split(' ')

  return (
    <section ref={ref} className="bg-onyx px-5 text-ivory sm:px-9">
      <figure className="mx-auto max-w-[1200px] py-24 md:py-36">
        <blockquote>
          <p aria-label={text} className="max-w-[20ch] font-wide text-[clamp(2.25rem,5.6vw,4.9rem)] leading-[1.1]">
            {reduce ? (
              <span aria-hidden="true">{text}</span>
            ) : (
              <span aria-hidden="true">
                {words.map((w, i) => (
                  <Word key={i} word={w} i={i} total={words.length} progress={scrollYProgress} />
                ))}
              </span>
            )}
          </p>
        </blockquote>
        <figcaption className="mt-10 text-[14px] text-ash">{fr.home.mottoBy}</figcaption>
      </figure>
    </section>
  )
}
