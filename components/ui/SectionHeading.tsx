interface SectionHeadingProps {
  eyebrow?: string
  title: string
  intro?: string
  align?: 'left' | 'center'
  tone?: 'light' | 'dark'
  className?: string
}

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = 'left',
  tone = 'light',
  className = '',
}: SectionHeadingProps) {
  const isCenter = align === 'center'
  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow ? (
        <p
          className={`eyebrow ${
            tone === 'dark' ? 'text-accent-light' : 'text-accent-dark'
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`mt-4 text-3xl sm:text-4xl lg:text-5xl ${
          tone === 'dark' ? 'text-bone' : 'text-ink'
        }`}
      >
        {title}
      </h2>
      {intro ? (
        <p
          className={`mt-5 text-base leading-relaxed sm:text-lg ${
            tone === 'dark' ? 'text-bone/70' : 'text-slate'
          }`}
        >
          {intro}
        </p>
      ) : null}
    </div>
  )
}
