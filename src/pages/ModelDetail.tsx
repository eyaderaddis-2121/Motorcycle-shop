import { ArrowLeft, CalendarCheck, Check, ShieldCheck } from 'lucide-react'
import { motion } from 'motion/react'
import { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'

import { BikeImage } from '../components/art/Media'
import { Button, ButtonLink } from '../components/Button'
import { Check as CheckBox } from '../components/Field'
import { BikeCard, GarageButton } from '../components/ProductCards'
import { Badge, Card, Segmented, SpecTile, SwatchPicker } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { BIKES, PAINTS, SITE, findBike } from '../data'
import { cx } from '../lib/cx'
import { money, moneyExact, monthly } from '../lib/format'
import { SPEC_ICONS } from '../lib/specIcons'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { BIKE_DEPOSIT } from '../shared/pricing'
import { NotFound } from './NotFound'

const APR = 4.9
const TERMS = ['24', '36', '48', '60'] as const

export function ModelDetail() {
  const { slug = '' } = useParams()
  const bike = findBike(slug)
  if (!bike) return <NotFound />
  return <Configurator key={bike.slug} slug={bike.slug} />
}

function Configurator({ slug }: { slug: string }) {
  const bike = findBike(slug)!
  useDocumentTitle(bike.name)
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  const navigate = useNavigate()
  const [paintId, setPaintId] = useState(bike.defaultPaint)
  const [packs, setPacks] = useState<string[]>([])
  const [term, setTerm] = useState<(typeof TERMS)[number]>('48')
  const paint = PAINTS[paintId]
  const packTotal = packs.reduce((s, id) => s + (bike.packs.find((p) => p.id === id)?.price ?? 0), 0)
  const total = bike.price + paint.price + packTotal
  const deposit = Math.round(total * 0.1)
  const perMonth = monthly(total - deposit, APR, Number(term))

  function addToCart(goCheckout: boolean) {
    add({ kind: 'bike', slug: bike.slug, paint: paintId, packs })
    if (goCheckout) navigate('/checkout')
    else {
      toast(`${bike.name} in ${paint.name} added to your cart`)
      setCartOpen(true)
    }
  }

  return (
    <>
      <div className="container-page">
        <Link to="/models" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All models
        </Link>
      </div>

      <section className="container-page grid grid-cols-[minmax(0,1fr)] gap-[6px] overflow-x-clip pt-2 lg:grid-cols-[1.55fr_1fr]" aria-labelledby="bike-title">
        <div className="relative flex min-h-[340px] flex-col rounded-[var(--radius-lg)] lg:min-h-[560px]">
          <div className="flex flex-wrap items-start justify-between gap-3">
            <div>
              <p className="text-[15px] text-muted">{bike.category}</p>
              <h1 id="bike-title" className="font-display text-display">
                {bike.name} <span className="text-red">{SITE.brand}</span>
              </h1>
              <p className="mt-2 text-[17px] font-light text-ink-2">{bike.tagline}</p>
            </div>
            <div className="flex items-center gap-2">
              {bike.badge && <Badge tone={bike.a2 ? 'success' : 'red'}>{bike.badge}</Badge>}
              <GarageButton slug={bike.slug} paint={paintId} />
            </div>
          </div>
          <div className="relative my-auto pt-6">
            <svg viewBox="0 0 1000 200" aria-hidden className="absolute bottom-[-6%] left-1/2 w-[110%] -translate-x-1/2">
              <ellipse cx="500" cy="100" rx="460" ry="60" fill="none" stroke="#d4d4d4" strokeWidth="1.5" />
            </svg>
            <motion.div key={paintId} initial={{ opacity: 0.6 }} animate={{ opacity: 1 }} transition={{ duration: 0.4 }}>
              <BikeImage bike={bike} paint={paint.id} decorative={false} className="relative w-full" />
            </motion.div>
          </div>
        </div>

        <Card as="aside" className="flex flex-col gap-7 p-6 md:p-8" aria-label="Configure">
          <div>
            <p className="text-[15px] text-muted">Price as configured</p>
            <p className="mt-1 text-[44px] leading-none font-semibold tracking-tight tabular" aria-live="polite">
              {money(total)}
            </p>
            <p className="mt-2 text-[15px] text-muted">
              Or {moneyExact(perMonth)} a month over {term} months at {APR}% APR with a {money(deposit)} deposit.
            </p>
          </div>

          <fieldset>
            <legend className="mb-3 flex w-full justify-between text-[17px] font-medium">
              Colour <span className="font-normal text-muted">{paint.name}{paint.price ? `, +${money(paint.price)}` : ''}</span>
            </legend>
            <SwatchPicker paints={bike.paints.map((p) => PAINTS[p])} value={paintId} onChange={setPaintId} label={`${bike.name} colour`} />
          </fieldset>

          <fieldset>
            <legend className="mb-1 text-[17px] font-medium">Packs</legend>
            <div className="flex flex-col">
              {bike.packs.map((p) => (
                <CheckBox
                  key={p.id}
                  checked={packs.includes(p.id)}
                  onChange={(e) => setPacks((list) => (e.target.checked ? [...list, p.id] : list.filter((x) => x !== p.id)))}
                  label={
                    <span className="flex w-full justify-between gap-3">
                      <span>{p.name}</span>
                      <span className="tabular">+{money(p.price)}</span>
                    </span>
                  }
                  hint={p.detail}
                  className="[&>span]:flex-1"
                />
              ))}
            </div>
          </fieldset>

          <div>
            <p id="term-label" className="mb-3 text-[17px] font-medium">
              Finance term, months
            </p>
            <Segmented label="Finance term in months" options={TERMS.map((t) => ({ value: t, label: t }))} value={term} onChange={setTerm} />
          </div>

          <div className="flex flex-col gap-2">
            <Button size="lg" onClick={() => addToCart(true)}>
              Reserve for {money(BIKE_DEPOSIT)}
            </Button>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" onClick={() => addToCart(false)}>
                Add to cart
              </Button>
              <ButtonLink variant="ghost" to={`/test-ride?bike=${bike.slug}`} icon={<CalendarCheck className="size-4" aria-hidden />}>
                Test ride
              </ButtonLink>
            </div>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted">
              <ShieldCheck className="mt-0.5 size-4 shrink-0" aria-hidden /> Fully refundable deposit. Balance and registration at handover.
            </p>
          </div>
        </Card>
      </section>

      <section className="container-page mt-[6px]" aria-label="Key figures">
        <ul className="grid grid-cols-2 gap-[6px] sm:grid-cols-3 lg:grid-cols-6">
          {bike.specs.map((s) => (
            <li key={s.label}>
              <SpecTile icon={SPEC_ICONS[s.icon]} value={s.value} label={s.label} className="h-full min-h-[120px]" />
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-16 grid gap-10 lg:grid-cols-[1fr_1.2fr]" aria-labelledby="about-title">
        <div>
          <h2 id="about-title" className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
            About the {bike.name}
          </h2>
          <p className="mt-4 text-lg text-ink-2">{bike.description}</p>
          <ul className="mt-8 flex flex-col gap-4">
            {bike.highlights.map((h) => (
              <li key={h.title} className="flex gap-3">
                <span className="round mt-0.5 inline-flex size-7 shrink-0 items-center justify-center rounded-full bg-ink text-white">
                  <Check className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-[17px] font-medium">{h.title}</span>
                  <span className="text-muted">{h.body}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
        <Card className="p-6 md:p-8">
          <h2 className="mb-2 text-xl font-semibold tracking-tight">Specifications</h2>
          <dl className="divide-y divide-line">
            {bike.extended.map((row) => (
              <div key={row.label} className="flex justify-between gap-6 py-3.5">
                <dt className="text-muted">{row.label}</dt>
                <dd className="text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </section>

      <section className="container-page mt-16" aria-labelledby="more-title">
        <h2 id="more-title" className="font-display mb-6 text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)]">
          You might also ride
        </h2>
        <ul className={cx('grid gap-[6px] md:grid-cols-3')}>
          {BIKES.filter((b) => b.slug !== bike.slug)
            .sort((a, b) => Number(b.category === bike.category) - Number(a.category === bike.category))
            .slice(0, 3)
            .map((b) => (
              <li key={b.slug}>
                <BikeCard bike={b} />
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}
