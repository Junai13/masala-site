import { PageHeader } from '../components/ui/PageHeader'
import { Photo } from '../components/ui/Photo'
import { photoCredits } from '../data/photoCredits'
import { photoAlt, type PhotoKey } from '../data/photos'
import { useDocumentTitle } from '../lib/useDocumentTitle'

/** Attribution for the photography used on the site (required by CC BY / CC BY-SA). */
export default function CreditsPage() {
  useDocumentTitle('Photo credits')
  const entries = Object.entries(photoCredits) as [PhotoKey, (typeof photoCredits)[PhotoKey]][]
  return (
    <div className="relative z-20 min-h-svh bg-coal">
      <PageHeader
        eyebrow="Photo credits"
        title={[<span key="a">With thanks to</span>, <span key="b" className="italic gold-text">the photographers.</span>]}
        intro="Spice and food photography on this site comes from Wikimedia Commons under the licences listed below."
      />
      <section className="px-5 pb-28 sm:px-8 lg:px-12">
        <ul className="mx-auto grid max-w-[1600px] grid-cols-[minmax(0,1fr)] gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {entries.map(([k, c]) => (
            <li key={k} className="flex gap-4 border-t border-cream/10 pt-5">
              <Photo k={k} alt={photoAlt[k]} sizes="96px" className="h-20 w-20 shrink-0 rounded-sm" />
              <div className="min-w-0 text-sm">
                <a href={c.source} target="_blank" rel="noreferrer" className="block truncate text-cream hover:text-gold-soft">
                  {c.title}
                </a>
                <p className="mt-1 truncate text-cream/55">by {c.artist}</p>
                <p className="mt-1 text-xs text-cream/45">
                  {c.licenseUrl ? (
                    <a href={c.licenseUrl} target="_blank" rel="noreferrer" className="underline decoration-gold/40 underline-offset-2 hover:text-cream">
                      {c.license}
                    </a>
                  ) : (
                    c.license
                  )}
                  {/BY|SA/.test(c.license) ? ' · cropped & colour-graded' : ''}
                </p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
