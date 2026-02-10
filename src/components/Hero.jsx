import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'
const IMAGE_HOST = 'https://4e4e09319eee794e41c9.cdn6.editmysite.com'
const HERO_IMG = `${IMAGE_HOST}/uploads/b/4e4e09319eee794e41c9f715f86657e25ca7ecae400c40b989ebd204b067f770/ChatGPT%20Image%20Feb%209%2C%202026%2C%2009_54_00%20PM_1770695766.png`

export default function Hero() {
  const sectionRef = useRef(null)
  const tagRef = useRef(null)
  const h1Ref = useRef(null)
  const subRef = useRef(null)
  const ctaRef = useRef(null)
  const cardRef = useRef(null)
  const proofRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Entrance timeline
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from(tagRef.current, { y: 30, opacity: 0, duration: 0.7 }, 0.1)
        .from(h1Ref.current, { y: 40, opacity: 0, duration: 0.9 }, 0.25)
        .from(subRef.current, { y: 30, opacity: 0, duration: 0.7 }, 0.5)
        .from(ctaRef.current, { y: 25, opacity: 0, duration: 0.6 }, 0.65)
        .from(cardRef.current, { y: 100, opacity: 0, scale: 0.85, duration: 1.2, ease: 'power4.out' }, 0.5)
        .from(proofRef.current, { opacity: 0, duration: 0.8 }, 1.2)

      // Parallax on scroll
      gsap.to(cardRef.current, {
        y: 80,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
      gsap.to(h1Ref.current, {
        y: 40,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: 1,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative min-h-[100svh] flex items-center justify-center overflow-hidden bg-warm-900">
      {/* Ambient glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[600px] bg-gold-500/[0.06] rounded-full blur-[140px]" />

      {/* Dot grid */}
      <div className="absolute inset-0 opacity-[0.015]" style={{
        backgroundImage: 'radial-gradient(var(--color-warm-400) 1px, transparent 1px)',
        backgroundSize: '32px 32px'
      }} />

      <div className="relative z-10 max-w-6xl mx-auto px-5 pt-28 pb-20 flex flex-col items-center text-center">
        {/* Tag */}
        <div ref={tagRef}>
          <span className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full border border-warm-700/50 text-warm-400 text-[11px] font-semibold uppercase tracking-[0.15em]">
            <span className="w-1.5 h-1.5 rounded-full bg-gold-500 animate-pulse" />
            NFC + QR Business Cards
          </span>
        </div>

        {/* Headline */}
        <h1 ref={h1Ref} className="mt-8 font-display text-[clamp(2.8rem,8vw,6rem)] font-bold leading-[1.02] tracking-tight">
          Tap once.
          <br />
          <span className="text-gradient">Share everything.</span>
        </h1>

        {/* Subtext */}
        <p ref={subRef} className="mt-6 text-warm-400 text-base sm:text-lg max-w-lg leading-relaxed">
          Premium metal &amp; wood cards with embedded NFC.
          One tap opens your Linktree &mdash; socials, portfolio, contact&nbsp;info, everything.
        </p>

        {/* CTAs */}
        <div ref={ctaRef} className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative px-9 py-3.5 bg-gold-500 text-warm-900 font-bold rounded-full overflow-hidden hover:shadow-xl hover:shadow-gold-500/20 hover:scale-105 active:scale-100 transition-all duration-300"
          >
            <span className="relative z-10">Shop Collection</span>
            <div className="absolute inset-0 bg-gradient-to-r from-gold-400 to-gold-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </a>
          <a
            href="#how"
            className="px-9 py-3.5 border border-warm-600 text-warm-300 font-semibold rounded-full hover:border-warm-400 hover:text-warm-100 hover:bg-warm-800/30 transition-all duration-300"
          >
            How It Works
          </a>
        </div>

        {/* Card visual */}
        <div ref={cardRef} className="relative mt-16 sm:mt-24">
          {/* Glow */}
          <div className="absolute inset-0 blur-[100px] bg-gold-500/[0.08] scale-[2] rounded-full" />

          {/* Two stacked card outlines behind */}
          <div className="absolute -inset-5 sm:-inset-7 rounded-2xl border border-warm-600/15 rotate-[-3deg]" style={{ aspectRatio: '1.586/1' }} />
          <div className="absolute -inset-2 sm:-inset-3 rounded-2xl border border-gold-500/10 rotate-[1.5deg]" style={{ aspectRatio: '1.586/1' }} />

          {/* Main card */}
          <div className="relative w-[300px] sm:w-[420px] md:w-[480px] aspect-[1.586/1] rounded-xl sm:rounded-2xl overflow-hidden shadow-2xl shadow-black/50">
            <img
              src={HERO_IMG}
              alt="Tappable NFC Business Card in metal and wood"
              className="w-full h-full object-cover"
              loading="eager"
            />
            <div className="absolute inset-0 card-shine" />
            <div className="absolute inset-0 rounded-xl sm:rounded-2xl ring-1 ring-white/10" />
          </div>

          {/* NFC tap indicator */}
          <div className="absolute -top-3 -right-3 sm:-top-5 sm:-right-5 w-14 h-14 flex items-center justify-center">
            <div className="absolute w-10 h-10 rounded-full border border-gold-500/30 tap-ripple" />
            <div className="absolute w-10 h-10 rounded-full border border-gold-500/20 tap-ripple-delayed" />
            <div className="w-8 h-8 rounded-full bg-warm-900/90 backdrop-blur border border-gold-500/40 flex items-center justify-center shadow-lg">
              <svg className="w-4 h-4 text-gold-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M6 18c6 0 10-5 10-10" strokeLinecap="round"/>
                <path d="M6 14c3.3 0 6-2.7 6-6" strokeLinecap="round"/>
                <path d="M6 10c1.1 0 2-.9 2-2" strokeLinecap="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Social proof */}
        <div ref={proofRef} className="mt-14 sm:mt-20 flex items-center gap-2 text-warm-500 text-xs sm:text-sm">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <svg key={i} className="w-3.5 h-3.5 text-gold-500" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"/></svg>
            ))}
          </div>
          <span className="ml-1">Loved by professionals</span>
          <span className="text-warm-700 mx-2">|</span>
          <span>Ships nationwide</span>
        </div>
      </div>

      {/* Bottom fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-warm-900 to-transparent z-20" />
    </section>
  )
}
