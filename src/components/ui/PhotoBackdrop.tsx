import { useState } from 'react'
import type { PhotoKey } from '../../data/photos'
import { Photo } from './Photo'

/**
 * Full-bleed real photography that cross-fades when the subject changes,
 * with a slow cinematic push-in. Used behind the 3D jar so the jar always
 * sits in front of the real spice.
 */
export function PhotoBackdrop({
  k,
  className = '',
  dim = 0.55,
  blur = 2,
  vignette = true,
}: {
  k: PhotoKey
  className?: string
  /** 0 = black, 1 = full brightness */
  dim?: number
  blur?: number
  vignette?: boolean
}) {
  const [layers, setLayers] = useState<{ k: PhotoKey; id: number }[]>([{ k, id: 0 }])

  // derive the new layer during render when the subject changes (keeps the previous one to cross-fade from)
  const top = layers[layers.length - 1]
  if (top.k !== k) setLayers([top, { k, id: top.id + 1 }])

  return (
    <div aria-hidden className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}>
      {layers.map((l, i) => (
        <Photo
          key={l.id}
          k={l.k}
          decorative
          className={`absolute inset-0 !bg-transparent transition-opacity duration-[1400ms] ${i === layers.length - 1 ? 'opacity-100' : 'opacity-0'}`}
          imgClassName="animate-[kenburns_22s_ease-in-out_infinite_alternate]"
          sizes="(min-width: 1024px) 55vw, 100vw"
        />
      ))}
      <div className="absolute inset-0" style={{ backdropFilter: blur ? `blur(${blur}px)` : undefined, background: `rgba(10,6,4,${1 - dim})` }} />
      {vignette && <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_35%,rgba(8,5,3,0.8))]" />}
    </div>
  )
}
