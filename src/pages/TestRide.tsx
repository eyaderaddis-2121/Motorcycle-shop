import { useState, type FormEvent } from 'react'
import { useSearchParams } from 'react-router'

import { BikeImage } from '../components/art/Media'
import { BookingDone, DateTimeFields } from '../components/BookingBits'
import { Button, ButtonLink } from '../components/Button'
import { Check, Field, FormMessage, Input, Select } from '../components/Field'
import { Card, PageHeader } from '../components/Primitives'
import { BIKES, DEALERS, findBike } from '../data'
import { postJson } from '../lib/api'
import { longDate } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { LICENCES, validateTestRide, type FieldErrors } from '../shared/validation'

export function TestRide() {
  useDocumentTitle('Book a test ride')
  const [params] = useSearchParams()
  const { addBooking } = useStore()
  const [form, setForm] = useState({
    bike: findBike(params.get('bike') ?? '')?.slug ?? '',
    dealer: '',
    date: '',
    time: '',
    licence: '',
    name: '',
    email: '',
    phone: '',
    consent: false,
  })
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)
  const [done, setDone] = useState<string>()
  const bike = findBike(form.bike)
  const set = <K extends keyof typeof form>(k: K, v: (typeof form)[K]) => setForm((f) => ({ ...f, [k]: v }))

  async function submit(e: FormEvent) {
    e.preventDefault()
    setFormError(undefined)
    const errs = validateTestRide(form)
    setErrors(errs)
    if (Object.keys(errs).length) {
      const first = Object.keys(errs)[0]
      document.querySelector<HTMLElement>(`[name="${first}"], [data-field="${first}"] input`)?.focus()
      return
    }
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/test-rides', form)
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    const dealer = DEALERS.find((d) => d.id === form.dealer)!
    addBooking({ id: res.data.reference, kind: 'Test ride', title: `${bike!.name} test ride`, date: form.date, time: form.time, place: dealer.name, createdAt: new Date().toISOString() })
    setDone(res.data.reference)
  }

  return (
    <>
      <PageHeader eyebrow="One hour, any model, free" title="Book a" accent="test ride" body="Ride with a dealer rider on roads they know. Bring your licence and boots; helmets and gloves are provided." />
      <div className="container-page grid grid-cols-[minmax(0,1fr)] items-start gap-[6px] lg:grid-cols-[1fr_1.4fr]">
        <Card className="flex flex-col gap-4 p-6 md:p-8 lg:sticky lg:top-6">
          <div className="flex aspect-[10/6] items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
            {bike ? <BikeImage bike={bike} paint={bike.defaultPaint} className="w-[92%]" /> : <p className="px-6 text-center text-muted">Choose a bike to see it here.</p>}
          </div>
          {bike && (
            <div>
              <p className="text-xl font-semibold tracking-tight">{bike.name}</p>
              <p className="text-muted">
                {bike.category}. {bike.a2 ? 'A2 licence or full A.' : 'Full A licence needed.'}
              </p>
            </div>
          )}
        </Card>
        {done ? (
          <BookingDone
            title="Your ride is booked."
            reference={done}
            actions={
              <>
                <ButtonLink to="/account?tab=bookings">See your bookings</ButtonLink>
                <ButtonLink to={`/models/${form.bike}`} variant="outline">
                  Back to the {bike?.name}
                </ButtonLink>
              </>
            }
          >
            {longDate(form.date)} at {form.time}, {DEALERS.find((d) => d.id === form.dealer)?.name}. The dealer will call {form.phone} the day before.
          </BookingDone>
        ) : (
          <Card className="p-6 md:p-8">
            <form onSubmit={submit} noValidate className="grid gap-5 md:grid-cols-2">
              <Field label="Bike" error={errors.bike}>
                {(p) => (
                  <Select {...p} name="bike" value={form.bike} onChange={(e) => set('bike', e.target.value)}>
                    <option value="">Choose a bike</option>
                    {BIKES.map((b) => (
                      <option key={b.slug} value={b.slug}>
                        {b.name}
                      </option>
                    ))}
                  </Select>
                )}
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
              <DateTimeFields date={form.date} time={form.time} onDate={(v) => set('date', v)} onTime={(v) => set('time', v)} errors={errors} />
              <Field label="Licence" error={errors.licence} className="md:col-span-2">
                {(p) => (
                  <Select {...p} name="licence" value={form.licence} onChange={(e) => set('licence', e.target.value)}>
                    <option value="">Choose your licence</option>
                    {LICENCES.map((l) => (
                      <option key={l.value} value={l.value}>
                        {l.label}
                      </option>
                    ))}
                  </Select>
                )}
              </Field>
              <Field label="Full name" error={errors.name}>
                {(p) => <Input {...p} name="name" autoComplete="name" value={form.name} onChange={(e) => set('name', e.target.value)} />}
              </Field>
              <Field label="Phone" error={errors.phone}>
                {(p) => <Input {...p} name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} />}
              </Field>
              <Field label="Email" error={errors.email} className="md:col-span-2">
                {(p) => <Input {...p} name="email" type="email" autoComplete="email" value={form.email} onChange={(e) => set('email', e.target.value)} />}
              </Field>
              <div className="md:col-span-2">
                <Check name="consent" checked={form.consent} onChange={(e) => set('consent', e.target.checked)} label="I will bring my licence and riding boots." aria-invalid={errors.consent ? true : undefined} aria-describedby={errors.consent ? 'consent-error' : undefined} />
                {errors.consent && (
                  <p id="consent-error" role="alert" className="text-sm text-red-ink">
                    {errors.consent}
                  </p>
                )}
              </div>
              {formError && (
                <div className="md:col-span-2">
                  <FormMessage tone="error">{formError}</FormMessage>
                </div>
              )}
              <div className="md:col-span-2">
                <Button type="submit" size="lg" loading={busy} className="w-full sm:w-auto">
                  Book test ride
                </Button>
              </div>
            </form>
          </Card>
        )}
      </div>
    </>
  )
}
