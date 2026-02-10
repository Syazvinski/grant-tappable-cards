import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function CTA() {
  const [ref, isVisible] = useScrollReveal(0.2)

  return (
    <section className="relative py-24 sm:py-32 bg-warm-900 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold-500/[0.05] rounded-full blur-[100px]" />

      <div ref={ref} className="relative z-10 max-w-2xl mx-auto px-5 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-50 leading-tight"
        >
          Ditch the paper.
          <br />
          <span className="text-gradient">Make an impression.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="mt-4 text-warm-400 text-sm sm:text-base max-w-sm mx-auto"
        >
          Your next connection is one tap away.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-8"
        >
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gold-500 text-warm-900 font-bold text-base rounded-full hover:bg-gold-400 hover:scale-105 active:scale-100 transition-all duration-200 shadow-lg shadow-gold-500/20"
          >
            Get Your Card
          </a>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={isVisible ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="mt-5 text-warm-600 text-xs"
        >
          Ships from the US &middot; Powered by Square
        </motion.p>
      </div>
    </section>
  )
}
