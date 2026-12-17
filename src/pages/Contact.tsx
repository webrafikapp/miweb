import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'

export default function Contact() {
  useSeo('contact')
  return (
    <div className="px-5 pt-32 sm:px-8">
      <h1 className="font-display text-3xl">{fr.contact.title}</h1>
    </div>
  )
}
