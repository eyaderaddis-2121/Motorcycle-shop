import { CalendarDays, MapPin, Users } from 'lucide-react'
import { useState, type FormEvent } from 'react'

import { Button } from '../components/Button'
import { Field, FormMessage, Input } from '../components/Field'
import { NewsletterForm } from '../components/NewsletterForm'
import { Modal } from '../components/Overlay'
import { Badge, Card, PageHeader, QuantityStepper } from '../components/Primitives'
import { useToast } from '../components/Toast'
import { EXPERIENCES, PHOTOS, type Experience } from '../data'
import { postJson } from '../lib/api'
import { longDate, money } from '../lib/format'
import { useStore } from '../lib/store'
import { useDocumentTitle } from '../lib/useDocumentTitle'
import { validateExperience, type FieldErrors } from '../shared/validation'

export function ExperiencePage() {
  useDocumentTitle('Experience')
  const [booking, setBooking] = useState<Experience | null>(null)
  return (
    <>
      <PageHeader eyebrow="Academy, tours and track days" title="Ride with" accent="us" body="Small groups, real instructors and the whole range to borrow. Every event includes a bike if you need one." />
      <div className="container-page">
        <Card className="on-dark relative isolate mb-[6px] overflow-hidden bg-ink p-8 text-white md:min-h-[440px] md:p-12">
          <div className="relative z-10 max-w-lg">
            <Badge tone="red">Riding Academy</Badge>
            <h2 className="font-display mt-4 text-[clamp(2rem,1.4rem+1.8vw,3rem)]">Better riders enjoy it more.</h2>
            <p className="mt-3 text-[17px] text-white/75">Level one covers body position, braking and lines. Level two goes on track. Both are taught on our bikes, one instructor to four riders.</p>
          </div>
          {PHOTOS.scenes.experience && <img src={PHOTOS.scenes.experience.src} alt={PHOTOS.scenes.experience.alt} className="absolute inset-0 size-full object-cover" />}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-r from-ink via-ink/75 to-transparent" />
        </Card>
        <ul className="grid gap-[6px] md:grid-cols-2">
          {EXPERIENCES.map((e) => {
            const full = e.seats <= 0
            return (
              <li key={e.slug}>
                <Card className="flex h-full flex-col gap-4 p-6 md:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <Badge tone={e.kind === 'Track day' ? 'red' : e.kind === 'Tour' ? 'ink' : 'neutral'}>{e.kind}</Badge>
                    {full ? <Badge tone="neutral">Fully booked</Badge> : e.seats <= 3 ? <Badge tone="warning">{e.seats} {e.seats === 1 ? 'seat' : 'seats'} left</Badge> : null}
                  </div>
                  <h2 className="text-2xl font-semibold tracking-tight">{e.name}</h2>
                  <p className="text-muted">{e.body}</p>
                  <ul className="flex flex-wrap gap-x-5 gap-y-1 text-[15px] text-ink-2">
                    <li className="flex items-center gap-1.5">
                      <CalendarDays className="size-4" aria-hidden /> {longDate(e.date)}, {e.length}
                    </li>
                    <li className="flex items-center gap-1.5">
                      <MapPin className="size-4" aria-hidden /> {e.place}
                    </li>
                    {!full && (
                      <li className="flex items-center gap-1.5">
                        <Users className="size-4" aria-hidden /> {e.seats} seats
                      </li>
                    )}
                  </ul>
                  <div className="mt-auto flex items-center justify-between gap-4 pt-2">
                    <p className="text-2xl font-semibold tabular">
                      {money(e.price)} <span className="text-[15px] font-normal text-muted">per rider</span>
                    </p>
                    <Button disabled={full} onClick={() => setBooking(e)} aria-label={full ? `${e.name} is fully booked` : `Book ${e.name}`}>
                      {full ? 'Fully booked' : 'Book a place'}
                    </Button>
                  </div>
                </Card>
              </li>
            )
          })}
        </ul>
        <Card className="on-dark mt-16 flex flex-col gap-6 bg-ink p-8 text-white md:flex-row md:items-center md:justify-between md:p-12">
          <div className="max-w-md">
            <h2 className="text-2xl font-semibold tracking-tight">New dates every season</h2>
            <p className="mt-2 text-white/75">Events sell out within days. Owners on the list hear first.</p>
          </div>
          <NewsletterForm id="events-newsletter" />
        </Card>
      </div>
      <BookExperience experience={booking} onClose={() => setBooking(null)} />
    </>
  )
}

function BookExperience({ experience, onClose }: { experience: Experience | null; onClose: () => void }) {
  const { addBooking } = useStore()
  const toast = useToast()
  const [riders, setRiders] = useState(1)
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [errors, setErrors] = useState<FieldErrors>({})
  const [formError, setFormError] = useState<string>()
  const [busy, setBusy] = useState(false)

  function close() {
    setErrors({})
    setFormError(undefined)
    setRiders(1)
    onClose()
  }

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!experience) return
    const body = { experience: experience.slug, riders, name, email }
    const errs = validateExperience(body)
    setErrors(errs)
    if (Object.keys(errs).length) return
    setBusy(true)
    const res = await postJson<{ reference: string }>('/api/experiences', body)
    setBusy(false)
    if (!res.ok) {
      setFormError(res.error)
      if (res.fieldErrors) setErrors(res.fieldErrors)
      return
    }
    addBooking({ id: res.data.reference, kind: 'Experience', title: `${experience.name}, ${riders} ${riders === 1 ? 'rider' : 'riders'}`, date: experience.date, place: experience.place, createdAt: new Date().toISOString() })
    toast(`Booked: ${experience.name}`)
    close()
  }

  return (
    <Modal open={!!experience} onClose={close} title={experience ? experience.name : ''} description={experience ? `${longDate(experience.date)}, ${experience.place}` : undefined}>
      {experience && (
        <form onSubmit={submit} noValidate className="flex flex-col gap-5">
          <div className="flex items-center justify-between gap-4">
            <span className="text-sm font-medium" id="riders-label">
              Riders
            </span>
            <QuantityStepper label="Riders" value={riders} onChange={setRiders} max={Math.min(4, experience.seats)} />
          </div>
          {errors.riders && <FormMessage tone="error">{errors.riders}</FormMessage>}
          <Field label="Full name" error={errors.name}>
            {(p) => <Input {...p} data-autofocus autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />}
          </Field>
          <Field label="Email" error={errors.email}>
            {(p) => <Input {...p} type="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />}
          </Field>
          {formError && <FormMessage tone="error">{formError}</FormMessage>}
          <div className="flex items-center justify-between gap-4 border-t border-line pt-5">
            <p className="text-xl font-semibold tabular">{money(experience.price * riders)}</p>
            <Button type="submit" loading={busy}>
              Confirm booking
            </Button>
          </div>
        </form>
      )}
    </Modal>
  )
}
