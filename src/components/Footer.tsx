import { Link } from 'react-router'

import { DEALERS, SITE } from '../data'
import { LogoMark } from './art/Logo'
import { NewsletterForm } from './NewsletterForm'

const COLUMNS = [
  {
    title: 'Shop',
    links: [
      { to: '/models', label: 'All models' },
      { to: '/gear', label: 'Gear and parts' },
      { to: '/cart', label: 'Cart' },
      { to: '/account', label: 'Orders and garage' },
    ],
  },
  {
    title: 'Ride',
    links: [
      { to: '/test-ride', label: 'Book a test ride' },
      { to: '/services', label: 'Book a service' },
      { to: '/experience', label: 'Academy and tours' },
    ],
  },
  {
    title: 'Site',
    links: [
      { to: '/styleguide', label: 'Style guide' },
      { to: '/models?category=Naked', label: 'Naked bikes' },
      { to: '/models?category=Adventure', label: 'Adventure bikes' },
    ],
  },
]

export function Footer() {
  return (
    <footer className="on-dark mt-16 bg-ink text-white">
      <div className="container-page grid gap-12 py-14 lg:grid-cols-[1.3fr_2fr]">
        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-3">
            <LogoMark className="h-9 w-12" />
            <span className="text-xl font-semibold tracking-tight">{SITE.name}</span>
          </div>
          <p className="max-w-sm text-white/75">{SITE.tagline}</p>
          <NewsletterForm id="footer-newsletter" />
        </div>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h2 className="mb-3 text-[15px] text-white/60">{c.title}</h2>
              <ul className="flex flex-col">
                {c.links.map((l) => (
                  <li key={l.to}>
                    <Link to={l.to} className="inline-flex min-h-10 min-w-10 items-center text-[16px] hover:text-[#ff8a90]">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div>
            <h2 className="mb-3 text-[15px] text-white/60">Dealers</h2>
            <ul className="flex flex-col gap-2 text-[15px] text-white/85">
              {DEALERS.map((d) => (
                <li key={d.id}>{d.city}</li>
              ))}
              <li>
                <a href={`mailto:${SITE.email}`} className="inline-flex min-h-10 items-center break-all hover:text-[#ff8a90]">
                  {SITE.email}
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <div className="container-page flex flex-col gap-2 border-t border-white/10 py-6 text-sm text-white/60 sm:flex-row sm:justify-between">
        <p>© {new Date().getFullYear()} {SITE.name}. A demo store: no payment is taken.</p>
        <p>Prices exclude tax, registration and destination.</p>
      </div>
    </footer>
  )
}
