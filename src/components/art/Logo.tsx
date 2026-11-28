import { Link } from 'react-router'

import { SITE } from '../../data'
import { cx } from '../../lib/cx'

/** The Ironvale mark: a slanted I and V cut from one red block. */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 56 40" className={className} aria-hidden>
      <path d="M7 2h9L9 38H0z" fill="#e4252f" />
      <path d="M20 2h9l3 21L44 2h10L34 38h-9z" fill="#e4252f" />
      <path d="M20 2h9l1.2 8.4L24.6 18z" fill="#b3121b" />
    </svg>
  )
}

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" className={cx('inline-flex min-h-12 items-center gap-2.5 rounded-[var(--radius-sm)]', className)} aria-label={`${SITE.name} home`}>
      <LogoMark className="h-10 w-14" />
    </Link>
  )
}
