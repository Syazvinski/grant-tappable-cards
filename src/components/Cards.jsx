import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'
const IMAGE_HOST = 'https://4e4e09319eee794e41c9.cdn6.editmysite.com'

// Verified working images (all return 200)
const GALLERY_IMG_1 = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/image_1770694885.jpg`
const GALLERY_IMG_2 = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/image%20%282%29_1770696004.jpg`
const WALNUT_IMG = 'https://147547892.cdn6.editmysite.com/uploads/1/4/7/5/147547892/XEHEL6UVI73VDWPAILMFOUFN.jpeg'

const cards = [
  {
    name: 'Brushed Silver',
    material: 'Metal',
    price: '$30',
    image: null,
    texture: 'brushed-metal',
    textColor: 'text-gray-700',
    labelBg: 'bg-white/60 text-gray-600',
    description: 'Sleek brushed finish. Modern and unforgettable.',
  },
  {
    name: 'Black Walnut',
    material: 'Wood',
    price: '$25',
    image: WALNUT_IMG,
    texture: null,
    textColor: null,
    labelBg: null,
    description: 'Rich dark grain with warm, natural character.',
  },
  {
    name: 'Bamboo',
    material: 'Wood',
    price: '$25',
    image: null,
    texture: 'wood-light',
    textColor: 'text-warm-800',
    labelBg: 'bg-white/50 text-warm-700',
    description: 'Lightweight, clean, and eco-friendly.',
  },
]

function CardWithImage({ card }) {
  return (
    <div className="relative overflow-hidden rounded-xl aspect-[4/3] shadow-xl shadow-black/25 group-hover:shadow-2xl group-hover:shadow-black/40 group-hover:scale-[1.02] transition-all duration-500">
      <img
        src={card.image}
        alt={card.name}
        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        loading="lazy"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-warm-900/50 via-transparent to-transparent" />
      <div className="absolute top-4 left-4">
        <span className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-[0.12em] rounded-sm bg-warm-900/50 backdrop-blur-sm text-warm-100">
          {card.material}
        </span>
      </div>
      <div className="absolute inset-0 rounded-xl ring-1 ring-white/[0.06]" />
    </div>
  )
}

function CardWithTexture({ card }) {
  return (
    <div className="relative overflow-hidden rounded-xl aspect-[1.586/1] shadow-xl shadow-black/25 group-hover:shadow-2xl group-hover:shadow-black/40 group-hover:scale-[1.02] transition-all duration-500">
      <div className={`absolute inset-0 ${card.texture}`} />
      <div className="relative z-10 h-full flex flex-col justify-between p-5 sm:p-6">
        <div className="flex justify-between items-start">
          <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-[0.12em] rounded-sm backdrop-blur-sm ${card.labelBg}`}>
            {card.material}
          </span>
          <svg className={`w-5 h-5 opacity-25 ${card.textColor}`} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 18c6 0 10-5 10-10" strokeLinecap="round"/>
            <path d="M6 14c3.3 0 6-2.7 6-6" strokeLinecap="round"/>
            <path d="M6 10c1.1 0 2-.9 2-2" strokeLinecap="round"/>
          </svg>
        </div>
        <div>
          <p className={`text-[9px] font-semibold tracking-[0.2em] uppercase opacity-40 ${card.textColor}`}>Tappable</p>
          <p className={`text-xs font-medium ${card.textColor} opacity-50 mt-0.5`}>Your Name Here</p>
        </div>
      </div>
      <div className="absolute inset-0 card-shine opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      <div className="absolute inset-0 rounded-xl ring-1 ring-white/[0.08]" />
    </div>
  )
}

export default function Cards() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const gridRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header reveal
      gsap.from(headerRef.current.children, {
        y: 30,
        opacity: 0,
        stagger: 0.1,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: headerRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Card stagger reveal
      gsap.from(gridRef.current.children, {
        y: 80,
        opacity: 0,
        scale: 0.95,
        stagger: 0.15,
        duration: 0.9,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: gridRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="cards" ref={sectionRef} className="relative py-28 sm:py-36 bg-warm-900 overflow-hidden">
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[500px] bg-gold-500/[0.03] rounded-full blur-[120px]" />

      <div className="relative z-10 max-w-6xl mx-auto px-5">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 sm:mb-20">
          <span className="text-gold-500 text-[11px] font-bold uppercase tracking-[0.2em] block">
            The Collection
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-50">
            Real metal. Real wood.
          </h2>
          <p className="mt-4 text-warm-500 text-sm sm:text-base max-w-lg mx-auto leading-relaxed">
            Not plastic. Not paper. Cards with weight, presence, and an NFC chip
            inside &mdash; so they work as hard as you do.
          </p>
        </div>

        {/* Card grid */}
        <div ref={gridRef} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-8">
          {cards.map((card) => (
            <a
              key={card.name}
              href={SHOP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="group block"
            >
              {card.image ? (
                <CardWithImage card={card} />
              ) : (
                <CardWithTexture card={card} />
              )}

              {/* Info below card */}
              <div className="mt-4 flex items-start justify-between px-0.5">
                <div>
                  <h3 className="text-warm-100 font-semibold text-[15px] group-hover:text-gold-400 transition-colors duration-300">
                    {card.name}
                  </h3>
                  <p className="text-warm-500 text-xs mt-0.5 leading-relaxed">{card.description}</p>
                </div>
                <span className="text-warm-300 font-bold text-sm mt-0.5 shrink-0 ml-4">{card.price}</span>
              </div>
            </a>
          ))}
        </div>

        {/* View all */}
        <div className="mt-14 text-center">
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-warm-400 text-sm font-medium hover:text-gold-400 transition-colors group"
          >
            View all 6 styles in the shop
            <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 8.25L21 12m0 0l-3.75 3.75M21 12H3" />
            </svg>
          </a>
          <p className="mt-2 text-warm-600 text-xs">
            Also available: Basswood, Oak, and Zelkova
          </p>
        </div>
      </div>
    </section>
  )
}
