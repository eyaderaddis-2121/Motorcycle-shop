import { BIKES, GEAR, PAINTS, SHIPPING } from '../data'

// Cart pricing shared by the pages and the Worker, so the Worker can reprice
// an order from the catalogue instead of trusting the browser.

export type CartLine =
  | { key: string; kind: 'bike'; slug: string; qty: number; paint: string; packs: string[] }
  | { key: string; kind: 'gear'; slug: string; qty: number; size?: string }

/** A cart line before it has a key and quantity (Omit that keeps the union). */
export type LineInput = CartLine extends infer L ? (L extends CartLine ? Omit<L, 'key' | 'qty'> : never) : never

export const BIKE_DEPOSIT = 500
export const MAX_BIKES_PER_LINE = 2

export function lineKey(line: LineInput) {
  return line.kind === 'bike' ? `bike:${line.slug}:${line.paint}:${[...line.packs].sort().join('+')}` : `gear:${line.slug}:${line.size ?? ''}`
}

export type PricedLine = { line: CartLine; name: string; detail: string; unit: number; total: number; maxQty: number }

/** Prices one line from the catalogue; null when it no longer exists. */
export function priceLine(line: CartLine): PricedLine | null {
  if (line.kind === 'bike') {
    const bike = BIKES.find((b) => b.slug === line.slug)
    const paint = PAINTS[line.paint]
    if (!bike || !paint || !bike.paints.includes(line.paint)) return null
    const packs = line.packs.map((id) => bike.packs.find((p) => p.id === id))
    if (packs.some((p) => !p)) return null
    const unit = bike.price + paint.price + packs.reduce((s, p) => s + (p?.price ?? 0), 0)
    const detail = [paint.name, ...packs.map((p) => p!.name)].join(', ')
    return { line, name: bike.name, detail, unit, total: unit * line.qty, maxQty: MAX_BIKES_PER_LINE }
  }
  const gear = GEAR.find((g) => g.slug === line.slug)
  if (!gear || gear.stock <= 0) return null
  if (gear.sizes && (!line.size || !gear.sizes.includes(line.size))) return null
  return { line, name: gear.name, detail: line.size ? `Size ${line.size}` : gear.category, unit: gear.price, total: gear.price * line.qty, maxQty: Math.min(9, gear.stock) }
}

export type Totals = {
  lines: PricedLine[]
  subtotal: number
  bikeSubtotal: number
  gearSubtotal: number
  shipping: number
  tax: number
  total: number
  dueToday: number
  balance: number
  bikeCount: number
  itemCount: number
}

const round = (n: number) => Math.round(n * 100) / 100

export function totals(lines: CartLine[]): Totals {
  const priced = lines.map(priceLine).filter((l): l is PricedLine => !!l)
  const bikeLines = priced.filter((p) => p.line.kind === 'bike')
  const gearLines = priced.filter((p) => p.line.kind === 'gear')
  const bikeSubtotal = bikeLines.reduce((s, p) => s + p.total, 0)
  const gearSubtotal = gearLines.reduce((s, p) => s + p.total, 0)
  const bikeCount = bikeLines.reduce((s, p) => s + p.line.qty, 0)
  const shipping = gearLines.length === 0 || bikeCount > 0 || gearSubtotal >= SHIPPING.freeOver ? 0 : SHIPPING.gear
  const tax = round((bikeSubtotal + gearSubtotal) * SHIPPING.taxRate)
  const total = round(bikeSubtotal + gearSubtotal + shipping + tax)
  const dueToday = round(gearSubtotal * (1 + SHIPPING.taxRate) + shipping + BIKE_DEPOSIT * bikeCount)
  return {
    lines: priced,
    subtotal: round(bikeSubtotal + gearSubtotal),
    bikeSubtotal,
    gearSubtotal: round(gearSubtotal),
    shipping,
    tax,
    total,
    dueToday,
    balance: round(total - dueToday),
    bikeCount,
    itemCount: priced.reduce((s, p) => s + p.line.qty, 0),
  }
}
