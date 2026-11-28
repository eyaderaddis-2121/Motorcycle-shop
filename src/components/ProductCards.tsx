import { Heart } from 'lucide-react'
import { Link } from 'react-router'

import { PAINTS, type Bike, type Gear } from '../data'
import { cx } from '../lib/cx'
import { money } from '../lib/format'
import { useStore } from '../lib/store'
import { BikeImage, GearImage } from './art/Media'
import { IconButton } from './Button'
import { Badge } from './Primitives'
import { useToast } from './Toast'

export function GarageButton({ slug, paint, className }: { slug: string; paint: string; className?: string }) {
  const { inGarage, toggleGarage } = useStore()
  const toast = useToast()
  const saved = inGarage(slug)
  return (
    <IconButton
      aria-label={saved ? 'Remove from garage' : 'Save to garage'}
      aria-pressed={saved}
      size="sm"
      className={className}
      onClick={(e) => {
        e.preventDefault()
        const added = toggleGarage(slug, paint)
        toast(added ? 'Saved to your garage' : 'Removed from your garage')
      }}
    >
      <Heart className={cx('size-[18px]', saved && 'fill-red-ink text-red-ink')} strokeWidth={1.6} />
    </IconButton>
  )
}

export function BikeCard({ bike, className }: { bike: Bike; className?: string }) {
  return (
    <article className={cx('group relative flex h-full flex-col rounded-[var(--radius-md)] bg-surface p-6', className)}>
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-[15px] text-muted">{bike.category}</p>
          <h3 className="mt-0.5 text-2xl font-semibold tracking-tight">
            <Link to={`/models/${bike.slug}`} className="stretched after:absolute after:inset-0 after:rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-red-ink">
              {bike.name}
            </Link>
          </h3>
        </div>
        {bike.badge && <Badge tone={bike.a2 ? 'success' : 'red'}>{bike.badge}</Badge>}
      </div>
      <div className="relative my-4 flex aspect-[10/6] items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
        <BikeImage bike={bike} paint={bike.defaultPaint} className="w-[92%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:-translate-y-1 group-hover:scale-[1.03]" />
      </div>
      <div className="mt-auto flex items-end justify-between gap-3">
        <div>
          <p className="text-sm text-muted">From</p>
          <p className="text-[22px] leading-tight font-semibold tabular">{money(bike.price)}</p>
        </div>
        <div className="relative z-10 flex items-center gap-1.5">
          <span role="img" className="mr-1 flex -space-x-1.5" aria-label={`${bike.paints.length} colours`}>
            {bike.paints.map((p) => (
              <span key={p} className="round size-4 rounded-full ring-2 ring-surface" style={{ background: PAINTS[p].hex }} />
            ))}
          </span>
          <GarageButton slug={bike.slug} paint={bike.defaultPaint} />
        </div>
      </div>
    </article>
  )
}

export function GearCard({ gear, className }: { gear: Gear; className?: string }) {
  const out = gear.stock <= 0
  return (
    <article className={cx('group relative flex h-full flex-col rounded-[var(--radius-md)] bg-surface p-5', className)}>
      <div className="relative mb-4 flex aspect-square items-center justify-center rounded-[var(--radius-sm)] bg-canvas">
        <GearImage gear={gear} className={cx('w-[72%] transition-transform duration-[var(--duration-slow)] ease-[var(--ease-out-soft)] group-hover:scale-105', out && 'opacity-50')} />
        <div className="absolute top-3 left-3 flex gap-1.5">
          {out ? <Badge tone="neutral">Sold out</Badge> : gear.badge ? <Badge tone="ink">{gear.badge}</Badge> : gear.stock <= 4 ? <Badge tone="warning">Only {gear.stock} left</Badge> : null}
        </div>
      </div>
      <p className="text-sm text-muted">{gear.category}</p>
      <h3 className="mt-0.5 text-[17px] leading-snug font-medium">
        <Link to={`/gear/${gear.slug}`} className="stretched after:absolute after:inset-0 after:rounded-[var(--radius-md)] focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-red-ink">
          {gear.name}
        </Link>
      </h3>
      <p className="mt-auto pt-2 text-lg font-semibold tabular">{money(gear.price)}</p>
    </article>
  )
}
