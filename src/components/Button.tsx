import { LoaderCircle } from 'lucide-react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link, type LinkProps } from 'react-router'

import { cx } from '../lib/cx'

export type ButtonVariant = 'solid' | 'white' | 'red' | 'outline' | 'ghost'
export type ButtonSize = 'sm' | 'md' | 'lg'
export type Force = 'hover' | 'focus' | 'pressed'

// Every rounded control on the site is a pill. `data-force` pins a state for
// the style guide; the hover classes are mirrored under data-[force=hover].
const base =
  'round relative inline-flex select-none items-center justify-center gap-2 whitespace-nowrap rounded-full font-sans font-normal transition-[background-color,color,border-color,transform,box-shadow] duration-[var(--duration-fast)] ease-[var(--ease-out-soft)] active:scale-[0.97] data-[force=pressed]:scale-[0.97] disabled:pointer-events-none disabled:opacity-45 aria-disabled:pointer-events-none aria-disabled:opacity-45'

const variants: Record<ButtonVariant, string> = {
  solid: 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2 active:bg-black data-[force=pressed]:bg-black',
  white: 'bg-surface text-ink shadow-[var(--shadow-pill)] hover:bg-ink hover:text-white data-[force=hover]:bg-ink data-[force=hover]:text-white active:bg-black',
  red: 'bg-red-ink text-white hover:bg-[#9a0f17] data-[force=hover]:bg-[#9a0f17] active:bg-[#820c13]',
  outline: 'border border-ink/80 text-ink hover:bg-ink hover:text-white data-[force=hover]:bg-ink data-[force=hover]:text-white',
  ghost: 'text-ink hover:bg-ink/6 data-[force=hover]:bg-ink/6 active:bg-ink/10',
}

const sizes: Record<ButtonSize, string> = {
  sm: 'h-10 px-4 text-sm',
  md: 'h-12 px-6 text-[17px]',
  lg: 'h-14 px-8 text-lg',
}

export function buttonClass(variant: ButtonVariant = 'solid', size: ButtonSize = 'md', className?: string) {
  return cx(base, variants[variant], sizes[size], className)
}

type Common = { variant?: ButtonVariant; size?: ButtonSize; icon?: ReactNode; iconRight?: ReactNode; force?: Force }

export function Button({
  variant = 'solid',
  size = 'md',
  loading = false,
  icon,
  iconRight,
  force,
  className,
  children,
  disabled,
  type = 'button',
  ...rest
}: Common & ButtonHTMLAttributes<HTMLButtonElement> & { loading?: boolean }) {
  return (
    <button
      type={type}
      data-force={force}
      className={buttonClass(variant, size, className)}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...rest}
    >
      {loading ? <LoaderCircle className="size-4 animate-spin" aria-hidden /> : icon}
      <span>{children}</span>
      {!loading && iconRight}
    </button>
  )
}

export function ButtonLink({ variant = 'solid', size = 'md', icon, iconRight, force, className, children, ...rest }: Common & LinkProps) {
  return (
    <Link data-force={force} className={buttonClass(variant, size, className)} {...rest}>
      {icon}
      <span>{children}</span>
      {iconRight}
    </Link>
  )
}

/** Round icon-only button. Always pass an aria-label. */
export function IconButton({
  className,
  tone = 'white',
  size = 'md',
  force,
  badge,
  children,
  ...rest
}: ButtonHTMLAttributes<HTMLButtonElement> & {
  tone?: 'white' | 'ink' | 'bare'
  size?: 'sm' | 'md'
  force?: Force
  badge?: number
  'aria-label': string
}) {
  return (
    <button
      type="button"
      data-force={force}
      className={iconClass(tone, size, className)}
      {...rest}
    >
      {children}
      <Badge count={badge} />
    </button>
  )
}

function Badge({ count }: { count?: number }) {
  return count ? (
    <span className="round absolute -top-1 -right-1 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-red-ink px-1 text-[11px] font-medium text-white tabular">
      {count}
    </span>
  ) : null
}

function iconClass(tone: 'white' | 'ink' | 'bare', size: 'sm' | 'md', className?: string) {
  return cx(
        'round relative inline-flex shrink-0 items-center justify-center rounded-full transition-[background-color,color,transform] duration-[var(--duration-fast)] active:scale-95 data-[force=pressed]:scale-95 disabled:pointer-events-none disabled:opacity-40',
        size === 'md' ? 'size-12' : 'size-10',
        tone === 'white' && 'bg-surface text-ink shadow-[var(--shadow-pill)] hover:bg-ink hover:text-white data-[force=hover]:bg-ink data-[force=hover]:text-white',
        tone === 'ink' && 'bg-ink text-white hover:bg-ink-2 data-[force=hover]:bg-ink-2',
        tone === 'bare' && 'text-current hover:bg-ink/8 data-[force=hover]:bg-ink/8',
        className,
      )
}

/** Round icon-only link (e.g. the account button). */
export function IconLink({ className, tone = 'white', size = 'md', badge, children, ...rest }: LinkProps & { tone?: 'white' | 'ink' | 'bare'; size?: 'sm' | 'md'; badge?: number; 'aria-label': string }) {
  return (
    <Link className={iconClass(tone, size, className)} {...rest}>
      {children}
      <Badge count={badge} />
    </Link>
  )
}
