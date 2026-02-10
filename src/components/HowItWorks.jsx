import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const steps = [
  {
    num: '01',
    title: 'Pick your card',
    body: 'Brushed metal or five premium wood finishes. Each one ships with a unique Linktree URL already paired.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    num: '02',
    title: 'Set up your Linktree',
    body: 'Create your free page using the unique URL that comes with your card. Add your links, socials, and contact info.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.054a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.25 8.81" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Tap & share',
    body: 'Hold your card to any smartphone. Your page opens instantly. No app needed — works on every modern phone.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const sectionRef = useRef(null)
  const headerRef = useRef(null)
  const stepsRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header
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

      // Steps stagger
      gsap.from(stepsRef.current.children, {
        y: 60,
        opacity: 0,
        scale: 0.96,
        stagger: 0.18,
        duration: 0.8,
        ease: 'power4.out',
        scrollTrigger: {
          trigger: stepsRef.current,
          start: 'top 80%',
          once: true,
        },
      })

      // Connector line
      if (lineRef.current) {
        gsap.from(lineRef.current, {
          scaleX: 0,
          duration: 1.2,
          ease: 'power2.inOut',
          scrollTrigger: {
            trigger: stepsRef.current,
            start: 'top 70%',
            once: true,
          },
        })
      }
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section id="how" ref={sectionRef} className="relative py-28 sm:py-36 bg-warm-900 overflow-hidden">
      {/* Top divider */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-20 h-px bg-gradient-to-r from-transparent via-gold-500/30 to-transparent" />

      <div className="relative z-10 max-w-5xl mx-auto px-5">
        {/* Header */}
        <div ref={headerRef} className="text-center mb-16 sm:mb-20">
          <span className="text-gold-500 text-[11px] font-bold uppercase tracking-[0.2em] block">
            Painlessly Simple
          </span>
          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-warm-50">
            Ready in under 5 minutes
          </h2>
        </div>

        {/* Steps */}
        <div ref={stepsRef} className="grid md:grid-cols-3 gap-5 sm:gap-6">
          {steps.map((step) => (
            <div key={step.num} className="relative group">
              <div className="rounded-2xl border border-warm-800/60 bg-warm-800/20 p-7 sm:p-8 hover:border-gold-500/20 hover:bg-warm-800/30 transition-all duration-500">
                <div className="flex items-center justify-between mb-5">
                  <div className="w-12 h-12 rounded-xl bg-warm-800 border border-warm-700/50 flex items-center justify-center text-warm-300 group-hover:border-gold-500/30 group-hover:text-gold-400 transition-all duration-500">
                    {step.icon}
                  </div>
                  <span className="text-4xl font-display font-bold text-warm-800/60 group-hover:text-warm-700/50 transition-colors">
                    {step.num}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-warm-100 group-hover:text-gold-400 transition-colors duration-300">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-warm-500 text-sm leading-relaxed">
                  {step.body}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Connector line (desktop) */}
        <div className="hidden md:block absolute top-[56%] left-[22%] right-[22%] h-px overflow-hidden">
          <div
            ref={lineRef}
            className="h-full bg-gradient-to-r from-warm-800 via-gold-500/20 to-warm-800 origin-left"
          />
        </div>
      </div>
    </section>
  )
}
