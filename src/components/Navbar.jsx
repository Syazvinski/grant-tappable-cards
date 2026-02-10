import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const navLinks = [
    { label: 'Products', href: '#products' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Materials', href: '#materials' },
  ]

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-warm-900/95 backdrop-blur-md shadow-lg shadow-warm-900/10'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative w-8 h-5 rounded-[3px] bg-gradient-to-br from-gold-400 to-gold-600 shadow-md group-hover:shadow-gold-400/30 transition-shadow duration-300">
            {/* NFC waves icon */}
            <svg className="absolute -right-1 -top-1 w-4 h-4 text-gold-400 opacity-60" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M8 18c4.4 0 8-3.6 8-8" strokeLinecap="round"/>
              <path d="M8 14c2.2 0 4-1.8 4-4" strokeLinecap="round"/>
              <circle cx="8" cy="10" r="1" fill="currentColor"/>
            </svg>
          </div>
          <span className={`font-display text-lg font-semibold tracking-wide transition-colors duration-300 ${
            scrolled ? 'text-warm-50' : 'text-warm-900'
          }`}>
            Tappable
          </span>
        </a>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className={`text-sm font-medium tracking-wide transition-colors duration-300 hover:text-gold-400 ${
                scrolled ? 'text-warm-300' : 'text-warm-600'
              }`}
            >
              {link.label}
            </a>
          ))}
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2.5 bg-warm-900 text-warm-50 text-sm font-semibold rounded-full hover:bg-gold-500 transition-all duration-300 hover:shadow-lg hover:shadow-gold-400/20 hover:scale-105"
          >
            Shop Now
          </a>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className={`md:hidden p-2 transition-colors ${scrolled ? 'text-warm-50' : 'text-warm-900'}`}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-warm-900/98 backdrop-blur-lg border-t border-warm-800"
          >
            <div className="px-6 py-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-warm-200 text-base font-medium py-2 hover:text-gold-400 transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <a
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 px-5 py-3 bg-gold-500 text-warm-900 text-sm font-bold rounded-full text-center"
              >
                Shop Now
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
