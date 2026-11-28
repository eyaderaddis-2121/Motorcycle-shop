import { ShoppingBasket, Trash2 } from 'lucide-react'
import { Link } from 'react-router'

import { BIKES, GEAR, SHIPPING } from '../data'
import { cx } from '../lib/cx'
import { money, moneyExact } from '../lib/format'
import { useStore } from '../lib/store'
import type { PricedLine, Totals } from '../shared/pricing'
import { BikeImage, GearImage } from './art/Media'
import { ButtonLink, IconButton } from './Button'
import { Drawer } from './Overlay'
import { EmptyState, QuantityStepper } from './Primitives'

export function LineThumb({ line, className }: { line: PricedLine['line']; className?: string }) {
  if (line.kind === 'bike') {
    const bike = BIKES.find((b) => b.slug === line.slug)!
    return <BikeImage bike={bike} paint={line.paint} className={className} />
  }
  return <GearImage gear={GEAR.find((g) => g.slug === line.slug)!} className={className} />
}

export function CartLines({ compact = false }: { compact?: boolean }) {
  const { summary, setQty, remove, setCartOpen } = useStore()
  return (
    <ul className="flex flex-col divide-y divide-line">
      {summary.lines.map((p) => (
        <li key={p.line.key} className="flex gap-4 py-4 first:pt-0">
          <Link
            to={`/${p.line.kind === 'bike' ? 'models' : 'gear'}/${p.line.slug}`}
            onClick={() => setCartOpen(false)}
            className={cx('flex shrink-0 items-center justify-center rounded-[var(--radius-sm)] bg-canvas', compact ? 'size-20' : 'size-24 sm:size-28')}
            aria-label={`View ${p.name}`}
          >
            <LineThumb line={p.line} className="w-[88%]" />
          </Link>
          <div className="flex min-w-0 flex-1 flex-col gap-2">
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate text-[17px] font-medium">{p.name}</p>
                <p className="text-sm text-muted">{p.detail}</p>
              </div>
              <p className="text-[17px] font-medium tabular">{money(p.total)}</p>
            </div>
            <div className="mt-auto flex items-center justify-between gap-2">
              <QuantityStepper label={`Quantity of ${p.name}`} value={p.line.qty} max={p.maxQty} onChange={(n) => setQty(p.line.key, n)} />
              <IconButton aria-label={`Remove ${p.name}`} tone="bare" size="sm" onClick={() => remove(p.line.key)}>
                <Trash2 className="size-[18px]" strokeWidth={1.6} />
              </IconButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  )
}

export function SummaryRows({ summary, className }: { summary: Pick<Totals, 'subtotal' | 'shipping' | 'tax' | 'total' | 'dueToday' | 'balance'> & { bikeCount?: number; gearSubtotal?: number }; className?: string }) {
  const toFree = summary.gearSubtotal !== undefined && summary.bikeCount === 0 && summary.shipping > 0 ? SHIPPING.freeOver - summary.gearSubtotal : 0
  return (
    <dl className={cx('flex flex-col gap-2 text-[16px]', className)}>
      <Row label="Subtotal" value={moneyExact(summary.subtotal)} />
      <Row label="Delivery" value={summary.shipping ? moneyExact(summary.shipping) : 'Free'} />
      {toFree > 0 && <p className="text-sm text-muted">Add {moneyExact(toFree)} of gear for free delivery.</p>}
      <Row label={`Estimated tax (${Math.round(SHIPPING.taxRate * 100)}%)`} value={moneyExact(summary.tax)} />
      <div className="my-1 h-px bg-line" />
      <Row label="Total" value={moneyExact(summary.total)} strong />
      {summary.balance > 0 && (
        <>
          <Row label="Due today" value={moneyExact(summary.dueToday)} />
          <Row label="Balance at handover" value={moneyExact(summary.balance)} muted />
        </>
      )}
    </dl>
  )
}

function Row({ label, value, strong, muted }: { label: string; value: string; strong?: boolean; muted?: boolean }) {
  return (
    <div className={cx('flex justify-between gap-4', strong && 'text-lg font-semibold', muted && 'text-muted')}>
      <dt>{label}</dt>
      <dd className="tabular">{value}</dd>
    </div>
  )
}

export function CartDrawer() {
  const { cartOpen, setCartOpen, summary } = useStore()
  const empty = summary.lines.length === 0
  return (
    <Drawer
      open={cartOpen}
      onClose={() => setCartOpen(false)}
      title="Your cart"
      description={empty ? undefined : `${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'}`}
      footer={
        empty ? undefined : (
          <div className="flex flex-col gap-4">
            <SummaryRows summary={summary} />
            <div className="grid grid-cols-2 gap-2">
              <ButtonLink to="/cart" variant="outline" onClick={() => setCartOpen(false)}>
                View cart
              </ButtonLink>
              <ButtonLink to="/checkout" onClick={() => setCartOpen(false)}>
                Checkout
              </ButtonLink>
            </div>
          </div>
        )
      }
    >
      {empty ? (
        <EmptyState
          icon={ShoppingBasket}
          title="Your cart is empty"
          body="Configure a bike or pick up a helmet. Everything you add stays here, even after a reload."
          className="bg-canvas"
          action={
            <ButtonLink to="/models" onClick={() => setCartOpen(false)}>
              Browse models
            </ButtonLink>
          }
        />
      ) : (
        <CartLines compact />
      )}
    </Drawer>
  )
}
