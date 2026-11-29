import { CalendarDays, Clock } from 'lucide-react'
import type { SiteContent } from '@/lib/i18n/types'
import { calLink } from '@/lib/site'

export function BookingCard({ content }: { content: SiteContent }) {
  const href = calLink || '#contact-form'
  const external = Boolean(calLink)

  return (
    <div className="rounded-xl border border-line bg-paper p-6">
      <div className="flex items-start gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-accent/10 text-accent-dark">
          <CalendarDays className="h-5 w-5" aria-hidden="true" />
        </span>
        <div>
          <h3 className="text-xl text-ink">{content.contact.bookingTitle}</h3>
          <p className="mt-2 text-sm leading-relaxed text-slate">
            {content.contact.bookingBody}
          </p>
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="btn btn-secondary mt-5"
            data-track="booking_click"
          >
            <Clock className="h-4 w-4" aria-hidden="true" />
            {content.contact.bookingCta}
          </a>
          <p className="mt-2 text-xs text-slate">
            {content.contact.responseValue} · {content.footer.location}
          </p>
        </div>
      </div>
    </div>
  )
}
