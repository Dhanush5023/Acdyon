import { Brain, Target, MessageSquare, TrendingUp, Shield, Clock } from 'lucide-react'
import { motion } from 'framer-motion'

const features = [
  {
    icon: Brain,
    title: 'Contextual AI Matching',
    desc: 'Goes beyond keyword scanning — understands career trajectories, project impact, and skill adjacency to surface candidates others miss.',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
    border: 'group-hover:border-brand-700/60',
  },
  {
    icon: Target,
    title: 'Smart Shortlisting',
    desc: 'Set role criteria once. Our engine continuously ranks applicants and flags the top-fit candidates before your inbox fills up.',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
    border: 'group-hover:border-accent-700/60',
  },
  {
    icon: MessageSquare,
    title: 'Interview Intelligence',
    desc: 'Auto-generate structured interview guides tailored to each candidate\'s profile gap — so every call is 30 minutes well spent.',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
    border: 'group-hover:border-purple-700/60',
  },
  {
    icon: TrendingUp,
    title: 'Pipeline Analytics',
    desc: 'Track where good candidates drop off, identify bottlenecks, and shorten your time-to-offer with data you can actually act on.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
    border: 'group-hover:border-yellow-700/60',
  },
  {
    icon: Shield,
    title: 'Bias Reduction',
    desc: 'Blind screening mode removes names, photos, and demographic signals by default — not as an add-on, but as the baseline.',
    color: 'text-rose-400',
    bg: 'bg-rose-500/10',
    border: 'group-hover:border-rose-700/60',
  },
  {
    icon: Clock,
    title: 'Time-to-Hire Cut in Half',
    desc: 'Teams using AcdyON AI report moving from job post to offer in under 3 weeks — without sacrificing quality or due diligence.',
    color: 'text-sky-400',
    bg: 'bg-sky-500/10',
    border: 'group-hover:border-sky-700/60',
  },
]

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.1,
    },
  },
}

const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
}

export default function Features() {
  return (
    <section id="features" className="py-20 sm:py-28 relative overflow-hidden">
      {/* Subtle background */}
      <div className="absolute inset-0 mesh-grid opacity-50 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-4 inline-flex">Features</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4 leading-tight">
            Everything hiring teams{' '}
            <span className="gradient-text">actually need</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
            Not a feature list padded to fill a pricing table. Every capability here
            was built because a real recruiter lost a great candidate without it.
          </p>
        </motion.div>

        {/* Feature grid */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {features.map((f) => {
            const Icon = f.icon
            return (
              <motion.div
                key={f.title}
                variants={item}
                className={`group card p-6 cursor-default transition-all duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/20 ${f.border}`}
              >
                <div className={`w-10 h-10 rounded-xl ${f.bg} flex items-center justify-center mb-4`}>
                  <Icon className={`w-5 h-5 ${f.color}`} />
                </div>
                <h3 className="text-white font-semibold text-base mb-2">{f.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{f.desc}</p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
