import { ArrowLeft, Check, RotateCcw, Truck } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useParams } from 'react-router'

import { GearImage } from '../components/art/Media'
import { Button } from '../components/Button'
import { Field, FormMessage, Input } from '../components/Field'
import { GearCard } from '../components/ProductCards'
import { Badge, Card, QuantityStepper, Segmented } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { GEAR, SHIPPING, findGear } from '../data'
import { postJson } from '../lib/api'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateSubscribe } from '../shared/validation'
import { NotFound } from './NotFound'

export function GearDetail() {
  const { slug = '' } = useParams()
  const gear = findGear(slug)
  if (!gear) return <NotFound />
  return <GearProduct key={gear.slug} slug={gear.slug} />
}

function GearProduct({ slug }: { slug: string }) {
  const gear = findGear(slug)!
  useDocumentTitle(gear.name)
  const { add, setCartOpen } = useStore()
  const toast = useToast()
  const [size, setSize] = useState<string>('')
  const [qty, setQty] = useState(1)
  const [sizeError, setSizeError] = useState<string>()
  const out = gear.stock <= 0

  function addToCart() {
    if (gear.sizes && !size) {
      setSizeError('Choose a size.')
      document.getElementById('size-group')?.querySelector('input')?.focus()
      return
    }
    add({ kind: 'gear', slug: gear.slug, size: size || undefined, qty })
    toast(`${gear.name}${size ? `, size ${size}` : ''} added to your cart`)
    setCartOpen(true)
  }

  return (
    <>
      <div className="container-page">
        <Link to="/gear" className="inline-flex min-h-10 items-center gap-1.5 text-[15px] text-muted hover:text-ink">
          <ArrowLeft className="size-4" aria-hidden /> All gear
        </Link>
      </div>
      <section className="container-page grid gap-[6px] pt-2 lg:grid-cols-[1.3fr_1fr]" aria-labelledby="gear-title">
        <Card className="relative flex aspect-square items-center justify-center lg:aspect-auto lg:min-h-[600px]">
          <GearImage gear={gear} className="w-[66%] max-w-[460px]" />
          {gear.badge && (
            <Badge tone="ink" className="absolute top-5 left-5">
              {gear.badge}
            </Badge>
          )}
        </Card>
        <Card className="flex flex-col gap-6 p-6 md:p-8">
          <div>
            <p className="text-[15px] text-muted">{gear.category}</p>
            <h1 id="gear-title" className="font-display mt-1 text-[clamp(2.2rem,1.6rem+1.6vw,3.25rem)]">
              {gear.name}
            </h1>
            <p className="mt-3 text-[34px] leading-none font-semibold tracking-tight tabular">{money(gear.price)}</p>
            <p className="mt-4 text-[17px] text-ink-2">{gear.description}</p>
          </div>

          {out ? (
            <NotifyForm name={gear.name} />
          ) : (
            <>
              {gear.sizes && (
                <div id="size-group">
                  <p className="mb-3 text-[17px] font-medium">Size</p>
                  <Segmented
                    label="Size"
                    options={gear.sizes.map((s) => ({ value: s, label: s }))}
                    value={size}
                    onChange={(v) => {
                      setSize(v)
                      setSizeError(undefined)
                    }}
                  />
                  {sizeError && (
                    <p role="alert" className="mt-2 text-sm text-red-ink">
                      {sizeError}
                    </p>
                  )}
                </div>
              )}
              <div className="flex flex-wrap items-center gap-3">
                <QuantityStepper label="Quantity" value={qty} onChange={setQty} max={Math.min(9, gear.stock)} />
                <Button size="lg" className="flex-1" onClick={addToCart}>
                  Add to cart
                </Button>
              </div>
              {gear.stock <= 4 && <p className="text-[15px] text-warning">Only {gear.stock} left in stock.</p>}
            </>
          )}

          <ul className="flex flex-col gap-2.5 border-t border-line pt-6">
            {gear.details.map((d) => (
              <li key={d} className="flex items-center gap-2.5 text-[16px]">
                <Check className="size-4 text-success" aria-hidden /> {d}
              </li>
            ))}
          </ul>
          <div className="mt-auto grid gap-3 text-[15px] text-muted sm:grid-cols-2">
            <p className="flex items-start gap-2">
              <Truck className="mt-0.5 size-4 shrink-0" aria-hidden /> Free delivery over {money(SHIPPING.freeOver)}, otherwise {money(SHIPPING.gear)}.
            </p>
            <p className="flex items-start gap-2">
              <RotateCcw className="mt-0.5 size-4 shrink-0" aria-hidden /> 30-day returns, unworn and tagged.
            </p>
          </div>
        </Card>
      </section>
      <section className="container-page mt-16" aria-labelledby="related-title">
        <h2 id="related-title" className="font-display mb-6 text-[clamp(1.75rem,1.3rem+1.2vw,2.5rem)]">
          Goes well with
        </h2>
        <ul className="grid grid-cols-2 gap-[6px] lg:grid-cols-4">
          {GEAR.filter((g) => g.slug !== gear.slug)
            .slice(0, 4)
            .map((g) => (
              <li key={g.slug}>
                <GearCard gear={g} />
              </li>
            ))}
        </ul>
      </section>
    </>
  )
}

function NotifyForm({ name }: { name: string }) {
  const [email, setEmail] = useState('')
  const [error, setError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState(false)
  async function submit(e: FormEvent) {
    e.preventDefault()
    const errs = validateSubscribe({ email })
    if (errs.email) return setError(errs.email)
    setBusy(true)
    const res = await postJson('/api/subscribe', { email, topic: 'restock' })
    setBusy(false)
    if (!res.ok) return setError(res.fieldErrors?.email ?? res.error)
    setDone(true)
  }
  if (done) return <FormMessage tone="success">We will email you when the {name} is back in stock.</FormMessage>
  return (
    <form onSubmit={submit} noValidate className="flex flex-col gap-3 rounded-[var(--radius-md)] bg-canvas p-5">
      <p className="text-[17px] font-medium">Sold out. Get an email when it is back.</p>
      <Field label="Email" error={error}>
        {(p) => <Input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
      </Field>
      <Button type="submit" loading={busy}>
        Notify me
      </Button>
    </form>
  )
}
