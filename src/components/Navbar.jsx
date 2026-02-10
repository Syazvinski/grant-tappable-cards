import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-warm-900/95 backdrop-blur-md border-b border-warm-800/50'
          : 'bg-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 py-4 flex items-center justify-between">
        {/* Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-7 h-[18px] rounded-[3px] bg-gradient-to-br from-gold-400 to-gold-600 group-hover:shadow-lg group-hover:shadow-gold-500/20 transition-shadow duration-300" />
          <span className="font-display text-base font-semibold text-warm-100 tracking-wide">
            Tappable
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-6">
          <a href="#cards" className="text-sm text-warm-400 hover:text-warm-100 transition-colors">Cards</a>
          <a href="#how" className="text-sm text-warm-400 hover:text-warm-100 transition-colors">How It Works</a>
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-2 px-5 py-2 bg-gold-500 text-warm-900 text-sm font-bold rounded-full hover:bg-gold-400 transition-colors duration-200"
          >
            Shop Now
          </a>
        </div>

        {/* Mobile toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="md:hidden p-2 text-warm-200"
          aria-label="Toggle menu"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            {menuOpen ? (
              <path strokeLinecap="round" d="M6 18L18 6M6 6l12 12" />
            ) : (
              <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
            className="md:hidden bg-warm-900/98 backdrop-blur-lg border-t border-warm-800/50"
          >
            <div className="px-5 py-5 flex flex-col gap-3">
              <a href="#cards" onClick={() => setMenuOpen(false)} className="text-warm-200 py-2 hover:text-gold-400 transition-colors">Cards</a>
              <a href="#how" onClick={() => setMenuOpen(false)} className="text-warm-200 py-2 hover:text-gold-400 transition-colors">How It Works</a>
              <a
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-2 py-3 bg-gold-500 text-warm-900 text-sm font-bold rounded-full text-center"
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
