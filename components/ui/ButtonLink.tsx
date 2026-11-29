import Link from 'next/link'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import type { ReactNode } from 'react'

type Variant = 'primary' | 'secondary' | 'ink' | 'link'

interface ButtonLinkProps {
  href: string
  children: ReactNode
  variant?: Variant
  className?: string
  track?: string
  arrow?: 'right' | 'up-right' | false
  external?: boolean
  ariaLabel?: string
}

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href)
}

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  track,
  arrow = false,
  external,
  ariaLabel,
}: ButtonLinkProps) {
  const classes =
    variant === 'link'
      ? `btn-link ${className}`
      : `btn btn-${variant} ${className}`

  const content = (
    <>
      <span>{children}</span>
      {arrow === 'right' ? (
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      ) : null}
      {arrow === 'up-right' ? (
        <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      ) : null}
    </>
  )

  const common = {
    className: classes,
    'data-track': track,
    'aria-label': ariaLabel,
  }

  if (isExternal(href) || external) {
    return (
      <a
        href={href}
        {...common}
        {...(external || href.startsWith('http')
          ? { target: '_blank', rel: 'noopener noreferrer' }
          : {})}
      >
        {content}
      </a>
    )
  }

  return (
    <Link href={href} {...common}>
      {content}
    </Link>
  )
}
