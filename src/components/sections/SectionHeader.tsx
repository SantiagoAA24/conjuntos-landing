import { cn } from '@/lib/cn'

export type SectionHeaderProps = {
  id: string
  eyebrow?: string
  title: string
  description?: string
  className?: string
}

export function SectionHeader({
  id,
  eyebrow,
  title,
  description,
  className,
}: SectionHeaderProps) {
  return (
    <header className={cn('max-w-[720px] space-y-3', className)}>
      {eyebrow ? (
        <p className="text-small font-bold text-accent-pressed">{eyebrow}</p>
      ) : null}
      <h2 id={id} className="text-h2-mobile md:text-h2 text-ink">
        {title}
      </h2>
      {description ? (
        <p className="text-lead text-ink-muted">{description}</p>
      ) : null}
    </header>
  )
}
