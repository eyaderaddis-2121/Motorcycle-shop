import { BikeImage } from '../components/art/Media'
import { ButtonLink } from '../components/Button'
import { BIKES } from '../data'
import { useDocumentTitle } from '../lib/useDocumentTitle'

export function NotFound() {
  useDocumentTitle('Page not found')
  const bike = BIKES.find((b) => b.slug === 'talus-1200')!
  return (
    <section className="container-page flex flex-col items-center py-10 text-center md:py-16">
      <svg viewBox="0 0 600 200" aria-hidden className="w-full max-w-[520px]">
        <text x="300" y="170" textAnchor="middle" fontFamily="Outfit, sans-serif" fontWeight="600" fontSize="210" letterSpacing="-12" fill="#d6d6d6">
          404
        </text>
      </svg>
      <div className="-mt-[clamp(4rem,2rem+6vw,7rem)] w-full max-w-[560px]">
        <BikeImage bike={bike} paint="sabbia" className="w-full" />
      </div>
      <h1 className="font-display mt-2 text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
        This road <span className="text-red-ink">ends here.</span>
      </h1>
      <p className="mt-3 max-w-md text-lg text-muted">The page you wanted has moved or never existed. Turn around and try one of these.</p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <ButtonLink to="/">Home</ButtonLink>
        <ButtonLink to="/models" variant="white">
          Models
        </ButtonLink>
        <ButtonLink to="/gear" variant="white">
          Gear
        </ButtonLink>
      </div>
    </section>
  )
}
