import { useRef } from 'react'
import { Link } from 'react-router'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { fr } from '../../content/fr'
import { pillGhost, pillPrimary } from './night'

const IMG = '/images/hero/terre'
const srcSet = (layer: 'back' | 'front') => `${IMG}-${layer}-1280.webp 1280w, ${IMG}-${layer}-2560.webp 2560w`
// The stage is 210vw wide on phones and at least the full screen on desktop.
const SIZES = '(max-width: 767px) 210vw, max(100vw, 177.78vh)'

/**
 * Home hero: the Earth at sunrise with the word GOWEBS sitting behind it.
 * Three layers on one 16:9 stage (photo, word, cut-out of the planet), so the
 * word always lines up with the planet whatever the screen size.
 */
export function Hero() {
  const t = fr.home.hero
  const ref = useRef<HTMLElement>(null)
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  // While scrolling down, the word sinks behind the planet and the picture moves closer.
  const wordY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '55%'])
  const zoom = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 1.08])

  return (
    <section
      ref={ref}
      aria-labelledby="hero-title"
      className="relative isolate overflow-hidden bg-night text-white md:h-[100svh] md:min-h-[620px]"
    >
      {/* Picture: its own band on phones, full screen behind everything on desktop. */}
      <div
        aria-hidden="true"
        className="relative mt-16 h-[118vw] overflow-hidden [mask-image:linear-gradient(180deg,transparent,#000_18%,#000_80%,transparent)] md:absolute md:inset-0 md:mt-0 md:h-auto md:[mask-image:none]"
      >
        <motion.div
          style={{ scale: zoom }}
          className="absolute left-1/2 top-0 aspect-video w-[210vw] -translate-x-1/2 [container-type:inline-size] md:top-1/2 md:w-[max(100vw,177.78svh)] md:-translate-y-1/2"
        >
          <img
            src={`${IMG}-back-2560.webp`}
            srcSet={srcSet('back')}
            sizes={SIZES}
            alt=""
            fetchPriority="high"
            decoding="async"
            className="absolute inset-0 h-full w-full select-none"
          />
          <motion.div style={{ y: wordY }} className="absolute inset-x-0 bottom-[51%] text-center md:bottom-[48.5%]">
            <span className="hero-rise block whitespace-nowrap font-poster leading-[0.8] tracking-[0.01em] text-[#eef4ff] [font-size:14cqw] [text-shadow:0_0_60px_rgba(120,160,255,.25)] md:[font-size:min(20cqw,19vw,34svh)]">
              GOWEBS
            </span>
          </motion.div>
          <img
            src={`${IMG}-front-2560.webp`}
            srcSet={srcSet('front')}
            sizes={SIZES}
            alt=""
            decoding="async"
            className="absolute inset-0 h-full w-full select-none"
          />
        </motion.div>
      </div>

      {/* Darker bottom on desktop so the text and the cards stay readable over the planet. */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 hidden bg-[linear-gradient(180deg,rgba(5,11,26,.5)_0,rgba(5,11,26,0)_18%,rgba(23,23,33,0)_55%,#171721_100%)] md:block"
      />

      <div className="hero-fade relative z-10 mx-auto flex w-full max-w-[1400px] flex-col gap-10 px-5 pb-14 sm:px-9 md:absolute md:inset-x-0 md:bottom-0 md:flex-row md:items-end md:pb-[clamp(2rem,6svh,3.5rem)] md:px-[clamp(1.25rem,6vw,6rem)]">
        <div className="max-w-[440px] md:shrink-0 md:pb-14">
          <h1 id="hero-title" className="text-[18px] font-medium leading-[1.35] text-ivory md:text-[21px] md:[text-shadow:0_2px_18px_rgba(0,0,0,.5)]">
            {t.title}
          </h1>
          <p className="mt-3 text-[16px] leading-relaxed text-ash">{t.subtitle}</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link to="/webmaster" className={pillPrimary}>
              {t.ctaWeb}
            </Link>
            <Link to="/applications" className={pillGhost}>
              {t.ctaApp}
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
