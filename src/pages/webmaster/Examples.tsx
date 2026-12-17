import { motion, useReducedMotion } from 'motion/react'
import { BrowserFrame } from '../../components/mockups/BrowserFrame'
import { H2, Section } from '../../components/ui/Section'
import { fr } from '../../content/fr'
import { AtlasBoutique } from './mockups/AtlasBoutique'
import { DarNour } from './mockups/DarNour'
import { RiadTamsamane } from './mockups/RiadTamsamane'

const sites = [
  { url: 'dar-nour.ma', label: 'Restaurant', el: <DarNour /> },
  { url: 'atlas-boutique.ma', label: 'Boutique en ligne', el: <AtlasBoutique /> },
  { url: 'riad-tamsamane.ma', label: 'Riad avec réservation', el: <RiadTamsamane /> },
]

export function Examples() {
  const t = fr.webmaster.examples
  const reduce = useReducedMotion()
  return (
    <Section labelledBy="examples-title">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <H2 id="examples-title">{t.title}</H2>
        <p className="text-[14px] text-muted">{t.text}</p>
      </div>
      <div className="mt-12 grid gap-8 md:grid-cols-3 md:gap-6">
        {sites.map((s, i) => (
          <motion.div
            key={s.url}
            initial={reduce ? false : { opacity: 0, y: 60, rotateX: 18 }}
            whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.9, delay: i * 0.12, ease: [0.2, 0.8, 0.2, 1] }}
            style={{ transformPerspective: 1000 }}
            className={`min-w-0 ${i === 1 ? 'md:mt-10' : ''}`}
          >
            <BrowserFrame url={s.url} label={`Exemple : ${s.label}`}>{s.el}</BrowserFrame>
            <p className="mt-3 text-[14px] text-muted">{s.label}</p>
          </motion.div>
        ))}
      </div>
      <p className="mt-8 text-[13px] text-muted/80">{t.disclaimer}</p>
    </Section>
  )
}
