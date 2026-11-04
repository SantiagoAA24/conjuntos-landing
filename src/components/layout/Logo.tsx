import { Building2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { site } from '@/content/site'
import { cn } from '@/lib/cn'

type LogoProps = {
  className?: string
  tone?: 'default' | 'onDark'
}

export function Logo({ className, tone = 'default' }: LogoProps) {
  return (
    <Link
      to="/"
      className={cn(
        'inline-flex min-h-touch items-center gap-3 no-underline',
        tone === 'onDark' ? 'text-on-accent' : 'text-ink',
        className,
      )}
      aria-label={site.nombre}
    >
      <span
        className="flex size-10 shrink-0 items-center justify-center rounded-sm bg-accent text-on-accent"
        aria-hidden="true"
      >
        <Building2 className="size-5" strokeWidth={2} />
      </span>
      <span className="text-body font-bold">{site.nombre}</span>
    </Link>
  )
}
