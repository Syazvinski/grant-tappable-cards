import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const SHOP_URL = 'https://grant-howards-custom-virtual-business-cards.square.site/s/shop'

export default function CTA() {
  const sectionRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(contentRef.current.children, {
        y: 40,
        opacity: 0,
        stagger: 0.12,
        duration: 0.7,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: contentRef.current,
          start: 'top 80%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="relative py-24 sm:py-32 bg-warm-900 overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[400px] bg-gold-500/[0.05] rounded-full blur-[100px]" />

      {/* Two subtle decorative card outlines — the CTA is a good place for them */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] rounded-2xl border border-warm-800/20 rotate-[-6deg] pointer-events-none" style={{ aspectRatio: '1.586/1' }} />
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] rounded-2xl border border-warm-800/12 rotate-[4deg] pointer-events-none" style={{ aspectRatio: '1.586/1' }} />

      <div ref={contentRef} className="relative z-10 max-w-2xl mx-auto px-5 text-center">
        <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-50 leading-tight">
          Ditch the paper.
          <br />
          <span className="text-gradient">Make an impression.</span>
        </h2>

        <p className="mt-4 text-warm-400 text-sm sm:text-base max-w-sm mx-auto">
          Your next connection is one tap away.
        </p>

        <div className="mt-8">
          <a
            href={SHOP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-gold-500 text-warm-900 font-bold text-base rounded-full hover:bg-gold-400 hover:scale-105 active:scale-100 transition-all duration-200 shadow-lg shadow-gold-500/20"
          >
            Get Your Card
          </a>
        </div>

        <p className="mt-5 text-warm-600 text-xs">
          Ships from the US &middot; Powered by Square
        </p>
      </div>
    </section>
  )
}
