import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'

export default function Applications() {
  useSeo('applications')
  return (
    <div className="px-5 pt-32 sm:px-8">
      <h1 className="font-display text-3xl">{fr.applications.intro.title}</h1>
    </div>
  )
}
