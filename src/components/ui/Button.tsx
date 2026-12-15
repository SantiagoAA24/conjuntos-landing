import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { isInternalAppPath } from '@/lib/paths'
import { cn } from '@/lib/cn'

type ButtonVariant = 'primary' | 'secondary' | 'onDark'
type ButtonSize = 'md' | 'lg'

type ButtonSharedProps = {
  variant?: ButtonVariant
  size?: ButtonSize
  className?: string
  children: ReactNode
}

type ButtonAsButton = ButtonSharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonSharedProps> & {
    href?: undefined
  }

type ButtonAsLink = ButtonSharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonSharedProps> & {
    href: string
  }

export type ButtonProps = ButtonAsButton | ButtonAsLink

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    'bg-accent text-on-accent hover:bg-accent-pressed active:bg-accent-pressed',
  secondary:
    'border border-border-strong bg-surface text-ink hover:bg-accent-soft',
  onDark:
    'border border-border-soft bg-surface text-ink hover:bg-accent-soft',
}

const sizeClasses: Record<ButtonSize, string> = {
  md: 'h-12 min-h-touch px-5 text-body font-medium',
  lg: 'h-14 min-h-[56px] px-6 text-body font-medium',
}

export function Button(props: ButtonProps) {
  const {
    variant = 'primary',
    size = 'md',
    className,
    children,
    ...rest
  } = props

  const classes = cn(
    'inline-flex items-center justify-center rounded-button transition-colors',
    'disabled:pointer-events-none disabled:opacity-50',
    variantClasses[variant],
    sizeClasses[size],
    className,
  )

  if ('href' in props && props.href !== undefined) {
    const { href, ...anchorRest } = rest as Omit<
      ButtonAsLink,
      keyof ButtonSharedProps
    >

    if (isInternalAppPath(href)) {
      return (
        <Link to={href} className={classes} {...anchorRest}>
          {children}
        </Link>
      )
    }

    return (
      <a href={href} className={classes} {...anchorRest}>
        {children}
      </a>
    )
  }

  const buttonRest = rest as Omit<ButtonAsButton, keyof ButtonSharedProps>

  return (
    <button type="button" className={classes} {...buttonRest}>
      {children}
    </button>
  )
}
