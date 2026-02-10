import { motion } from 'framer-motion'

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'
const IMAGE_HOST = 'https://4e4e09319eee794e41c9.cdn6.editmysite.com'
const HERO_IMG = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/ChatGPT%20Image%20Feb%209%2C%202026%2C%2009_54_00%20PM_1770695766.png`

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-warm-50">
      {/* Subtle background gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--color-warm-200)_0%,_transparent_50%)]" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,_var(--color-warm-100)_0%,_transparent_50%)]" />
      
      {/* Dot grid pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: 'radial-gradient(var(--color-warm-900) 1px, transparent 1px)',
        backgroundSize: '24px 24px'
      }} />

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 grid lg:grid-cols-2 gap-12 lg:gap-8 items-center">
        {/* Text Content */}
        <div className="order-2 lg:order-1">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-warm-900/5 border border-warm-200 text-warm-600 text-xs font-semibold uppercase tracking-widest mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-gold-400 animate-pulse" />
              NFC + QR Technology
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-[1.05] tracking-tight text-warm-900"
          >
            One card.
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-warm-700 via-gold-500 to-warm-700">
              Every connection.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="mt-6 text-lg text-warm-500 leading-relaxed max-w-lg"
          >
            Premium metal and wooden business cards with embedded NFC chips. 
            Just tap to share your Linktree, portfolio, socials &mdash; everything, instantly.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mt-10 flex flex-wrap gap-4"
          >
            <a
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-8 py-4 bg-warm-900 text-warm-50 font-semibold rounded-full overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-warm-900/20 hover:scale-105"
            >
              <span className="relative z-10">Shop Collection</span>
              <div className="absolute inset-0 bg-gradient-to-r from-gold-500 to-gold-600 translate-y-full group-hover:translate-y-0 transition-transform duration-300" />
            </a>
            <a
              href="#how-it-works"
              className="px-8 py-4 border-2 border-warm-300 text-warm-700 font-semibold rounded-full hover:border-warm-900 hover:bg-warm-900 hover:text-warm-50 transition-all duration-300"
            >
              See How It Works
            </a>
          </motion.div>

          {/* Social proof */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="mt-12 flex items-center gap-6 text-warm-400 text-sm"
          >
            <div className="flex items-center gap-1.5">
              <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
              <svg className="w-4 h-4 text-gold-400" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            </div>
            <span>Loved by professionals</span>
            <span className="hidden sm:inline">|</span>
            <span className="hidden sm:inline">Ships nationwide</span>
          </motion.div>
        </div>

        {/* Card Visual */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.4, ease: 'easeOut' }}
          className="order-1 lg:order-2 flex justify-center"
        >
          <div className="relative">
            {/* Glow behind card */}
            <div className="absolute inset-0 blur-[80px] bg-gradient-to-br from-gold-400/20 via-warm-300/20 to-warm-400/10 scale-150" />
            
            {/* Floating card */}
            <motion.div
              animate={{ 
                y: [0, -15, 0],
                rotateY: [0, 3, 0],
                rotateX: [0, -2, 0],
              }}
              transition={{ 
                duration: 6, 
                repeat: Infinity, 
                ease: 'easeInOut' 
              }}
              className="relative"
              style={{ perspective: '1000px' }}
            >
              {/* Card */}
              <div className="relative w-[320px] sm:w-[380px] aspect-[1.586/1] rounded-2xl overflow-hidden shadow-2xl shadow-warm-900/20">
                <img 
                  src={HERO_IMG} 
                  alt="Tappable NFC Business Card" 
                  className="w-full h-full object-cover"
                />
                {/* Shine overlay */}
                <div className="absolute inset-0 card-shine" />
                {/* Border glow */}
                <div className="absolute inset-0 rounded-2xl ring-1 ring-white/20" />
              </div>

              {/* NFC tap indicator */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.6, 1, 0.6] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute -top-4 -right-4 w-16 h-16 flex items-center justify-center"
              >
                <div className="absolute w-12 h-12 rounded-full border-2 border-gold-400/30 animate-ping" />
                <div className="absolute w-8 h-8 rounded-full border-2 border-gold-400/50" />
                <svg className="relative w-5 h-5 text-gold-500" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M6 18c6 0 10-5 10-10" strokeLinecap="round"/>
                  <path d="M6 14c3.3 0 6-2.7 6-6" strokeLinecap="round"/>
                  <path d="M6 10c1.1 0 2-.9 2-2" strokeLinecap="round"/>
                </svg>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 rounded-full border-2 border-warm-300 flex items-start justify-center p-1.5"
        >
          <div className="w-1.5 h-3 rounded-full bg-warm-400" />
        </motion.div>
      </motion.div>
    </section>
  )
}
