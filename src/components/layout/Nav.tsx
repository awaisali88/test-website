'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { usePathname } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { Button } from '@/components/ui/Button'

const NAV_LINKS = [
  { label: 'Products', href: '/products' },
  { label: 'Hardware', href: '/hardware' },
  { label: 'Capabilities', href: '/capabilities' },
  { label: 'Verticals', href: '/verticals' },
  { label: 'Research', href: '/research' },
  { label: 'About', href: '/about' },
  { label: 'Investors', href: '/investors' },
]

export function Nav() {
  const pathname = usePathname()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 80)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [pathname])

  const isActive = (href: string) =>
    pathname === href || (href !== '/' && pathname.startsWith(href))

  return (
    <>
      <nav
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-250"
        style={{
          backgroundColor: scrolled ? 'rgba(240,242,240,0.92)' : 'transparent',
          backdropFilter: scrolled ? 'blur(12px)' : 'none',
          borderBottom: scrolled
            ? '1px solid rgba(216,220,216,0.6)'
            : '1px solid transparent',
        }}
      >
        <div className="max-w-content mx-auto px-6 lg:px-20 flex items-center justify-between h-16 lg:h-[72px]">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/brand/eagle-monogram-dark.svg"
              alt="Uraan AI"
              width={32}
              height={32}
              priority
            />
            <span className="font-display font-[800] text-[16px] tracking-[0.05em] text-[#0F1623]">
              Uraan AI
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3 py-2 text-[14px] font-body font-normal transition-colors duration-150 ${
                  isActive(link.href)
                    ? 'text-[#0F1623] border-b-2 border-[#C8D8E8]'
                    : 'text-[#5A6464] hover:text-[#0F1623]'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden lg:block">
            <Button href="/contact" size="sm">
              Contact
            </Button>
          </div>

          {/* Mobile Hamburger */}
          <button
            className="lg:hidden p-2 text-[#0F1623]"
            onClick={() => setMobileOpen(true)}
            aria-label="Open menu"
          >
            <Menu size={24} />
          </button>
        </div>
      </nav>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] bg-[#0F1623] flex flex-col"
          >
            <div className="flex items-center justify-between px-6 h-16">
              <Link href="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <Image
                  src="/brand/eagle-monogram-white.svg"
                  alt="Uraan AI"
                  width={32}
                  height={32}
                />
                <span className="font-display font-[800] text-[16px] tracking-[0.05em] text-white">
                  Uraan AI
                </span>
              </Link>
              <button
                className="p-2 text-white"
                onClick={() => setMobileOpen(false)}
                aria-label="Close menu"
              >
                <X size={24} />
              </button>
            </div>

            <div className="flex flex-col gap-1 px-6 mt-8">
              {NAV_LINKS.map((link, i) => (
                <motion.div
                  key={link.href}
                  initial={{ opacity: 0, x: 32 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.3 }}
                >
                  <Link
                    href={link.href}
                    className={`block py-3 text-[20px] font-display font-medium ${
                      isActive(link.href) ? 'text-[#C8D8E8]' : 'text-white/70 hover:text-white'
                    }`}
                    onClick={() => setMobileOpen(false)}
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}
              <motion.div
                initial={{ opacity: 0, x: 32 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: NAV_LINKS.length * 0.05, duration: 0.3 }}
                className="mt-4"
              >
                <Button href="/contact" dark className="w-full" onClick={() => setMobileOpen(false)}>
                  Contact
                </Button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
