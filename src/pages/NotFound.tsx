import { LogoMark } from '../components/Logo'
import { ButtonLink } from '../components/ui/Button'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'

export default function NotFound() {
  useSeo('notFound')
  return (
    <div className="flex min-h-[80vh] flex-col items-center justify-center px-5 pt-24 text-center">
      <LogoMark size={96} />
      <h1 className="mt-8 max-w-xl font-display text-[clamp(1.4rem,3.5vw,2.2rem)] leading-tight">
        {fr.notFound.title}
      </h1>
      <p className="mt-4 text-muted">{fr.notFound.text}</p>
      <ButtonLink to="/" className="mt-8">
        {fr.notFound.cta}
      </ButtonLink>
    </div>
  )
}
