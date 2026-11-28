import { Clock, MapPin, Phone } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { BookingDone, DateTimeFields } from '../components/BookingBits'
import { Button, ButtonLink } from '../components/Button'
import { Check, Field, FormMessage, Input, Select, Textarea } from '../components/Field'
import { Accordion, Card, PageHeader } from '../components/Primitives'
import { BIKES, DEALERS, FAQS, SERVICE_TYPES } from '../data'
import { postJson } from '../lib/api'
import { longDate, money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateService, type FieldErrors } from '../shared/validation'

export function Services() {
  useDocumentTitle('Services')
  const { addBooking } = useStore()
  const [form, setForm] = useState({ model: '', plate: '', mileage: '', services: [] as string[], dealer: '', date: '', time: '', name: '', email: '', phone: '', notes: '' })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string>()
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))
  const estimate = form.services.reduce((s, id) => s + (SERVICE_TYPES.find((t) => t.id === id)?.price ?? 0), 0)

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    const errs = validateService(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"] input`)?.focus()
      return
    }
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/service-bookings', { ...form, mileage: Number(form.mileage) })
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const dealer = DEALERS.find((d) => d.id === form.dealer)!
    const label = BIKES.find((b) => b.slug === form.model)?.name ?? 'Other bike'
    addBooking({ id: res.data.reference, kind: 'Service', title: `${label} service, ${form.plate.toUpperCase()}`, date: form.date, time: form.time, place: dealer.name, createdAt: new Date().toISOString() })
    setDone(res.data.reference)
  }

  return (
    <>
      <PageHeader eyebrow="Factory-trained technicians at every dealer" title="Service and" accent="care" body="Book online in two minutes. We send a video check before any extra work and never start without your yes." />
      <section className="container-page" aria-label="Service menu">
        <ul className="grid gap-[6px] sm:grid-cols-2 lg:grid-cols-5">
          {SERVICE_TYPES.map((t) => (
            <li key={t.id}>
              <Card className="flex h-full flex-col gap-2 p-6">
                <p className="text-[17px] font-medium">{t.name}</p>
                <p className="text-[15px] text-muted">{t.detail}</p>
                <div className="mt-auto flex items-end justify-between pt-4">
                  <p className="text-2xl font-semibold tabular">{t.price ? money(t.price) : 'Free'}</p>
                  <p className="flex items-center gap-1 text-sm text-muted">
                    <Clock className="size-3.5" aria-hidden /> {t.duration}
                  </p>
                </div>
              </Card>
            </li>
          ))}
        </ul>
      </section>

      <section className="container-page mt-[6px] grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1.5fr_1fr]" aria-labelledby="book-title">
        {done ? (
          <BookingDone
            title="Service booked."
            reference={done}
            actions={
              <>
                <ButtonLink to="/account?tab=bookings">See your bookings</ButtonLink>
                <Button variant="outline" onClick={() => { setDone(undefined); setForm((f) => ({ ...f, services: [], date: '', time: '', notes: '' })) }}>
                  Book another
                </Button>
              </>
            }
          >
            Drop off on {longDate(form.date)} at {form.time}. We will text {form.phone} when it is ready.
          </BookingDone>
        ) : (
          <Card className="p-6 md:p-8">
            <h2 id="book-title" className="mb-6 text-2xl font-semibold tracking-tight">
              Book a service
            </h2>
            <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
              <Field label="Your bike" error={errors.model}>
                {(p) => (
                  <Select {...p} name="model" value={form.model} onChange={(e) => set('model', e.target.value)}>
                    <option value="">Choose your bike</option>
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                    <option value="other">Another make</option>
                  </Select>
                )}
              </Field>
              <Field label="Number plate" error={errors.plate}>
                {(p) => <Input {...p} name="plate" autoCapitalize="characters" value={form.plate} onChange={(e) => set('plate', e.target.value)} />}
              </Field>
              <Field label="Mileage" error={errors.mileage} hint="Miles on the clock today.">
                {(p) => <Input {...p} name="mileage" inputMode="numeric" value={form.mileage} onChange={(e) => set('mileage', e.target.value.replace(/[^\d]/g, ''))} />}
              </Field>
              <Field label="Dealer" error={errors.dealer}>
                {(p) => (
                  <Select {...p} name="dealer" value={form.dealer} onChange={(e) => set('dealer', e.target.value)}>
                    <option value="">Choose a dealer</option>
                    {DEALERS.map((d) => (
                      <option key={d.id} value={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <fieldset className="md:col-span-2" data-field="services" aria-describedby={errors.services ? 'services-error' : undefined}>
                <legend className="mb-1 text-sm font-medium">Services</legend>
                <div className="grid sm:grid-cols-2">
                  {SERVICE_TYPES.map((t) => (
                    <Check
                      key={t.id}
                      checked={form.services.includes(t.id)}
                      onChange={(e) => set('services', e.target.checked ? [...form.services, t.id] : form.services.filter((s) => s !== t.id))}
                      label={`${t.name}, ${t.price ? money(t.price) : 'free'}`}
                    />
                  ))}
                </div>
                {errors.services && (
                  <p id="services-error" role="alert" className="text-sm text-red-ink">
                    {errors.services}
                  </p>
                )}
              </fieldset>
              <DateTimeFields date={form.date} time={form.time} onDate={(v) => set('date', v)} onTime={(v) => set('time', v)} errors={errors} timeLabel="Drop-off time" />
              <Field label="Full name" error={errors.name}>
                {(p) => <Input {...p} name="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Phone" error={errors.phone}>
                {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email} className="md:col-span-2">
                {(p) => <Input {...p} name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <Field label="Anything we should know?" optional error={errors.notes} className="md:col-span-2">
                {(p) => <Textarea {...p} name="notes" value={form.notes} onChange={(e) => set('notes', e.target.value)} />}
              </Field>
              {formError && (
                <div className="md:col-span-2">
                  <FormMessage tone="error">{formError}</FormMessage>
                </div>
              )}
              <div className="flex flex-wrap items-center justify-between gap-4 md:col-span-2">
                <p className="text-[17px]">
                  Estimate <span className="font-semibold tabular">{money(estimate)}</span> <span className="text-sm text-muted">plus parts if needed</span>
                </p>
                <Button type="submit" size="lg" loading={busy}>
                  Book service
                </Button>
              </div>
            </form>
          </Card>
        )}
        <div className="flex flex-col gap-[6px]">
          {DEALERS.map((d) => (
            <Card key={d.id} className="p-6">
              <p className="text-lg font-semibold tracking-tight">{d.name}</p>
              <p className="mt-2 flex items-center gap-2 text-muted">
                <MapPin className="size-4 shrink-0" aria-hidden /> {d.address}, {d.city}
              </p>
              <p className="flex items-center gap-2 text-muted">
                <Clock className="size-4 shrink-0" aria-hidden /> {d.hours}
              </p>
              <a href={`tel:${d.phone.replace(/[^\d+]/g, '')}`} className="mt-1 inline-flex min-h-10 items-center gap-2 font-medium text-red-ink hover:underline">
                <Phone className="size-4 shrink-0" aria-hidden /> {d.phone}
              </a>
            </Card>
          ))}
        </div>
      </section>

      <section className="container-page mt-16 grid gap-8 lg:grid-cols-[1fr_1.6fr]" aria-labelledby="faq-title">
        <h2 id="faq-title" className="font-display text-[clamp(2rem,1.4rem+1.8vw,3rem)]">
          Questions riders ask
        </h2>
        <Accordion items={FAQS} />
      </section>
    </>
  )
}
