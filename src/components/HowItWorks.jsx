import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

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
    body: 'Free to create. Add your Instagram, portfolio, email, phone — whatever you want people to see.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.054a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.25 8.81" />
      </svg>
    ),
  },
  {
    num: '03',
    title: 'Tap & share',
    body: 'Hold your card to any phone. Your page opens instantly. No app needed. Works on every modern phone.',
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
      </svg>
    ),
  },
]

export default function HowItWorks() {
  const [ref, isVisible] = useScrollReveal(0.15)

  return (
    <section id="how" className="relative py-24 sm:py-32 bg-warm-900">
      {/* Subtle divider line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-12 h-px bg-warm-700" />

      <div className="max-w-5xl mx-auto px-5" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isVisible ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 sm:mb-20"
        >
          <span className="text-gold-500 text-[11px] font-bold uppercase tracking-[0.2em]">
            How It Works
          </span>
          <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-warm-50">
            Ready in under 5 minutes
          </h2>
        </motion.div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-10 md:gap-6">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 40 }}
              animate={isVisible ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.15 + i * 0.15 }}
              className="relative group"
            >
              {/* Connector line (desktop) */}
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+40px)] w-[calc(100%-80px)] h-px bg-warm-800 group-hover:bg-warm-700 transition-colors" />
              )}

              <div className="text-center">
                {/* Icon */}
                <div className="relative inline-flex">
                  <div className="w-16 h-16 rounded-2xl bg-warm-800 border border-warm-700/50 flex items-center justify-center text-warm-300 group-hover:border-gold-500/30 group-hover:text-gold-400 transition-all duration-500">
                    {step.icon}
                  </div>
                  <span className="absolute -top-1.5 -right-1.5 w-6 h-6 rounded-full bg-gold-500 text-warm-900 text-[10px] font-bold flex items-center justify-center">
                    {step.num}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-semibold text-warm-100">{step.title}</h3>
                <p className="mt-2 text-warm-500 text-sm leading-relaxed max-w-[280px] mx-auto">
                  {step.body}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
