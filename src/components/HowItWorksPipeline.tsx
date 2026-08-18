import { motion } from 'framer-motion'
import { FileText, Cpu, BarChart3, AlertCircle, MessageSquare, UserCheck } from 'lucide-react'

export default function HowItWorksPipeline() {
  const steps = [
    {
      step: '01',
      title: 'Understand the role',
      desc: 'Upload any JD. AcdyON extracts required skills, experience depth, high vs low priorities, and builds a customized scoring model.',
      icon: FileText,
      tag: 'JD Intelligence',
    },
    {
      step: '02',
      title: 'Understand candidates',
      desc: 'Contextual AI parses candidate resumes, project impact, GitHub repos, and career trajectories—identifying what they actually delivered.',
      icon: Cpu,
      tag: 'Contextual Parsing',
    },
    {
      step: '03',
      title: 'Rank with evidence',
      desc: 'Generates transparent 5-pillar candidate match scores with cited resume evidence for every requirement.',
      icon: BarChart3,
      tag: 'Explainable AI',
    },
    {
      step: '04',
      title: 'Find the gaps',
      desc: 'Flags unverified claims, missing tools, or ambiguity in experience so you never enter an interview with blind spots.',
      icon: AlertCircle,
      tag: 'Gap Detection',
    },
    {
      step: '05',
      title: 'Prepare the interview',
      desc: 'Generates candidate-specific technical probe questions, failure scenario scenarios, and a live 5-star rubric.',
      icon: MessageSquare,
      tag: 'Interview Guides',
    },
    {
      step: '06',
      title: 'Make the decision',
      desc: 'Compare finalists in a side-by-side matrix, track candidates across Kanban stages, and send high-conviction offers.',
      icon: UserCheck,
      tag: 'Pipeline Velocity',
    },
  ]

  return (
    <section id="how-it-works-pipeline" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-label mb-3 inline-flex">
            End-to-End Workflow
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Six steps to a{' '}
            <span className="italic font-serif font-normal text-brand-300">
              high-conviction hire.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            From raw job description to structured interview feedback in one cohesive platform.
          </p>
        </div>

        {/* 6-Step Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {steps.map((s, idx) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.step}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="card p-6 border border-gray-800/80 bg-gray-900/60 flex flex-col justify-between hover:border-brand-500/40 transition-all group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-bold text-brand-400 bg-brand-950 px-2.5 py-1 rounded border border-brand-800/60">
                      Step {s.step}
                    </span>
                    <span className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                      {s.tag}
                    </span>
                  </div>

                  <div className="w-10 h-10 rounded-xl bg-gray-800/80 group-hover:bg-brand-600/20 border border-gray-700/60 group-hover:border-brand-500/40 flex items-center justify-center text-gray-300 group-hover:text-brand-300 transition-colors mb-4">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-base font-bold text-white mb-2">{s.title}</h3>
                  <p className="text-xs text-gray-400 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
