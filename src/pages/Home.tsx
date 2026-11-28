import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { Link } from 'react-router'

import { BikeImage, FrontImage, GearImage } from '../components/art/Media'
import { Button, ButtonLink } from '../components/Button'
import { BikeCard, GearCard } from '../components/ProductCards'
import { Card, SpecTile, SwatchPicker } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { BIKES, EXPERIENCES, GEAR, HOME, PAINTS, PHOTOS, SITE, findGear } from '../data'
import { cx } from '../lib/cx'
import { money, shortDate } from '../lib/format'
import { SPEC_ICONS } from '../lib/specIcons'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'

const EASE = [0.22, 1, 0.36, 1] as const

export function Home() {
  useDocumentTitle()
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [spinning, setSpinning] = useState(false)
  const [paints, setPaints] = useState<Record<string, string>>(() => Object.fromEntries(BIKES.map((b) => [b.slug, b.defaultPaint])))
  const reduce = useReducedMotion()
  const spinTimer = useRef<number>(0)

  const n = BIKES.length
  const bike = BIKES[index]
  const prev = BIKES[(index - 1 + n) % n]
  const next = BIKES[(index + 1) % n]
  const paint = PAINTS[paints[bike.slug]]

  function go(step: number) {
    setDir(step)
    setIndex((i) => (i + step + n) % n)
    if (!reduce) {
      setSpinning(true)
      window.clearTimeout(spinTimer.current)
      spinTimer.current = window.setTimeout(() => setSpinning(false), 800)
    }
  }
  useEffect(() => () => window.clearTimeout(spinTimer.current), [])

  function onKey(e: KeyboardEvent) {
    if (e.key === 'ArrowLeft') go(-1)
    if (e.key === 'ArrowRight') go(1)
  }

  return (
    <>
      <section aria-roledescription="carousel" aria-label="Models" onKeyDown={onKey} className="relative overflow-x-clip">
        <div className="relative container-page lg:h-[528px]">
          <span aria-hidden className="pointer-events-none absolute top-[-28px] left-1/2 hidden -translate-x-1/2 text-[190px] leading-none font-semibold tracking-[-0.06em] whitespace-nowrap text-[#e4e4e4] select-none lg:block">
            {bike.name.split(' ')[0]}
          </span>

          {/* Title and price */}
          <div className="relative z-10 flex flex-col gap-4 pt-2 sm:flex-row sm:items-start sm:justify-between lg:pt-[18px]">
            <div aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div key={bike.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE }}>
                  <h1 className="font-display text-display">
                    {bike.name} <span className="text-red">{SITE.brand}</span>
                  </h1>
                  <p className="mt-3 text-[17px] font-light text-ink-2">{bike.tagline}</p>
                </motion.div>
              </AnimatePresence>
            </div>
            <div className="sm:text-right">
              <AnimatePresence mode="wait" initial={false}>
                <motion.p key={bike.slug} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.35, ease: EASE, delay: 0.05 }} className="font-display text-display tabular">
                  <span className="mr-2 text-muted">$</span>
                  {bike.price.toLocaleString('en-US')}
                </motion.p>
              </AnimatePresence>
              <Link to="/models?sort=price-asc" className="mt-3 inline-flex min-h-10 items-center gap-1 text-[17px] font-light text-ink-2 hover:text-red-ink">
                {HOME.priceCaption}
              </Link>
            </div>
          </div>

          {/* Stage */}
          <div className="relative mx-auto mt-2 aspect-[10/6] w-full max-w-[880px] lg:absolute lg:top-[-12px] lg:left-1/2 lg:mt-0 lg:w-[800px] lg:-translate-x-1/2">
            <svg viewBox="0 0 1000 200" aria-hidden className="absolute top-[78%] left-1/2 w-[132%] -translate-x-1/2">
              <defs>
                <radialGradient id="stage-floor">
                  <stop offset="0" stopColor="#d2d2d2" />
                  <stop offset="1" stopColor="#e8e8e8" stopOpacity="0" />
                </radialGradient>
              </defs>
              <ellipse cx="500" cy="70" rx="500" ry="62" fill="url(#stage-floor)" />
              <ellipse cx="500" cy="70" rx="440" ry="52" fill="none" stroke="#d4d4d4" strokeWidth="1.5" />
            </svg>
            <AnimatePresence mode="popLayout" initial={false} custom={dir}>
              <motion.div
                key={bike.slug}
                custom={dir}
                variants={{
                  enter: (d: number) => ({ x: `${d * 55}%`, opacity: 0, scale: 0.7 }),
                  center: { x: 0, opacity: 1, scale: 1 },
                  exit: (d: number) => ({ x: `${d * -55}%`, opacity: 0, scale: 0.7 }),
                }}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.75, ease: EASE }}
                drag={reduce ? false : 'x'}
                dragConstraints={{ left: 0, right: 0 }}
                dragElastic={0.25}
                onDragEnd={(_, info) => {
                  if (info.offset.x < -80) go(1)
                  else if (info.offset.x > 80) go(-1)
                }}
                className="absolute inset-0"
              >
                <div aria-hidden className="absolute right-[13%] bottom-[2.5%] left-[12%] h-[7%] rounded-[50%] bg-black/30 blur-xl" />
                <Link to={`/models/${bike.slug}`} aria-label={`${bike.name} in ${paint.name}: view and configure`} className="relative block size-full rounded-[var(--radius-lg)]" draggable={false}>
                  <BikeImage bike={bike} paint={paint.id} spin={spinning} eager className="size-full" />
                </Link>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Neighbours, cut off at the edges */}
          <button type="button" onClick={() => go(-1)} aria-label={`Previous: ${prev.name}`} className="absolute top-[262px] -left-[150px] hidden w-[330px] opacity-90 transition-opacity hover:opacity-100 lg:block">
            <BikeImage bike={prev} paint={paints[prev.slug]} spin={spinning} className="w-full" />
          </button>
          <button type="button" onClick={() => go(1)} aria-label={`Next: ${next.name}`} className="absolute top-[262px] -right-[150px] hidden w-[330px] opacity-90 transition-opacity hover:opacity-100 lg:block">
            <BikeImage bike={next} paint={paints[next.slug]} spin={spinning} className="w-full" />
          </button>

          <div className="relative z-10 mt-2 flex justify-center lg:absolute lg:bottom-0 lg:left-1/2 lg:mt-0 lg:-translate-x-1/2">
            <div className="round flex h-[52px] items-center gap-1 rounded-full bg-surface px-2 shadow-[var(--shadow-pill)]">
              <button type="button" onClick={() => go(-1)} aria-label="Previous model" className="round inline-flex size-10 items-center justify-center rounded-full hover:bg-ink/8">
                <ArrowLeft className="size-5" strokeWidth={1.6} />
              </button>
              <span className="sr-only" aria-live="polite">
                Model {index + 1} of {n}: {bike.name}
              </span>
              <button type="button" onClick={() => go(1)} aria-label="Next model" className="round inline-flex size-10 items-center justify-center rounded-full hover:bg-ink/8">
                <ArrowRight className="size-5" strokeWidth={1.6} />
              </button>
            </div>
          </div>
        </div>

        {/* Bento */}
        <div className="mt-4 grid gap-[6px] px-[6px] md:grid-cols-2 lg:mt-[10px] lg:h-[236px] lg:grid-cols-[1.18fr_0.52fr_0.52fr_0.52fr_1.18fr]">
          <GearPick />
          <div className="grid grid-cols-2 gap-[6px] sm:grid-cols-3 md:col-span-2 md:row-start-2 lg:col-span-3 lg:col-start-2 lg:row-start-1">
            {bike.specs.map((s) => (
              <SpecTile key={s.label} icon={SPEC_ICONS[s.icon]} value={s.value} label={s.label} className="min-h-[115px] lg:min-h-0" />
            ))}
          </div>
          <Card className="flex min-h-[236px] gap-3 py-6 pr-5 pl-6 lg:col-start-5 lg:min-h-0">
            <div className="flex min-w-0 flex-1 flex-col justify-between">
              <p className="max-w-[170px] text-[17px] leading-[1.25] font-light text-muted">
                <span className="font-normal text-ink">{HOME.styleTitle}</span> — {HOME.styleBody}
              </p>
              <p className="mt-4 text-[34px] leading-none font-semibold tracking-tight tabular" aria-live="polite">
                {paint.price ? `+${money(paint.price)}` : 'Included'}
                <span className="sr-only"> for {paint.name}</span>
              </p>
            </div>
            <div className="flex w-[104px] shrink-0 items-center justify-center xl:w-[128px]">
              <motion.div key={paint.id} initial={{ opacity: 0.4, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4, ease: EASE }} className="w-full">
                <FrontImage paint={paint.id} className="w-full" />
              </motion.div>
            </div>
            <div className="flex items-center">
              <SwatchPicker
                direction="column"
                size="sm"
                label={`${bike.name} colour`}
                paints={bike.paints.map((p) => PAINTS[p])}
                value={paint.id}
                onChange={(id) => setPaints((m) => ({ ...m, [bike.slug]: id }))}
              />
            </div>
          </Card>
        </div>
      </section>

      <HomeSections />
    </>
  )
}

function GearPick() {
  const gear = findGear(HOME.gearPick)!
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  return (
    <Card className="relative flex min-h-[236px] overflow-hidden lg:min-h-0">
      <div className="relative z-10 flex flex-col justify-between py-6 pl-6">
        <div>
          <p className="max-w-[170px] text-[17px] leading-[1.25] font-light text-muted">{gear.blurb}</p>
          <p className="mt-3 text-[34px] leading-none font-semibold tracking-tight tabular">{money(gear.price)}</p>
        </div>
        <Button
          className="mt-4 h-[50px] w-[148px]"
          onClick={() => {
            add({ kind: 'gear', slug: gear.slug, size: 'M' })
            toast(`${gear.name}, size M, added to your cart`)
            setCartOpen(true)
          }}
        >
          Buy Now
        </Button>
      </div>
      <Link to={`/gear/${gear.slug}`} aria-label={`View ${gear.name}`} className="relative ml-auto mr-4 flex w-[46%] max-w-[180px] items-center justify-center self-center rounded-[var(--radius-md)]">
        <GearImage gear={gear} className="w-full transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] hover:scale-105" />
      </Link>
    </Card>
  )
}

function HomeSections() {
  const featured = BIKES.filter((b) => ['kestrel-900', 'strega-1100', 'talus-1200'].includes(b.slug))
  const event = EXPERIENCES.find((e) => e.seats > 0)!
  return (
    <div className="container-page mt-20 flex flex-col gap-20">
      <section aria-labelledby="range-title">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="range-title" className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
            The range
          </h2>
          <ButtonLink to="/models" variant="white" iconRight={<ArrowUpRight className="size-4" />}>
            All {BIKES.length} models
          </ButtonLink>
        </div>
        <ul className="grid gap-[6px] md:grid-cols-3">
          {featured.map((b) => (
            <li key={b.slug}>
              <BikeCard bike={b} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="ride-title" className="grid gap-[6px] lg:grid-cols-[1.4fr_1fr]">
        <Card className="on-dark relative isolate overflow-hidden bg-ink p-8 text-white md:p-12">
          <div className="relative z-10">
          <h2 id="ride-title" className="font-display max-w-md text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
            Ride one before you <span className="text-[#ff5a62]">decide.</span>
          </h2>
          <p className="mt-4 max-w-md text-[17px] text-white/75">An hour on the road with a dealer rider, on any bike in the range. Bring your licence and boots; we have helmets.</p>
          <ButtonLink to="/test-ride" variant="white" size="lg" className="mt-8">
            Book a test ride
          </ButtonLink>
          </div>
          {PHOTOS.scenes.testRide && <img src={PHOTOS.scenes.testRide.src} alt="" loading="lazy" className="absolute inset-0 -z-0 size-full object-cover opacity-80" />}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/10" />
        </Card>
        <Card className="flex flex-col justify-between gap-6 p-8">
          <div>
            <p className="text-[15px] text-muted">
              Next event, {shortDate(event.date)} in {event.place}
            </p>
            <h3 className="mt-2 text-2xl font-semibold tracking-tight">{event.name}</h3>
            <p className="mt-2 text-muted">{event.body}</p>
          </div>
          <div className="flex items-center justify-between gap-4">
            <p className="text-2xl font-semibold tabular">{money(event.price)}</p>
            <ButtonLink to="/experience">See all events</ButtonLink>
          </div>
        </Card>
      </section>

      <section aria-labelledby="gear-title">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <h2 id="gear-title" className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
            Gear for the ride
          </h2>
          <ButtonLink to="/gear" variant="white" iconRight={<ArrowUpRight className="size-4" />}>
            Shop gear
          </ButtonLink>
        </div>
        <ul className="grid grid-cols-2 gap-[6px] lg:grid-cols-4">
          {GEAR.slice(0, 4).map((g) => (
            <li key={g.slug}>
              <GearCard gear={g} />
            </li>
          ))}
        </ul>
      </section>

      <section aria-label="Service" className={cx('grid gap-[6px] md:grid-cols-3')}>
        {[
          { title: 'Book a service', body: 'Annual, major and tyre work at any dealer, stamped in the digital service book.', to: '/services', cta: 'Choose a slot' },
          { title: 'Finance from 4.9% APR', body: 'Representative example on every model page. Decide at the dealer, no deposit to look.', to: '/models', cta: 'Pick a bike' },
          { title: 'Your garage', body: 'Save the bikes you like in the colour you like and come back to them later.', to: '/account', cta: 'Open your garage' },
        ].map((c) => (
          <Card key={c.title} className="flex flex-col gap-3 p-8">
            <h2 className="text-xl font-semibold tracking-tight">{c.title}</h2>
            <p className="text-muted">{c.body}</p>
            <Link to={c.to} className="mt-auto inline-flex min-h-10 items-center gap-1 pt-2 font-medium text-red-ink hover:underline">
              {c.cta} <ArrowUpRight className="size-4" aria-hidden />
            </Link>
          </Card>
        ))}
      </section>
    </div>
  )
}
