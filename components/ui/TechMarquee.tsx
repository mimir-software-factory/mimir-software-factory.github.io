import Image from 'next/image'
import logos from '@/content/logos.json'

interface Logo {
  file: string
  icon: string
  label: string
}

const items = logos as Logo[]

export function TechMarquee({ label }: { label: string }) {
  return (
    <div className="tech-marquee" role="group" aria-label={label}>
      <div className="tech-marquee-track">
        {[0, 1].map((copy) =>
          items.map((logo) => (
            <div
              key={`${copy}-${logo.file}`}
              className="tech-logo"
              aria-hidden={copy === 1 ? 'true' : undefined}
            >
              <Image
                src={`/brand/logos/${logo.file}.svg`}
                alt={copy === 0 ? logo.label : ''}
                title={copy === 0 ? logo.label : undefined}
                width={32}
                height={32}
                className="h-8 w-auto"
              />
            </div>
          )),
        )}
      </div>
    </div>
  )
}
