import { useState } from 'react'
import { photoAlt, photoSrc, type PhotoKey } from '../../data/photos'

/**
 * Real photography with responsive WebP sources, lazy loading and a quiet
 * fade-in. `grade` applies a subtle cinematic grade (warm, slightly deeper
 * blacks) so photos from different shoots sit together.
 */
export function Photo({
  k,
  className = '',
  imgClassName = '',
  alt,
  eager = false,
  grade = true,
  sizes = '(min-width: 1024px) 50vw, 100vw',
  decorative = false,
}: {
  k: PhotoKey
  className?: string
  imgClassName?: string
  alt?: string
  eager?: boolean
  grade?: boolean
  sizes?: string
  decorative?: boolean
}) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)
  return (
    // don't add `relative` when the caller positions the frame absolutely (they would conflict)
    <div className={`${/\b(absolute|fixed)\b/.test(className) ? '' : 'relative'} overflow-hidden bg-[#1a100a] ${className}`}>
      {!failed && (
        <img
          src={photoSrc(k)}
          srcSet={`${photoSrc(k, 'sm')} 640w, ${photoSrc(k)} 1280w`}
          sizes={sizes}
          alt={decorative ? '' : (alt ?? photoAlt[k])}
          aria-hidden={decorative || undefined}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
          draggable={false}
          className={`h-full w-full object-cover transition-opacity duration-1000 ${loaded ? 'opacity-100' : 'opacity-0'} ${
            grade ? 'contrast-[1.06] saturate-[1.08]' : ''
          } ${imgClassName}`}
        />
      )}
    </div>
  )
}
