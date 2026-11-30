import fs from 'node:fs'
import path from 'node:path'
import Image from 'next/image'

const candidates = ['profile.webp', 'profile.jpg', 'profile.jpeg', 'profile.png']

function findPhoto(): string | null {
  for (const file of candidates) {
    try {
      if (fs.existsSync(path.join(process.cwd(), 'public/founder', file))) {
        return `/founder/${file}`
      }
    } catch {
      // Filesystem access is unavailable; fall back to the monogram.
    }
  }
  return null
}

/**
 * Renders the founder photo when `public/founder/profile.{webp,jpg,jpeg,png}`
 * exists, otherwise a monogram. Keeping the fallback means the site builds and
 * looks complete before the photo is added.
 */
export function FounderAvatar({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'lg'
  className?: string
}) {
  const photo = findPhoto()
  const box =
    size === 'lg'
      ? 'h-24 w-24 text-4xl'
      : 'h-20 w-20 text-3xl'

  if (photo) {
    return (
      <Image
        src={photo}
        alt="Leandro Alves"
        width={320}
        height={320}
        className={`${box} shrink-0 rounded-full border border-accent/40 object-cover ${className}`}
      />
    )
  }

  return (
    <div
      className={`${box} flex shrink-0 items-center justify-center rounded-full border border-accent/40 bg-accent/10 font-display text-accent-light ${className}`}
      aria-hidden="true"
    >
      LA
    </div>
  )
}
