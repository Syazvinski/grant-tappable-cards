import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'
const WALNUT_IMG = 'https://147547892.cdn6.editmysite.com/uploads/1/4/7/5/147547892/XEHEL6UVI73VDWPAILMFOUFN.jpeg'
const IMAGE_HOST = 'https://4e4e09319eee794e41c9.cdn6.editmysite.com'
const GALLERY_IMG_1 = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/image_1770694885.jpg`
const GALLERY_IMG_2 = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/image%20%282%29_1770696004.jpg`

const products = [
  {
    name: 'Brushed Silver',
    material: 'Metal',
    description: 'Sleek brushed silver finish. Bold, modern, unforgettable.',
    image: GALLERY_IMG_1,
    slug: 'brushed-silver-metal-card/EWUH3A57KXVJTLES7FQ3DHJ4',
    accent: 'from-silver-300 to-silver-500',
  },
  {
    name: 'Black Walnut',
    material: 'Wood',
    description: 'Rich dark grain with a warm, natural character.',
    image: WALNUT_IMG,
    slug: 'black-walnut-card/3CQ3A43QOJGJJZOSSQWOVVLC',
    accent: 'from-warm-600 to-warm-800',
  },
  {
    name: 'Bamboo',
    material: 'Wood',
    description: 'Lightweight and eco-friendly with a clean finish.',
    image: GALLERY_IMG_2,
    slug: 'bamboo-card/DUHLXQOGYCD6K5TUG5UB7RI2',
    accent: 'from-warm-300 to-warm-500',
  },
]

function ProductCard({ product, index }) {
  const [ref, isVisible] = useScrollReveal(0.1)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 60 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay: index * 0.15 }}
    >
      <a
        href={`https://grant-howards-custom-virtual-business-cards.square.site/product/${product.slug}`}
        target="_blank"
        rel="noopener noreferrer"
        className="group block"
      >
        {/* Card Image Container */}
        <div className="relative overflow-hidden rounded-2xl bg-warm-100 aspect-[4/3]">
          {/* Image */}
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
          
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-warm-900/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          
          {/* Material tag */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 bg-white/90 backdrop-blur-sm text-warm-700 text-xs font-semibold uppercase tracking-widest rounded-full">
              {product.material}
            </span>
          </div>

          {/* Hover CTA */}
          <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <span className="inline-flex items-center gap-2 px-5 py-2.5 bg-white text-warm-900 text-sm font-semibold rounded-full">
              View Card
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15m0 0l-6.75-6.75M19.5 12l-6.75 6.75" />
              </svg>
            </span>
          </div>
        </div>

        {/* Card Info */}
        <div className="mt-5 px-1">
          <h3 className="font-display text-xl font-semibold text-warm-900 group-hover:text-gold-600 transition-colors duration-300">
            {product.name}
          </h3>
          <p className="mt-1.5 text-warm-500 text-sm leading-relaxed">
            {product.description}
          </p>
        </div>
      </a>
    </motion.div>
  )
}

export default function Products() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="products" className="relative py-28 bg-warm-50">
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold-500 text-xs font-bold uppercase tracking-[0.2em]"
          >
            The Collection
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900"
          >
            Choose your finish
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mt-4 text-warm-500 text-lg max-w-2xl mx-auto"
          >
            Available in premium metal and five distinct wood varieties. 
            Each card is crafted to make a lasting impression.
          </motion.p>
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <ProductCard key={product.name} product={product} index={i} />
          ))}
        </div>

        {/* View All CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-14 text-center"
        >
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-3 text-warm-700 font-semibold hover:text-gold-500 transition-colors duration-300 group"
          >
            View all 6 card styles
            <svg className="w-5 h-5 group-hover:translate-x-2 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
          <p className="mt-2 text-warm-400 text-sm">
            Bamboo, Basswood, Oak, Zelkova, Black Walnut &amp; Brushed Silver
          </p>
        </motion.div>
      </div>
    </section>
  )
}
