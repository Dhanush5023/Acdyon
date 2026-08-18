import { useState } from 'react'
import { ChevronRight, Sparkles, User, BarChart2, FileText } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

const steps = [
  {
    id: 'upload',
    icon: FileText,
    label: 'Upload & Parse',
    title: 'Drop in a job description. We handle the rest.',
    desc: 'Paste a JD or upload a file. AcdyON AI extracts must-have skills, weights criteria by importance, and builds a scoring model — in seconds, not hours.',
    badge: 'Step 1',
    visual: (
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 space-y-3">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-8 h-8 rounded-lg bg-brand-600/20 flex items-center justify-center">
            <FileText className="w-4 h-4 text-brand-400" />
          </div>
          <div>
            <p className="text-sm font-medium text-white">ML_Engineer_JD.pdf</p>
            <p className="text-xs text-gray-500">Uploaded · 2.3 KB</p>
          </div>
        </div>
        <div className="space-y-2">
          {['Python (Required)', 'PyTorch / TensorFlow', 'MLOps experience', '3+ yrs ML production'].map((skill, i) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, x: -12 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.15, duration: 0.3 }}
              className="flex items-center gap-2 text-xs"
            >
              <div className="w-1.5 h-1.5 rounded-full bg-accent-400 flex-shrink-0" />
              <span className="text-gray-300">{skill}</span>
            </motion.div>
          ))}
        </div>
        <div className="mt-3 p-2 bg-brand-900/30 rounded-lg border border-brand-800/50">
          <p className="text-xs text-brand-300">✓ AI scoring model built — ready to screen</p>
        </div>
      </div>
    ),
  },
  {
    id: 'screen',
    icon: Sparkles,
    label: 'AI Screening',
    title: 'Every applicant scored before you read a single résumé.',
    desc: 'As applications arrive, our model scores them against your criteria — assessing skills, experience depth, and contextual fit. You see a ranked shortlist, not a pile.',
    badge: 'Step 2',
    visual: (
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-semibold text-white">Applicant Scores</p>
          <span className="text-xs text-gray-500">248 total</span>
        </div>
        <div className="space-y-3">
          {[
            { name: 'Priya S.', score: 94, bar: 'from-accent-500 to-accent-400' },
            { name: 'Meera T.', score: 91, bar: 'from-brand-500 to-brand-400' },
            { name: 'Arjun K.', score: 87, bar: 'from-brand-600 to-brand-500' },
            { name: 'Rahul M.', score: 72, bar: 'from-gray-600 to-gray-500' },
          ].map((c, i) => (
            <div key={c.name} className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="text-gray-300 font-medium">{c.name}</span>
                <span className="text-white font-bold">{c.score}%</span>
              </div>
              <div className="h-1.5 bg-gray-800 rounded-full overflow-hidden">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${c.score}%` }}
                  transition={{ delay: i * 0.12, duration: 0.8, ease: 'easeOut' }}
                  className={`h-full rounded-full bg-gradient-to-r ${c.bar}`}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    ),
  },
  {
    id: 'interview',
    icon: User,
    label: 'Interview Guide',
    title: 'Walk into every interview already knowing what to ask.',
    desc: 'AcdyON AI generates a structured interview guide for each candidate — highlighting their profile gaps, suggested probes, and red-flag questions. No more winging it.',
    badge: 'Step 3',
    visual: (
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5 space-y-3">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-8 h-8 rounded-full bg-brand-700/30 flex items-center justify-center text-brand-300 font-bold text-sm">P</div>
          <div>
            <p className="text-sm font-semibold text-white">Priya S. – Interview Guide</p>
            <p className="text-xs text-gray-500">Senior ML Engineer</p>
          </div>
        </div>
        {[
          { label: 'Verify MLOps depth', q: 'Describe a model you took to production. What broke?', type: 'Probe' },
          { label: 'Leadership signal', q: 'How do you handle disagreement with a PM on model trade-offs?', type: 'Culture' },
        ].map((q) => (
          <div key={q.label} className="bg-gray-950/60 rounded-lg p-3 border border-gray-800">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[10px] px-1.5 py-0.5 rounded bg-brand-900/60 text-brand-300 border border-brand-800 font-medium">{q.type}</span>
              <span className="text-xs text-gray-500">{q.label}</span>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed">"{q.q}"</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'analytics',
    icon: BarChart2,
    label: 'Insights',
    title: 'Know exactly where your pipeline is leaking.',
    desc: 'Track drop-off by stage, source, and role type. See which screening criteria disqualify the most candidates and adjust thresholds with one slider — no SQL required.',
    badge: 'Step 4',
    visual: (
      <div className="bg-gray-900 rounded-xl border border-gray-800 p-5">
        <p className="text-sm font-semibold text-white mb-4">Pipeline Funnel</p>
        <div className="space-y-2">
          {[
            { stage: 'Applied', count: 248, pct: 100 },
            { stage: 'AI Screened', count: 186, pct: 75 },
            { stage: 'Shortlisted', count: 52, pct: 21 },
            { stage: 'Interviewed', count: 18, pct: 7 },
            { stage: 'Offered', count: 3, pct: 1.2 },
          ].map((s, i) => (
            <div key={s.stage} className="flex items-center gap-3 text-xs">
              <span className="text-gray-500 w-20 flex-shrink-0">{s.stage}</span>
              <div className="flex-1 h-5 bg-gray-800 rounded-md overflow-hidden relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${s.pct}%` }}
                  transition={{ delay: i * 0.1, duration: 0.7, ease: 'easeOut' }}
                  className="h-full rounded-md bg-gradient-to-r from-brand-600 to-brand-500 flex items-center"
                />
              </div>
              <span className="text-white font-semibold w-8 text-right">{s.count}</span>
            </div>
          ))}
        </div>
      </div>
    ),
  },
]

export default function ProductDemo() {
  const [active, setActive] = useState(0)

  return (
    <section id="product" className="py-20 sm:py-28 bg-gray-950/50 relative">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-brand-950/5 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <span className="section-label mb-4 inline-flex">How it works</span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4" id="howitworks">
            From job post to shortlist{' '}
            <span className="gradient-text">in minutes</span>
          </h2>
          <p className="text-gray-400 text-base sm:text-lg max-w-xl mx-auto">
            Four steps. One platform. No five-tab spreadsheet.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          {/* Step tabs */}
          <div className="space-y-3">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isActive = active === i
              return (
                <motion.button
                  key={step.id}
                  onClick={() => setActive(i)}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.4 }}
                  className={`w-full text-left p-4 rounded-xl border transition-all duration-300 ${
                    isActive
                      ? 'bg-brand-900/30 border-brand-700/60 shadow-lg shadow-brand-950/30'
                      : 'bg-gray-900/40 border-gray-800 hover:border-gray-700'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                      isActive ? 'bg-brand-600' : 'bg-gray-800'
                    }`}>
                      <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <span className={`text-xs font-semibold ${isActive ? 'text-brand-400' : 'text-gray-600'}`}>{step.badge}</span>
                        <span className={`font-semibold text-sm ${isActive ? 'text-white' : 'text-gray-300'}`}>{step.label}</span>
                      </div>
                      <AnimatePresence>
                        {isActive && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.25 }}
                            className="overflow-hidden"
                          >
                            <p className="text-sm text-gray-400 leading-relaxed pr-2">{step.desc}</p>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                    <ChevronRight className={`w-4 h-4 flex-shrink-0 transition-transform mt-1 ${isActive ? 'rotate-90 text-brand-400' : 'text-gray-600'}`} />
                  </div>
                </motion.button>
              )
            })}
          </div>

          {/* Visual panel */}
          <div className="lg:sticky lg:top-24">
            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -16 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="card glow-border overflow-hidden"
              >
                <div className="bg-gray-900/50 px-4 py-3 border-b border-gray-800 flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                    <div className="w-2.5 h-2.5 rounded-full bg-gray-700" />
                  </div>
                  <span className="text-xs text-gray-600 font-mono ml-1">
                    {steps[active].badge} – {steps[active].label}
                  </span>
                </div>
                <div className="p-5">
                  {steps[active].visual}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
