import { motion } from 'framer-motion'
import { Filter, Users, CheckCircle, UserCheck, Award, ArrowDown, Clock } from 'lucide-react'

export default function SmartShortlisting() {
  const steps = [
    {
      count: '248',
      label: 'Applicants Ingested',
      desc: 'Raw resumes & portfolios uploaded in any standard format',
      color: 'text-gray-300',
      bg: 'bg-gray-800/80',
      border: 'border-gray-700',
    },
    {
      count: '31',
      label: 'Qualified by Context',
      desc: 'Demonstrated minimum 3+ yrs production ML & verified tech stack',
      color: 'text-brand-300',
      bg: 'bg-brand-950/60',
      border: 'border-brand-700/60',
    },
    {
      count: '8',
      label: 'Top Matches Shortlisted',
      desc: 'Ranked with >85% fit across all 5 evaluation pillars',
      color: 'text-emerald-300',
      bg: 'bg-emerald-950/40',
      border: 'border-emerald-700/60',
    },
    {
      count: '3',
      label: 'Recommended Interviews',
      desc: 'Tailored interview questions auto-generated for hiring loop',
      color: 'text-amber-300',
      bg: 'bg-amber-950/40',
      border: 'border-amber-700/60',
    },
    {
      count: '1',
      label: 'High-Conviction Offer',
      desc: 'Hired based on verified capability and defensible evidence',
      color: 'text-white',
      bg: 'bg-gradient-to-r from-brand-600 to-emerald-600',
      border: 'border-emerald-500',
    },
  ]

  return (
    <section className="py-20 md:py-28 relative bg-gray-950/60 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-label mb-3 inline-flex">
            Smart Shortlisting Funnel
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Stop opening 248 resumes{' '}
            <span className="italic font-serif font-normal text-brand-300">
              to find 8 good candidates.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Eliminate manual resume fatigue. AcdyON filters noise, validates technical claims, and surfaces
            the genuine top 3% in minutes—complete with candidate dossiers.
          </p>
        </div>

        {/* Funnel Pipeline Visual Cards */}
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-3.5 relative items-stretch">
            {steps.map((s, idx) => (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`card p-5 border ${s.border} ${s.bg} flex flex-col justify-between text-center relative`}
              >
                <div>
                  <span className="text-[10px] font-mono uppercase tracking-wider text-gray-500 block mb-1">
                    Stage 0{idx + 1}
                  </span>
                  <div className={`text-3xl sm:text-4xl font-black font-mono tracking-tight mb-2 ${s.color}`}>
                    {s.count}
                  </div>
                  <h4 className="text-xs font-bold text-white mb-2 leading-snug">{s.label}</h4>
                  <p className="text-[11px] text-gray-400 leading-relaxed">{s.desc}</p>
                </div>

                {idx < steps.length - 1 && (
                  <div className="mt-4 pt-2 text-gray-600 hidden md:block">
                    <span className="text-xs">↓</span>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Time Saved Callout */}
          <div className="mt-8 p-4 rounded-xl bg-gray-900 border border-gray-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-300">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold">
                <Clock className="w-4 h-4" />
              </div>
              <span>
                <strong className="text-white">Internal Pilot Benchmark:</strong> Screening 248 resumes reduced from 14.5 hours of manual reading to <strong>4m 12s</strong> of automated contextual scoring.
              </span>
            </div>
            <span className="badge-neutral text-[11px] whitespace-nowrap">Target Metric</span>
          </div>
        </div>
      </div>
    </section>
  )
}
