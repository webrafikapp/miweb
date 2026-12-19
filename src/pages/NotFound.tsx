import { LogoMark } from '../components/Logo'
import { ButtonLink } from '../components/ui/Button'
import { fr } from '../content/fr'
import { useSeo } from '../lib/useSeo'

export default function NotFound() {
  useSeo('notFound')
  return (
    <div className="px-5 pb-28 pt-36 sm:px-9 md:pt-44">
      <div className="mx-auto max-w-[1240px]">
        <LogoMark size={72} />
        <h1 className="mt-10 max-w-[18ch] font-wide text-[clamp(2rem,5vw,3.6rem)] leading-[1.02]">
          {fr.notFound.title}
        </h1>
        <p className="mt-6 text-[18px] text-muted">{fr.notFound.text}</p>
        <ButtonLink to="/" className="mt-9">
          {fr.notFound.cta}
        </ButtonLink>
      </div>
    </div>
  )
}
