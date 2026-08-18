import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, Sparkles, Check, RefreshCw, FileText, ArrowRight, UserCheck, AlertTriangle } from 'lucide-react'
import { Candidate, JobRole } from '../types'

interface InteractiveDemoProps {
  candidates: Candidate[]
  blindMode: boolean
  onSelectCandidate: (c: Candidate) => void
}

export default function InteractiveDemo({
  candidates,
  blindMode,
  onSelectCandidate,
}: InteractiveDemoProps) {
  const [selectedRole, setSelectedRole] = useState<'sml' | 'genai' | 'mlops'>('sml')
  const [analyzing, setAnalyzing] = useState(false)
  const [analyzed, setAnalyzed] = useState(true)
  const [progress, setProgress] = useState(100)

  const roles = [
    {
      id: 'sml',
      title: 'Senior ML Engineer',
      skills: 'PyTorch, MLOps, AWS SageMaker, Production Deployment, Latency SLA',
      candidateCount: 248,
    },
    {
      id: 'genai',
      title: 'Generative AI & LLM Specialist',
      skills: 'LoRA, RAG Pipelines, Vector DBs, Model Distillation, LangChain/LlamaIndex',
      candidateCount: 182,
    },
    {
      id: 'mlops',
      title: 'ML Platform & Cloud Architect',
      skills: 'Kubernetes, Ray, Feature Stores, Distributed Training, Prometheus',
      candidateCount: 139,
    },
  ]

  const handleRunAnalysis = () => {
    setAnalyzing(true)
    setAnalyzed(false)
    setProgress(15)

    const timer1 = setTimeout(() => setProgress(55), 400)
    const timer2 = setTimeout(() => setProgress(88), 800)
    const timer3 = setTimeout(() => {
      setProgress(100)
      setAnalyzing(false)
      setAnalyzed(true)
    }, 1200)
  }

  return (
    <section id="interactive-demo" className="py-20 md:py-28 relative bg-gray-950/60 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Live Interactive Sandbox
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Try the AcdyON engine{' '}
            <span className="italic font-serif font-normal text-brand-300">
              right now.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Select a target role, run the AI ability scoring model, and explore instant explainable rankings with evidence citations.
          </p>
        </div>

        {/* Sandbox Interface */}
        <div className="max-w-5xl mx-auto card-premium p-6 sm:p-8 border border-gray-800 shadow-2xl space-y-6">
          {/* Step 1: Select Role */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Step 1: Choose Target Job Description
              </span>
              <span className="badge-neutral text-[11px]">3 Pre-Loaded Role Models</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {roles.map((r) => (
                <button
                  key={r.id}
                  onClick={() => {
                    setSelectedRole(r.id as any)
                    handleRunAnalysis()
                  }}
                  className={`p-4 rounded-xl border text-left transition-all ${
                    selectedRole === r.id
                      ? 'bg-brand-950/50 border-brand-500 shadow-lg shadow-brand-950/40 text-white'
                      : 'bg-gray-950/80 border-gray-800 text-gray-400 hover:border-gray-700'
                  }`}
                >
                  <p className="font-bold text-xs sm:text-sm text-white mb-1">{r.title}</p>
                  <p className="text-[11px] text-gray-400 line-clamp-2 mb-2">{r.skills}</p>
                  <span className="text-[10px] font-mono text-emerald-400 font-semibold">
                    {r.candidateCount} Resumes Ready
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Trigger Button & Progress */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-800">
            <div className="text-xs text-gray-400">
              {analyzing ? (
                <span className="flex items-center gap-2 text-brand-300">
                  <RefreshCw className="w-4 h-4 animate-spin text-brand-400" />
                  Semantic graph parsing candidate resumes against 5 evaluation pillars...
                </span>
              ) : (
                <span>✓ Ready to score candidates on demonstrated ability</span>
              )}
            </div>

            <button
              onClick={handleRunAnalysis}
              disabled={analyzing}
              className="btn-primary text-xs py-2.5 px-6 font-bold w-full sm:w-auto"
            >
              {analyzing ? 'Processing Graph...' : 'Re-Run AI Ability Analysis'}
              <Sparkles className="w-3.5 h-3.5" />
            </button>
          </div>

          {/* Live Progress Bar */}
          {analyzing && (
            <div className="w-full bg-gray-900 h-2 rounded-full overflow-hidden">
              <motion.div
                initial={{ width: '0%' }}
                animate={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-brand-500 to-emerald-400 rounded-full transition-all duration-300"
              />
            </div>
          )}

          {/* Results View */}
          <AnimatePresence mode="wait">
            {analyzed && !analyzing && (
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                className="space-y-4 pt-4 border-t border-gray-800"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                    Instant AI Ranking Results
                  </h4>
                  <span className="text-xs text-emerald-400 font-mono font-semibold">
                    Analyzed in 0.84s (Sandbox Speed)
                  </span>
                </div>

                <div className="space-y-3">
                  {candidates.slice(0, 3).map((cand, idx) => (
                    <div
                      key={cand.id}
                      className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-brand-500/50 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-brand-900/40 text-brand-300 font-bold flex items-center justify-center text-xs">
                          {blindMode ? `#${idx + 1}` : cand.avatarInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-xs sm:text-sm">
                              {blindMode ? cand.anonymousId : cand.name}
                            </span>
                            <span className="text-xs text-gray-400">({cand.title})</span>
                          </div>
                          <p className="text-[11px] text-gray-400 mt-0.5">{cand.keyStrength}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-center">
                        <div className="text-right">
                          <span className="text-base sm:text-lg font-mono font-bold text-emerald-400">
                            {cand.matchScore}%
                          </span>
                          <span className="text-[10px] text-gray-500 block">Fit Score</span>
                        </div>
                        <button
                          onClick={() => onSelectCandidate(cand)}
                          className="btn-ghost text-xs p-2 bg-gray-900 border border-gray-800 hover:bg-brand-600 hover:text-white"
                        >
                          Inspect
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
