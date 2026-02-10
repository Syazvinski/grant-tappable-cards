import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function CTA() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section className="relative py-32 bg-warm-50 overflow-hidden">
      {/* Background card shapes */}
      <div className="absolute inset-0 flex items-center justify-center opacity-[0.03]">
        <div className="w-[600px] h-[380px] rounded-3xl border-[3px] border-warm-900 rotate-[-8deg]" />
        <div className="absolute w-[600px] h-[380px] rounded-3xl border-[3px] border-warm-900 rotate-[5deg]" />
      </div>

      <div ref={ref} className="relative z-10 max-w-3xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isVisible ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.7 }}
        >
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-900 leading-tight">
            Stop handing out
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-500 to-gold-600">
              paper cards
            </span>
          </h2>
          <p className="mt-6 text-warm-500 text-lg max-w-xl mx-auto leading-relaxed">
            Your next client, collaborator, or connection is one tap away. 
            Get a card that actually gets remembered.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-10 py-4 bg-warm-900 text-warm-50 font-semibold text-lg rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-warm-900/20 hover:scale-105"
            >
              <span className="relative z-10">Get Your Card</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500 to-gold-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
          </div>

          <p className="mt-6 text-warm-400 text-sm">
            Free shipping &middot; Ships from the US &middot; Powered by Square
          </p>
        </motion.div>
      </div>
    </section>
  )
}
