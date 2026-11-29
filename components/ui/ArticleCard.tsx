import { ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import type { ArticleContent, Locale } from '@/lib/i18n/types'
import { formatDate } from '@/lib/format'

export function ArticleCard({
  article,
  locale,
  href,
  readMore,
}: {
  article: ArticleContent
  locale: Locale
  href: string
  readMore: string
}) {
  return (
    <article className="card group flex h-full flex-col p-6 sm:p-8">
      <div className="flex flex-wrap items-center gap-3 font-mono text-[10px] uppercase tracking-[0.16em] text-slate">
        <span className="rounded-full border border-line px-2.5 py-1 text-accent-dark">
          {article.category}
        </span>
        <time dateTime={article.date}>{formatDate(article.date, locale)}</time>
        <span aria-hidden="true">·</span>
        <span>{article.readingTime}</span>
      </div>
      <h3 className="mt-6 text-2xl leading-tight text-ink">{article.title}</h3>
      <p className="mt-4 text-sm leading-relaxed text-slate">{article.excerpt}</p>
      <div className="mt-auto pt-7">
        <Link
          href={href}
          className="btn-link"
          data-track="article_read"
        >
          {readMore}
          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </article>
  )
}
