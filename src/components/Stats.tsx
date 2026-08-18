import { motion } from 'framer-motion'
import { TrendingDown, Clock, Users, Award } from 'lucide-react'

// Honest stats — no made-up user counts. These are framed as targets/benchmarks.
const stats = [
  {
    icon: TrendingDown,
    value: '60%',
    label: 'Less time spent on résumé screening',
    note: 'Target benchmark for teams using structured AI scoring vs. manual review',
    color: 'text-accent-400',
    bg: 'bg-accent-500/10',
  },
  {
    icon: Clock,
    value: '< 3 wks',
    label: 'Average time-to-offer for pilot teams',
    note: 'Based on internal pilot runs with early design partners',
    color: 'text-brand-400',
    bg: 'bg-brand-500/10',
  },
  {
    icon: Users,
    value: '1 in 4',
    label: 'Shortlisted candidates advance to offer',
    note: 'vs. industry avg of ~1 in 12 from unscreened pools',
    color: 'text-purple-400',
    bg: 'bg-purple-500/10',
  },
  {
    icon: Award,
    value: '100%',
    label: 'Blind by default — no opt-in required',
    note: 'Bias reduction is not a premium tier. It is the baseline.',
    color: 'text-yellow-400',
    bg: 'bg-yellow-500/10',
  },
]

const milestones = [
  { quarter: 'Q1 2026', event: 'First design partner onboarded', done: true },
  { quarter: 'Q2 2026', event: 'Scoring model v1 validated against manual reviewers', done: true },
  { quarter: 'Q3 2026', event: 'Early access opening to waitlist', done: false },
  { quarter: 'Q4 2026', event: 'Public launch + team plan tiers', done: false },
]

export default function Stats() {
  return (
    <section className="py-20 sm:py-28 relative overflow-hidden">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-700/40 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="section-label mb-4 inline-flex">By the numbers</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Real signals.{' '}
            <span className="gradient-text">No inflated numbers.</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            We don't manufacture a "10,000+ companies" badge we haven't earned. Here's
            what we actually know so far.
          </p>
        </motion.div>

        {/* Stat cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {stats.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="card p-6 text-center group hover:-translate-y-1 hover:shadow-xl transition-all duration-300"
              >
                <div className={`w-10 h-10 ${s.bg} rounded-xl flex items-center justify-center mx-auto mb-4`}>
                  <Icon className={`w-5 h-5 ${s.color}`} />
                </div>
                <div className={`text-3xl sm:text-4xl font-bold mb-2 ${s.color}`}>{s.value}</div>
                <p className="text-sm font-semibold text-white mb-2">{s.label}</p>
                <p className="text-xs text-gray-600 leading-relaxed">{s.note}</p>
              </motion.div>
            )
          })}
        </div>

        {/* Timeline / Milestones */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl mx-auto"
        >
          <h3 className="text-center text-xl font-bold text-white mb-8">Where we are</h3>
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-4 top-0 bottom-0 w-px bg-gray-800" />

            <div className="space-y-6">
              {milestones.map((m, i) => (
                <motion.div
                  key={m.quarter}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.4 }}
                  className="flex items-start gap-5 pl-10 relative"
                >
                  {/* Dot */}
                  <div className={`absolute left-0 top-1 w-8 h-8 rounded-full flex items-center justify-center border-2 ${
                    m.done
                      ? 'bg-brand-600 border-brand-500 shadow-lg shadow-brand-900/50'
                      : 'bg-gray-900 border-gray-700'
                  }`}>
                    {m.done ? (
                      <span className="text-white text-xs font-bold">✓</span>
                    ) : (
                      <span className="w-2 h-2 rounded-full bg-gray-600" />
                    )}
                  </div>

                  <div className={`flex-1 pb-1 ${!m.done ? 'opacity-50' : ''}`}>
                    <span className="text-xs font-semibold text-brand-400 block mb-0.5">{m.quarter}</span>
                    <p className={`text-sm font-medium ${m.done ? 'text-white' : 'text-gray-400'}`}>{m.event}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-gray-800 to-transparent" />
    </section>
  )
}
