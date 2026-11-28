import { CheckCircle2 } from 'lucide-react'
import type { ReactNode } from 'react'

import { TIME_SLOTS } from '../data'
import { isoDay } from '../lib/format'
import { Field, Input } from './Field'
import { Card, Segmented } from './Primitives'

/** Date input (tomorrow to six months out) plus time-slot pills. */
export function DateTimeFields({ date, time, onDate, onTime, errors, timeLabel = 'Time' }: { date: string; time: string; onDate: (v: string) => void; onTime: (v: string) => void; errors: Record<string, string>; timeLabel?: string }) {
  return (
    <>
      <Field label="Date" error={errors.date} hint="Tuesday to Saturday at most dealers. Closed Sundays.">
        {(p) => <Input {...p} name="date" type="date" min={isoDay(1)} max={isoDay(180)} value={date} onChange={(e) => onDate(e.target.value)} />}
      </Field>
      <div className="flex flex-col gap-1.5" data-field="time">
        <p className="text-sm font-medium" id="time-label">
          {timeLabel}
        </p>
        <Segmented label={timeLabel} options={TIME_SLOTS.map((t) => ({ value: t, label: t }))} value={time} onChange={onTime} />
        {errors.time && (
          <p role="alert" className="text-sm text-red-ink">
            {errors.time}
          </p>
        )}
      </div>
    </>
  )
}

/** Confirmation card shown after a booking form succeeds. */
export function BookingDone({ title, reference, children, actions }: { title: string; reference: string; children: ReactNode; actions: ReactNode }) {
  return (
    <Card className="flex flex-col items-start gap-4 p-6 md:p-10" role="status">
      <CheckCircle2 className="size-10 text-success" strokeWidth={1.5} aria-hidden />
      <h2 className="font-display text-[clamp(1.8rem,1.3rem+1.4vw,2.6rem)]">{title}</h2>
      <p className="text-lg text-muted">
        Reference <span className="font-medium text-ink tabular">{reference}</span>. {children}
      </p>
      <div className="mt-2 flex flex-wrap gap-2">{actions}</div>
    </Card>
  )
}
