import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

import { STORAGE_KEYS } from '../data'
import { lineKey, totals, type CartLine, type LineInput, type Totals } from '../shared/pricing'

// Cart, orders, saved bikes ("garage") and bookings, kept in localStorage so
// a reload or a second tab sees the same state. No account is needed.

export type Order = {
  id: string
  createdAt: string
  lines: CartLine[]
  names: { name: string; detail: string; qty: number; total: number; kind: 'bike' | 'gear'; slug: string; paint?: string }[]
  totals: Pick<Totals, 'subtotal' | 'shipping' | 'tax' | 'total' | 'dueToday' | 'balance'>
  customer: { name: string; email: string; city: string }
  delivery: string
  payment: string
  status: 'Confirmed' | 'Preparing' | 'Ready at dealer'
}

export type GarageItem = { slug: string; paint: string; savedAt: string }

export type Booking = { id: string; kind: 'Test ride' | 'Service' | 'Experience'; title: string; date: string; time?: string; place: string; createdAt: string }

function read<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function write(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* storage full or blocked: keep the in-memory state */
  }
}

function usePersisted<T>(key: string, fallback: T) {
  const [value, setValue] = useState<T>(() => read(key, fallback))
  useEffect(() => write(key, value), [key, value])
  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) setValue(read(key, fallback))
    }
    window.addEventListener('storage', onStorage)
    return () => window.removeEventListener('storage', onStorage)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key])
  return [value, setValue] as const
}

type AddInput = LineInput & { qty?: number }

type StoreValue = {
  cart: CartLine[]
  summary: Totals
  add: (line: AddInput) => void
  setQty: (key: string, qty: number) => void
  remove: (key: string) => void
  clear: () => void
  cartOpen: boolean
  setCartOpen: (open: boolean) => void
  orders: Order[]
  addOrder: (o: Order) => void
  garage: GarageItem[]
  toggleGarage: (slug: string, paint: string) => boolean
  inGarage: (slug: string) => boolean
  bookings: Booking[]
  addBooking: (b: Booking) => void
  cancelBooking: (id: string) => void
}

const StoreContext = createContext<StoreValue | null>(null)

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = usePersisted<CartLine[]>(STORAGE_KEYS.cart, [])
  const [orders, setOrders] = usePersisted<Order[]>(STORAGE_KEYS.orders, [])
  const [garage, setGarage] = usePersisted<GarageItem[]>(STORAGE_KEYS.garage, [])
  const [bookings, setBookings] = usePersisted<Booking[]>(STORAGE_KEYS.bookings, [])
  const [cartOpen, setCartOpen] = useState(false)

  const summary = useMemo(() => totals(cart), [cart])

  const add = useCallback(
    (input: AddInput) => {
      const { qty = 1, ...rest } = input
      const key = lineKey(rest as LineInput)
      setCart((c) => {
        const existing = c.find((l) => l.key === key)
        const max = rest.kind === 'bike' ? 2 : 9
        if (existing) return c.map((l) => (l.key === key ? { ...l, qty: Math.min(max, l.qty + qty) } : l))
        return [...c, { ...rest, key, qty: Math.min(max, qty) } as CartLine]
      })
    },
    [setCart],
  )

  const value: StoreValue = {
    cart,
    summary,
    add,
    setQty: (key, qty) => setCart((c) => c.map((l) => (l.key === key ? { ...l, qty: Math.max(1, qty) } : l))),
    remove: (key) => setCart((c) => c.filter((l) => l.key !== key)),
    clear: () => setCart([]),
    cartOpen,
    setCartOpen,
    orders,
    addOrder: (o) => setOrders((list) => [o, ...list]),
    garage,
    toggleGarage: (slug, paint) => {
      const has = garage.some((g) => g.slug === slug)
      setGarage((list) => (has ? list.filter((g) => g.slug !== slug) : [{ slug, paint, savedAt: new Date().toISOString() }, ...list]))
      return !has
    },
    inGarage: (slug) => garage.some((g) => g.slug === slug),
    bookings,
    addBooking: (b) => setBookings((list) => [b, ...list]),
    cancelBooking: (id) => setBookings((list) => list.filter((b) => b.id !== id)),
  }

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
