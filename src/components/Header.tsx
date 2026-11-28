import { Menu, ShoppingBasket, UserRound } from 'lucide-react'
import { useEffect, useState } from 'react'
import { NavLink, useLocation } from 'react-router'

import { cx } from '../lib/cx'
import { useStore } from '../lib/store'
import { Logo } from './art/Logo'
import { ButtonLink, IconButton, IconLink } from './Button'
import { Modal } from './Overlay'

export const NAV = [
  { to: '/models', label: 'Models' },
  { to: '/services', label: 'Services' },
  { to: '/experience', label: 'Experience' },
  { to: '/gear', label: 'Gear' },
]

export function NavPill({ to, label, className, force }: { to: string; label: string; className?: string; force?: 'hover' | 'focus' }) {
  return (
    <NavLink
      to={to}
      data-force={force}
      className={({ isActive }) =>
        cx(
          'round inline-flex h-[50px] min-w-[132px] items-center justify-center rounded-full px-6 text-[17px] transition-colors duration-[var(--duration-fast)]',
          isActive ? 'bg-ink text-white' : 'bg-surface text-ink hover:bg-ink/8 data-[force=hover]:bg-ink/8',
          className,
        )
      }
    >
      {label}
    </NavLink>
  )
}

export function Header() {
  const { summary, setCartOpen } = useStore()
  const [menu, setMenu] = useState(false)
  const { pathname } = useLocation()
  useEffect(() => setMenu(false), [pathname])

  return (
    <header className="container-page relative z-30 flex h-[96px] items-center justify-between gap-4 md:h-[110px]">
      <Logo />
      <nav aria-label="Main" className="absolute left-1/2 hidden -translate-x-1/2 items-center gap-2.5 lg:flex">
        {NAV.map((n) => (
          <NavPill key={n.to} {...n} />
        ))}
      </nav>
      <div className="flex items-center gap-2.5">
        <IconButton aria-label={`Cart, ${summary.itemCount} ${summary.itemCount === 1 ? 'item' : 'items'}`} badge={summary.itemCount} onClick={() => setCartOpen(true)}>
          <ShoppingBasket className="size-[22px]" strokeWidth={1.5} />
        </IconButton>
        <IconLink to="/account" aria-label="Your account and orders">
          <UserRound className="size-[22px]" strokeWidth={1.5} />
        </IconLink>
        <ButtonLink to="/models" className="hidden h-[50px] min-w-[128px] sm:inline-flex">
          Order
        </ButtonLink>
        <IconButton aria-label="Open menu" tone="ink" className="lg:hidden" onClick={() => setMenu(true)} aria-expanded={menu}>
          <Menu className="size-5" />
        </IconButton>
      </div>
      <Modal open={menu} onClose={() => setMenu(false)} title="Menu">
        <nav aria-label="Mobile" className="flex flex-col gap-2 pb-2">
          {[{ to: '/', label: 'Home' }, ...NAV, { to: '/test-ride', label: 'Book a test ride' }, { to: '/account', label: 'Your account' }].map((n) => (
            <NavPill key={n.to} {...n} className="h-14 justify-start border border-line text-lg" />
          ))}
          <ButtonLink to="/models" size="lg" className="mt-2">
            Order a bike
          </ButtonLink>
        </nav>
      </Modal>
    </header>
  )
}
