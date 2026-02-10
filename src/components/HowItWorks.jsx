import { motion } from 'framer-motion'
import { useScrollReveal } from '../hooks/useScrollReveal'

const steps = [
  {
    number: '01',
    title: 'Pick your card',
    description: 'Choose from brushed metal or five premium wood finishes. Each card arrives pre-loaded with a unique Linktree URL.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z" />
      </svg>
    ),
  },
  {
    number: '02',
    title: 'Set up your Linktree',
    description: 'Create your free Linktree page using the unique URL that comes with your card. Add your links, socials, and contact info.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M13.19 8.688a4.5 4.5 0 011.242 7.244l-4.5 4.5a4.5 4.5 0 01-6.364-6.364l1.757-1.757m9.86-2.054a4.5 4.5 0 00-1.242-7.244l-4.5-4.5a4.5 4.5 0 00-6.364 6.364L4.25 8.81" />
      </svg>
    ),
  },
  {
    number: '03',
    title: 'Tap and share',
    description: 'Hold your card to any smartphone. Your Linktree page opens instantly. No app needed, works with every modern phone.',
    icon: (
      <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.05 4.575a1.575 1.575 0 10-3.15 0v3.026a7.5 7.5 0 006.075 7.362l.075.013a7.5 7.5 0 006.075-7.362V4.575a1.575 1.575 0 00-3.15 0v3.026a4.35 4.35 0 01-2.925 4.1l-.075.026a4.35 4.35 0 01-2.925-4.1V4.575z" />
      </svg>
    ),
  },
]

function StepCard({ step, index }) {
  const [ref, isVisible] = useScrollReveal(0.2)

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative group"
    >
      {/* Connector line (not on last) */}
      {index < steps.length - 1 && (
        <div className="hidden md:block absolute top-12 left-[calc(50%+60px)] w-[calc(100%-120px)] h-[2px]">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={isVisible ? { scaleX: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.4 + index * 0.2 }}
            className="h-full bg-gradient-to-r from-warm-300 to-warm-200 origin-left"
          />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-warm-300" />
        </div>
      )}

      <div className="text-center px-4">
        {/* Icon circle */}
        <div className="relative inline-flex mx-auto">
          <div className="w-24 h-24 rounded-full bg-warm-100 border-2 border-warm-200 flex items-center justify-center text-warm-700 group-hover:border-gold-400 group-hover:bg-gold-400/5 transition-all duration-500">
            {step.icon}
          </div>
          <span className="absolute -top-2 -right-2 w-8 h-8 rounded-full bg-warm-900 text-warm-50 text-xs font-bold flex items-center justify-center">
            {step.number}
          </span>
        </div>

        <h3 className="mt-6 font-display text-xl font-semibold text-warm-900">
          {step.title}
        </h3>
        <p className="mt-3 text-warm-500 text-sm leading-relaxed max-w-xs mx-auto">
          {step.description}
        </p>
      </div>
    </motion.div>
  )
}

export default function HowItWorks() {
  const [ref, isVisible] = useScrollReveal()

  return (
    <section id="how-it-works" className="relative py-28 bg-white grain">
      {/* Top border decoration */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-warm-300 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <div ref={ref} className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-gold-500 text-xs font-bold uppercase tracking-[0.2em]"
          >
            Painlessly Simple
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={isVisible ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mt-4 font-display text-4xl sm:text-5xl font-bold text-warm-900"
          >
            Ready in under 5 minutes
          </motion.h2>
        </div>

        {/* Steps */}
        <div className="grid md:grid-cols-3 gap-12">
          {steps.map((step, i) => (
            <StepCard key={step.number} step={step} index={i} />
          ))}
        </div>
      </div>
    </section>
  )
}
