import Link from 'next/link'
import Image from 'next/image'
function LinkedinIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  )
}

function TwitterIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  )
}

const FOOTER_LINKS = {
  products: {
    label: 'PRODUCTS',
    links: [
      { label: 'Products Overview', href: '/products' },
      { label: 'ENGAGE Platform', href: '/products/engage' },
      { label: 'Hardware Systems', href: '/hardware' },
    ],
  },
  company: {
    label: 'COMPANY',
    links: [
      { label: 'About', href: '/about' },
      { label: 'Capabilities', href: '/capabilities' },
      { label: 'Technology', href: '/technology' },
      { label: 'Research', href: '/research' },
    ],
  },
  connect: {
    label: 'CONNECT',
    links: [
      { label: 'Verticals', href: '/verticals' },
      { label: 'Investors', href: '/investors' },
      { label: 'Contact', href: '/contact' },
      { label: 'Careers', href: '/careers' },
    ],
  },
}

export function Footer() {
  return (
    <footer className="bg-[#0A0D16]" style={{ paddingTop: 80, paddingBottom: 40 }}>
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/brand/eagle-monogram-white.svg"
                alt="Uraan AI"
                width={32}
                height={32}
              />
              <span className="font-display font-[700] text-white text-[14px]">Uraan AI</span>
            </div>
            <p className="font-body text-[12px] text-white/40 italic mb-6">
              Command the Uncharted.
            </p>
            <div className="flex gap-4">
              <span className="text-white/60 hover:text-white/90 transition-colors cursor-pointer">
                <LinkedinIcon size={18} />
              </span>
              <span className="text-white/60 hover:text-white/90 transition-colors cursor-pointer">
                <TwitterIcon size={18} />
              </span>
            </div>
          </div>

          {/* Link Columns */}
          {Object.values(FOOTER_LINKS).map((col) => (
            <div key={col.label}>
              <span className="font-body text-[11px] font-medium uppercase tracking-[0.12em] text-white/40 block mb-4">
                {col.label}
              </span>
              <ul className="space-y-0">
                {col.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="font-body text-[13px] text-white/50 hover:text-white/90 transition-colors duration-150 leading-[2.2] block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="font-body text-[12px] text-white/30">
            &copy; 2026 Uraan AI. All rights reserved.
          </p>
          <div className="flex gap-6">
            <span className="font-body text-[12px] text-white/30 hover:text-white/60 cursor-pointer transition-colors">
              Privacy Policy
            </span>
            <span className="font-body text-[12px] text-white/30 hover:text-white/60 cursor-pointer transition-colors">
              Terms of Use
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
