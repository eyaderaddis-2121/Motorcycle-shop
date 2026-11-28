import { Check as CheckIcon, Minus, Plus, type LucideIcon } from 'lucide-react'
import { useId, type ReactNode } from 'react'

import type { Paint } from '../data'
import { luminance } from '../lib/color'
import { cx } from '../lib/cx'
import type { Force } from './Button'

// ---------------------------------------------------------------------------
// Card: the white panel the home bento and every page are built from.

export function Card({ as: As = 'div', className, children, ...rest }: { as?: 'div' | 'section' | 'article' | 'aside' | 'li'; className?: string; children: ReactNode } & React.HTMLAttributes<HTMLElement>) {
  return (
    <As className={cx('rounded-[var(--radius-md)]', !/(^|\s)bg-/.test(className ?? '') && 'bg-surface', className)} {...rest}>
      {children}
    </As>
  )
}

// ---------------------------------------------------------------------------

export type BadgeTone = 'neutral' | 'ink' | 'red' | 'success' | 'warning'

export function Badge({ tone = 'neutral', children, className }: { tone?: BadgeTone; children: ReactNode; className?: string }) {
  return (
    <span
      className={cx(
        'round inline-flex h-7 items-center gap-1 rounded-full px-3 text-[13px] font-medium whitespace-nowrap',
        tone === 'neutral' && 'bg-canvas text-ink',
        tone === 'ink' && 'bg-ink text-white',
        tone === 'red' && 'bg-red-soft text-red-ink',
        tone === 'success' && 'bg-success-soft text-success',
        tone === 'warning' && 'bg-warning-soft text-warning',
        className,
      )}
    >
      {children}
    </span>
  )
}

/** A toggleable filter pill. */
export function Chip({ selected, children, force, className, ...rest }: { selected?: boolean; force?: Force } & React.ButtonHTMLAttributes<HTMLButtonElement>) {
  return (
    <button
      type="button"
      aria-pressed={selected}
      data-force={force}
      className={cx(
        'round inline-flex h-11 items-center gap-2 rounded-full px-5 text-[15px] whitespace-nowrap transition-colors duration-[var(--duration-fast)] disabled:pointer-events-none disabled:opacity-45',
        selected ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-ink/8 data-[force=hover]:bg-ink/8',
        className,
      )}
      {...rest}
    >
      {children}
    </button>
  )
}

/** Radio-like set of pills (sizes, sort order, delivery). */
export function Segmented<T extends string>({
  label,
  options,
  value,
  onChange,
  className,
  disabledOptions = [],
}: {
  label: string
  options: { value: T; label: ReactNode }[]
  value: T
  onChange: (v: T) => void
  className?: string
  disabledOptions?: T[]
}) {
  const name = useId()
  return (
    <div role="radiogroup" aria-label={label} className={cx('flex flex-wrap gap-2', className)}>
      {options.map((o) => {
        const disabled = disabledOptions.includes(o.value)
        return (
          <label
            key={o.value}
            className={cx(
              'round relative inline-flex h-11 min-w-12 items-center justify-center rounded-full border px-4 text-[15px] transition-colors has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-red-ink',
              value === o.value ? 'border-ink bg-ink text-white' : 'border-line-strong bg-surface text-ink hover:border-ink',
              disabled && 'pointer-events-none opacity-40 line-through',
            )}
          >
            <input type="radio" name={name} className="sr-only" checked={value === o.value} disabled={disabled} onChange={() => onChange(o.value)} />
            {o.label}
          </label>
        )
      })}
    </div>
  )
}

export function QuantityStepper({ value, onChange, min = 1, max = 9, label }: { value: number; onChange: (n: number) => void; min?: number; max?: number; label: string }) {
  return (
    <div className="round inline-flex h-11 items-center rounded-full border border-line-strong bg-surface" role="group" aria-label={label}>
      <button type="button" className="round inline-flex size-11 items-center justify-center rounded-full hover:bg-ink/6 disabled:opacity-35" onClick={() => onChange(value - 1)} disabled={value <= min} aria-label="Decrease quantity">
        <Minus className="size-4" />
      </button>
      <span className="w-7 text-center tabular" aria-live="polite">
        {value}
      </span>
      <button type="button" className="round inline-flex size-11 items-center justify-center rounded-full hover:bg-ink/6 disabled:opacity-35" onClick={() => onChange(value + 1)} disabled={value >= max} aria-label="Increase quantity">
        <Plus className="size-4" />
      </button>
    </div>
  )
}

/** Paint picker: round swatches in a radio group, tick on the chosen one. */
export function SwatchPicker({
  paints,
  value,
  onChange,
  direction = 'row',
  label = 'Colour',
  size = 'md',
}: {
  paints: Paint[]
  value: string
  onChange: (id: string) => void
  direction?: 'row' | 'column'
  label?: string
  size?: 'sm' | 'md'
}) {
  const name = useId()
  return (
    <div role="radiogroup" aria-label={label} className={cx('flex', size === 'sm' ? 'gap-1' : 'gap-2.5', direction === 'column' ? 'flex-col' : 'flex-wrap')}>
      {paints.map((p) => {
        const selected = value === p.id
        const light = luminance(p.hex) > 0.45
        return (
          <label key={p.id} className={cx(
              'round group relative inline-flex items-center justify-center rounded-full has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-1 has-[:focus-visible]:outline-red-ink',
              size === 'sm' ? 'size-10 lg:size-9' : 'size-11',
            )}
            title={p.name}
          >
            <input type="radio" name={name} className="sr-only" checked={selected} onChange={() => onChange(p.id)} aria-label={`${p.name}${p.price ? `, plus $${p.price}` : ''}`} />
            <span
              className={cx(
                'round inline-flex items-center justify-center rounded-full transition-transform duration-[var(--duration-fast)] group-hover:scale-110',
                size === 'sm' ? 'size-8 lg:size-[30px]' : 'size-9',
                selected && 'ring-2 ring-ink ring-offset-2 ring-offset-surface',
                light && 'shadow-[inset_0_0_0_1px_rgb(0_0_0/0.12)]',
              )}
              style={{ background: `radial-gradient(circle at 35% 30%, rgb(255 255 255 / 0.35), transparent 55%), ${p.hex}` }}
            >
              {selected && <CheckIcon className={cx('size-4', light ? 'text-ink' : 'text-white')} strokeWidth={2.5} aria-hidden />}
            </span>
          </label>
        )
      })}
    </div>
  )
}

/** One cell of the spec grid: icon, value, label. */
export function SpecTile({ icon: Icon, value, label, className }: { icon: LucideIcon; value: string; label: string; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center justify-center rounded-[var(--radius-md)] bg-surface px-3 py-5 text-center', className)}>
      <Icon className="mb-2.5 size-[22px] text-ink" strokeWidth={1.5} aria-hidden />
      <p className="text-[19px] leading-tight font-semibold tracking-tight">{value}</p>
      <p className="mt-0.5 text-[13px] text-muted">{label}</p>
    </div>
  )
}

export function Skeleton({ className }: { className?: string }) {
  return <div className={cx('skeleton rounded-[var(--radius-sm)]', className)} aria-hidden />
}

export function EmptyState({ icon: Icon, title, body, action, className }: { icon: LucideIcon; title: string; body: ReactNode; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex flex-col items-center rounded-[var(--radius-md)] px-6 py-16 text-center', !/(^|\s)bg-/.test(className ?? '') && 'bg-surface', className)}>
      <span className="round mb-5 inline-flex size-16 items-center justify-center rounded-full bg-canvas text-ink">
        <Icon className="size-7" strokeWidth={1.4} aria-hidden />
      </span>
      <h2 className="text-2xl font-semibold tracking-tight">{title}</h2>
      <p className="mt-2 max-w-sm text-[16px] text-muted">{body}</p>
      {action && <div className="mt-7">{action}</div>}
    </div>
  )
}

export function PageHeader({ eyebrow, title, accent, body, children }: { eyebrow?: string; title: string; accent?: string; body?: ReactNode; children?: ReactNode }) {
  return (
    <header className="container-page flex flex-col gap-6 pt-6 pb-8 md:flex-row md:items-end md:justify-between md:pt-10 md:pb-10">
      <div className="max-w-2xl">
        {eyebrow && <p className="mb-3 text-[15px] text-muted">{eyebrow}</p>}
        <h1 className="font-display text-[clamp(2.4rem,1.6rem+2.6vw,4rem)]">
          {title} {accent && <span className="text-red-ink">{accent}</span>}
        </h1>
        {body && <p className="mt-3 text-lg text-muted">{body}</p>}
      </div>
      {children}
    </header>
  )
}

/** Numbered progress for multi-step flows (checkout). */
export function Steps({ steps, current }: { steps: string[]; current: number }) {
  return (
    <ol className="flex flex-wrap items-center gap-2" aria-label="Progress">
      {steps.map((s, i) => (
        <li key={s} className="flex items-center gap-2" aria-current={i === current ? 'step' : undefined}>
          <span
            className={cx(
              'round inline-flex size-8 items-center justify-center rounded-full text-sm font-medium',
              i < current ? 'bg-ink text-white' : i === current ? 'bg-red-ink text-white' : 'bg-surface text-muted',
            )}
          >
            {i < current ? <CheckIcon className="size-4" aria-hidden /> : i + 1}
          </span>
          <span className={cx('text-[15px]', i === current ? 'text-ink' : 'text-muted')}>{s}</span>
          {i < steps.length - 1 && <span className="mx-1 h-px w-6 bg-line-strong" aria-hidden />}
        </li>
      ))}
    </ol>
  )
}

/** Native <details> accordion, styled. */
export function Accordion({ items }: { items: { q: string; a: ReactNode }[] }) {
  return (
    <div className="divide-y divide-line rounded-[var(--radius-md)] bg-surface">
      {items.map((it) => (
        <details key={it.q} className="group px-6">
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] font-medium [&::-webkit-details-marker]:hidden">
            {it.q}
            <Plus className="size-5 shrink-0 transition-transform duration-[var(--duration-base)] group-open:rotate-45" aria-hidden />
          </summary>
          <div className="pb-5 text-[16px] text-muted">{it.a}</div>
        </details>
      ))}
    </div>
  )
}

export function Price({ value, className, prefixClass }: { value: number; className?: string; prefixClass?: string }) {
  const parts = new Intl.NumberFormat('en-US', { minimumFractionDigits: value % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(value)
  return (
    <span className={cx('tabular', className)}>
      <span className={prefixClass}>$</span>
      {parts}
    </span>
  )
}
