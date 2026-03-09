import { Link } from 'react-router-dom'

const LINKS = {
  Company: [
    { to: '/about',   label: 'About Us' },
    { to: '/services', label: 'Services' },
    { to: '/innovation', label: 'Innovation' },
    { to: '/insights', label: 'Insights' },
  ],
  Engage: [
    { to: '/collaborations', label: 'Collaborate' },
    { to: '/careers',  label: 'Careers' },
    { to: '/contact',  label: 'Contact Us' },
  ],
}

const SOCIALS = [
  {
    label: 'LinkedIn',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M19 3a2 2 0 012 2v14a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h14zm-.5 15.5v-5.3a3.26 3.26 0 00-3.26-3.26c-.85 0-1.84.52-2.32 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 011.4 1.4v4.93h2.79zM6.88 8.56a1.68 1.68 0 001.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 00-1.69 1.69c0 .93.76 1.68 1.69 1.68zm1.39 9.94v-8.37H5.5v8.37h2.77z"/>
      </svg>
    ),
  },
  {
    label: 'Twitter / X',
    href: '#',
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-navy-dark text-white/80">
      {/* Top accent */}
      <div className="h-0.5 bg-gradient-to-r from-teal to-cyan" />

      <div className="section-container py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center gap-3 group w-fit mb-4">
              <div className="w-9 h-9 rounded-lg bg-teal flex items-center justify-center flex-shrink-0">
                <span className="font-display font-black text-white">K</span>
              </div>
              <div>
                <div className="font-display font-black text-cyan text-xl leading-none tracking-wide">KEYCORE</div>
                <div className="text-white/50 text-[11px] font-body leading-none tracking-wide">Clinical Innovations Pvt Ltd</div>
              </div>
            </Link>

            <p className="font-body text-sm text-white/60 leading-relaxed max-w-sm mb-6">
              Bridging real bedside clinical experience with advanced healthcare technology.
              Headquartered in Visakhapatnam, India — serving partners globally.
            </p>

            {/* Social links */}
            <div className="flex items-center gap-3">
              {SOCIALS.map(({ label, href, icon }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal transition-colors text-white/70 hover:text-white"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {Object.entries(LINKS).map(([group, items]) => (
            <div key={group}>
              <h4 className="font-display font-bold text-white text-sm uppercase tracking-widest mb-4">{group}</h4>
              <ul className="space-y-2">
                {items.map(({ to, label }) => (
                  <li key={to}>
                    <Link
                      to={to}
                      className="font-body text-sm text-white/60 hover:text-cyan transition-colors"
                    >
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Contact strip */}
        <div className="mt-10 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <a href="mailto:info@keycoreclinical.com" className="flex items-center gap-2 text-sm text-white/60 hover:text-cyan transition-colors">
            <svg className="w-4 h-4 text-teal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            info@keycoreclinical.com
          </a>
          <a href="tel:+917207000611" className="flex items-center gap-2 text-sm text-white/60 hover:text-cyan transition-colors">
            <svg className="w-4 h-4 text-teal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
            </svg>
            +91 720 700 0611
          </a>
          <span className="flex items-center gap-2 text-sm text-white/60">
            <svg className="w-4 h-4 text-teal flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Visakhapatnam, AP, India
          </span>
        </div>

        {/* Bottom bar */}
        <div className="mt-6 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-white/40">
          <span>© {year} Keycore Clinical Innovations Private Limited. All rights reserved.</span>
          <span className="font-body">Pioneering healthcare, one innovation at a time.</span>
        </div>
      </div>
    </footer>
  )
}
