import type { HTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type PillVariant = 'neutral' | 'accent' | 'warning'

export type PillProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: PillVariant
  children: ReactNode
}

const variantClasses: Record<PillVariant, string> = {
  neutral: 'bg-border-soft text-ink',
  accent: 'bg-accent-soft text-accent-pressed',
  warning: 'bg-warning-bg text-warning-ink',
}

export function Pill({
  variant = 'neutral',
  className,
  children,
  ...rest
}: PillProps) {
  return (
    <span
      className={cn(
        'inline-flex min-h-touch items-center justify-center rounded-pill px-3 text-small font-bold',
        variantClasses[variant],
        className,
      )}
      {...rest}
    >
      {children}
    </span>
  )
}
