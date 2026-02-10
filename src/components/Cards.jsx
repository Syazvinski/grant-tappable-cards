import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

const cards = [
  {
    name: 'Brushed Silver',
    material: 'Metal',
    price: '$30',
    texture: 'brushed-metal',
    textColor: 'text-gray-700',
    labelBg: 'bg-gray-200 text-gray-600',
    description: 'Sleek. Modern. Commands attention.',
    slug: 'brushed-silver-metal-card/5',
  },
  {
    name: 'Black Walnut',
    material: 'Wood',
    price: '$25',
    texture: 'wood-dark',
    textColor: 'text-warm-200',
    labelBg: 'bg-warm-800/60 text-warm-300',
    description: 'Rich dark grain. Warm character.',
    slug: 'black-walnut-card/4',
  },
  {
    name: 'Bamboo',
    material: 'Wood',
    price: '$25',
    texture: 'wood-light',
    textColor: 'text-warm-800',
    labelBg: 'bg-white/50 text-warm-700',
    description: 'Light. Clean. Eco-friendly.',
    slug: 'bamboo-card/1',
  },
]

function CardItem({ card, index }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })

  return (
    <motion.a
      ref={ref}
      href={`https://grant-howards-custom-virtual-business-cards.square.site/product/${card.slug}`}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 60 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: [0.16, 1, 0.3, 1] }}
      className="group block"
    >
      {/* Card body — CSS texture, no photos */}
      <div className="relative overflow-hidden rounded-xl aspect-[1.586/1] shadow-xl shadow-black/20 group-hover:shadow-2xl group-hover:shadow-black/30 transition-shadow duration-500">
        {/* Texture background */}
        <div className={`absolute inset-0 ${card.texture}`} />
        
        {/* Card content overlay */}
        <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
          {/* Top row: material badge */}
          <div className="flex justify-between items-start">
            <span className={`px-2 py-0.5 text-[10px] font-bold uppercase tracking-widest rounded-sm ${card.labelBg}`}>
              {card.material}
            </span>
            {/* NFC icon */}
            <svg className={`w-5 h-5 opacity-30 ${card.textColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M6 18c6 0 10-5 10-10" strokeLinecap="round"/>
              <path d="M6 14c3.3 0 6-2.7 6-6" strokeLinecap="round"/>
              <path d="M6 10c1.1 0 2-.9 2-2" strokeLinecap="round"/>
            </svg>
          </div>
          
          {/* Bottom row: name */}
          <div>
            <p className={`text-xs font-medium opacity-50 ${card.textColor}`}>TAPPABLE</p>
            <p className={`text-sm font-semibold ${card.textColor} opacity-70`}>Your Name Here</p>
          </div>
        </div>

        {/* Shine sweep */}
        <div className="absolute inset-0 card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        <div className="absolute inset-0 rounded-xl ring-1 ring-white/10" />
      </div>

      {/* Info below card */}
      <div className="mt-4 flex items-center justify-between px-0.5">
        <div>
          <h3 className="text-warm-100 font-semibold text-base group-hover:text-gold-400 transition-colors duration-300">
            {card.name}
          </h3>
          <p className="text-warm-500 text-xs mt-0.5">{card.description}</p>
        </div>
        <span className="text-warm-300 font-bold text-sm">{card.price}</span>
      </div>
    </motion.a>
  )
}

export default function Cards() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="cards" className="relative py-24 sm:py-32 bg-warm-900">
      {/* Subtle ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[400px] bg-gold-500/[0.03] rounded-full blur-[100px]" />
      
      <div className="relative z-10 max-w-5xl mx-auto px-5">
        {/* Header */}
        <div ref={ref} className="text-center mb-14 sm:mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="text-gold-500 text-[11px] font-bold uppercase tracking-[0.2em]"
          >
            The Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-50"
          >
            Real metal. Real wood.
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="mt-3 text-warm-500 text-sm sm:text-base max-w-md mx-auto"
          >
            Not plastic. Not paper. Cards you can feel — and people remember.
          </motion.p>
        </div>

        {/* Card grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {cards.map((card, i) => (
            <CardItem key={card.name} card={card} index={i} />
          ))}
        </div>

        {/* View all link */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="mt-10 text-center"
        >
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-warm-400 text-sm font-medium hover:text-gold-400 transition-colors group"
          >
            View all 6 styles
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
          <p className="mt-1.5 text-warm-600 text-xs">
            Oak, Basswood, Zelkova, and more
          </p>
        </motion.div>
      </div>
    </section>
  )
}
