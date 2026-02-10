import { motion } from 'framer-motion'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'
const IMAGE_HOST = 'https://4e4e09319eee794e41c9.cdn6.editmysite.com'
const HERO_IMG = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/ChatGPT%20Image%20Feb%209%2C%202026%2C%2009_54_00%20PM_1770695766.png`

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-warm-900">
      {/* Ambient glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-gold-500/[0.07] rounded-full blur-[120px]" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-warm-900 to-transparent z-10" />

      <div className="relative z-10 max-w-6xl mx-auto px-5 pt-24 pb-16 flex flex-col items-center text-center">
        {/* Small tag */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-warm-700/60 text-warm-400 text-[11px] font-semibold uppercase tracking-[0.15em]">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            NFC-Enabled Business Cards
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-7 font-display text-[clamp(2.5rem,7vw,5.5rem)] font-bold leading-[1.05] tracking-tight"
        >
          Tap once.
          <br />
          <span className="text-gradient">Share everything.</span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="mt-5 text-warm-400 text-base sm:text-lg max-w-md leading-relaxed"
        >
          Premium metal &amp; wood cards with embedded NFC.
          One tap opens your Linktree &mdash; socials, links, contact&nbsp;info, everything.
        </motion.p>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-9 flex flex-wrap justify-center gap-3"
        >
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-3.5 bg-gold-500 text-warm-900 font-bold rounded-full hover:bg-gold-400 hover:scale-105 active:scale-100 transition-all duration-200 shadow-lg shadow-gold-500/20"
          >
            Get Your Card
          </a>
          <a
            href="#how"
            className="px-8 py-3.5 border border-warm-600 text-warm-300 font-semibold rounded-full hover:border-warm-400 hover:text-warm-100 transition-all duration-200"
          >
            See How It Works
          </a>
        </motion.div>

        {/* Card Visual */}
        <motion.div
          initial={{ opacity: 0, y: 60, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1, delay: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="relative mt-16 sm:mt-20"
        >
          {/* Glow under card */}
          <div className="absolute inset-0 blur-[80px] bg-gold-500/10 scale-150 rounded-full" />
          
          {/* Floating card */}
          <motion.div
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
            className="relative"
          >
            <div className="relative w-[300px] sm:w-[400px] md:w-[460px] aspect-[1.586/1] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl shadow-black/40">
              <img
                src={HERO_IMG}
                alt="Tappable NFC Business Card in metal and wood"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 card-shine" />
              <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-white/10" />
            </div>

            {/* NFC tap indicator */}
            <div className="absolute -top-3 -right-3 sm:-top-4 sm:-right-4 w-14 h-14 flex items-center justify-center">
              <div className="absolute w-10 h-10 rounded-full border border-gold-500/30 tap-ripple" />
              <div className="absolute w-10 h-10 rounded-full border border-gold-500/20 tap-ripple-delayed" />
              <div className="w-7 h-7 rounded-full bg-warm-800/90 border border-gold-500/40 flex items-center justify-center">
                <svg className="w-3.5 h-3.5 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 18c6 0 10-5 10-10" strokeLinecap="round"/>
                  <path d="M6 14c3.3 0 6-2.7 6-6" strokeLinecap="round"/>
                  <path d="M6 10c1.1 0 2-.9 2-2" strokeLinecap="round"/>
                </svg>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2 }}
          className="mt-12 sm:mt-16"
        >
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-5 h-8 rounded-full border border-warm-600 flex items-start justify-center p-1"
          >
            <div className="w-1 h-2 rounded-full bg-warm-500" />
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
