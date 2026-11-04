import type { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/cn'

export type IconCircleProps = {
  icon: LucideIcon
  className?: string
  size?: number
}

export function IconCircle({
  icon: Icon,
  className,
  size = 20,
}: IconCircleProps) {
  return (
    <span
      className={cn(
        'inline-flex h-11 w-11 min-h-touch min-w-touch items-center justify-center rounded-pill bg-accent-soft text-accent',
        className,
      )}
      aria-hidden="true"
    >
      <Icon size={size} strokeWidth={2} />
    </span>
  )
}
