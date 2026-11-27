import { Link } from 'react-router-dom'
import { company } from '../../data/company'
import { navLinks } from '../../data/content'
import { products, productGroups } from '../../data/products'
import { Logo } from '../ui/Logo'
import { SocialIcon } from '../ui/SocialIcon'

const year = new Date().getFullYear()

function ContactIcon({ d }: { d: string }) {
  return (
    <svg viewBox="0 0 24 24" className="mt-0.5 h-4 w-4 shrink-0 text-gold" aria-hidden>
      <path d={d} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/**
 * Site footer — brand, quick links, product collections and contact, with a
 * copyright bar. Sits above every other layer (z-30, isolated) so nothing
 * can cover it.
 */
export function Footer() {
  const heading = 'mb-6 font-brand text-[0.72rem] font-semibold tracking-[0.32em] gold-text'
  const link = 'text-[0.92rem] text-cream/65 transition-colors duration-300 hover:text-gold-soft'

  return (
    <footer className="relative isolate z-30 border-t border-gold/20 bg-[#080605]" aria-label="Site footer">
      {/* gold hairline + slow spice ticker */}
      <div aria-hidden className="h-px bg-gradient-to-r from-transparent via-gold/70 to-transparent" />
      <div aria-hidden className="relative flex overflow-hidden border-b border-gold/10 py-3">
        <div className="marquee flex shrink-0 gap-10 whitespace-nowrap pr-10">
          {[...products, ...products].map((p, i) => (
            <span key={i} className="flex items-center gap-10 font-display text-lg italic text-gold/45">
              {p.name}
              <span className="h-1 w-1 rounded-full bg-ember/70" />
            </span>
          ))}
        </div>
      </div>

      <div className="mx-auto grid max-w-[1600px] grid-cols-1 gap-x-10 gap-y-12 px-5 py-16 sm:grid-cols-2 sm:px-8 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr] lg:px-12 lg:py-20">
        {/* 1 — brand */}
        <div>
          <Link to="/" aria-label={`${company.name} — home`}>
            <Logo />
          </Link>
          <p className="mt-5 font-brand text-[0.68rem] font-semibold tracking-[0.3em] text-cream/70">{company.category}</p>
          <p className="mt-3 font-display text-xl italic gold-text">“{company.tagline}”</p>
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/55">{company.about}</p>
        </div>

        {/* 2 — quick links */}
        <nav aria-label="Quick links">
          <p className={heading}>QUICK LINKS</p>
          <ul className="space-y-3">
            {navLinks.map((l) => (
              <li key={l.to}>
                <Link to={l.to} className={link}>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* 3 — products */}
        <nav aria-label="Our products">
          <p className={heading}>OUR PRODUCTS</p>
          <ul className="space-y-3">
            {productGroups.map((g) => (
              <li key={g.id}>
                <Link to={`/shop?group=${g.id}`} className={link}>
                  {g.label}
                </Link>
              </li>
            ))}
            <li className="pt-2">
              <Link to="/shop" className="text-[0.66rem] font-bold uppercase tracking-[0.22em] text-gold-soft hover:text-cream">
                View all products →
              </Link>
            </li>
          </ul>
        </nav>

        {/* 4 — contact */}
        <div>
          <p className={heading}>CONTACT US</p>
          <ul className="space-y-4 text-[0.92rem] text-cream/65">
            {company.phone && (
              <li className="flex gap-3">
                <ContactIcon d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z" />
                <a href={`tel:${company.phone.replace(/\s/g, '')}`} className="transition-colors hover:text-gold-soft">
                  {company.phone}
                </a>
              </li>
            )}
            {company.email && (
              <li className="flex gap-3">
                <ContactIcon d="M3.5 6.5h17v11h-17zM3.5 7l8.5 6 8.5-6" />
                <a href={`mailto:${company.email}`} className="break-all transition-colors hover:text-gold-soft">
                  {company.email}
                </a>
              </li>
            )}
            {company.address && (
              <li className="flex gap-3">
                <ContactIcon d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z" />
                <span>{company.address}</span>
              </li>
            )}
          </ul>
          <ul className="mt-7 flex gap-3" aria-label="Social media">
            {company.socials.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  aria-label={s.label}
                  title={s.label}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold-soft transition-all duration-300 hover:-translate-y-0.5 hover:border-gold hover:bg-gold hover:text-coal"
                >
                  <SocialIcon name={s.label} />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* copyright bar */}
      <div className="border-t border-gold/15">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-3 px-5 py-6 pr-20 text-xs text-cream/50 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:pr-28 lg:px-12 lg:pr-32">
          <p>
            © {year} <span className="text-gold-soft">{company.name}</span>. All Rights Reserved.
          </p>
          <p className="flex flex-wrap gap-x-5 gap-y-1">
            <Link to="/contact" className="hover:text-cream">
              Contact
            </Link>
            <Link to="/credits" className="hover:text-cream">
              Photo credits
            </Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
