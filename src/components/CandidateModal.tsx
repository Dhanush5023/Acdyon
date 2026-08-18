import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, ArrowRight, Save, Clock, CheckCircle2 } from 'lucide-react'
import { Candidate } from '../types'

interface CandidateModalProps {
  candidate: Candidate | null
  blindMode: boolean
  onClose: () => void
  onUpdateStage?: (candidateId: string, newStage: Candidate['stage']) => void
  onGenerateInterviewGuide?: () => void
}

export default function CandidateModal({
  candidate,
  blindMode,
  onClose,
  onUpdateStage,
  onGenerateInterviewGuide,
}: CandidateModalProps) {
  if (!candidate) return null

  const [activeTab, setActiveTab] = useState<'dossier' | 'interview'>('dossier')
  const [feedbackSaved, setFeedbackSaved] = useState(false)

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose()
      }
    }
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = 'unset'
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [onClose])

  const pillars = [
    { label: 'Required Skills', score: candidate.scoreBreakdown.requiredSkills },
    { label: 'Relevant Experience', score: candidate.scoreBreakdown.relevantExperience },
    { label: 'Project Relevance', score: candidate.scoreBreakdown.projectRelevance },
    { label: 'Seniority & Scope', score: candidate.scoreBreakdown.seniority },
    { label: 'Domain Experience', score: candidate.scoreBreakdown.domainExperience },
  ]

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-end overflow-hidden">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm"
        />

        {/* Slide-Over Panel (Desktop) / Modal (Mobile) */}
        <motion.div
          initial={{ x: '100%' }}
          animate={{ x: 0 }}
          exit={{ x: '100%' }}
          transition={{ type: 'spring', damping: 26, stiffness: 280 }}
          className="relative w-full max-w-2xl h-full bg-[#030712] border-l border-gray-800 shadow-2xl overflow-hidden z-10 flex flex-col"
        >
          {/* Header */}
          <div className="px-6 py-5 border-b border-gray-800 bg-gray-950 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gray-900 border border-gray-800 flex items-center justify-center text-white font-bold text-sm">
                {blindMode ? '#' : candidate.avatarInitials}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-base sm:text-lg font-bold text-white">
                    {blindMode ? candidate.anonymousId : candidate.name}
                  </h3>
                  <span className="badge-success text-[10px]">{candidate.matchStatus}</span>
                </div>
                <p className="text-xs text-gray-400">
                  {candidate.title} · {candidate.yearsOfExp} yrs experience
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="text-right">
                <span className="text-xl font-mono font-black text-emerald-400">{candidate.matchScore}%</span>
                <span className="text-[10px] uppercase font-bold text-gray-500 block">Match</span>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-lg bg-gray-900 hover:bg-gray-800 border border-gray-800 text-gray-400 hover:text-white transition-colors"
                aria-label="Close dossier"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Navigation Tabs */}
          <div className="flex border-b border-gray-800 px-6 bg-gray-950 text-xs font-semibold">
            <button
              onClick={() => setActiveTab('dossier')}
              className={`py-3 px-4 border-b-2 transition-colors ${
                activeTab === 'dossier'
                  ? 'border-white text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Candidate Intelligence Dossier
            </button>
            <button
              onClick={() => setActiveTab('interview')}
              className={`py-3 px-4 border-b-2 transition-colors ${
                activeTab === 'interview'
                  ? 'border-white text-white'
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Interview Guide & Rubric
            </button>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 overflow-y-auto space-y-6 flex-1 text-xs sm:text-sm">
            {activeTab === 'dossier' && (
              <div className="space-y-6">
                {/* Circular Score Visual & Why Ranked */}
                <div className="p-5 rounded-2xl bg-gray-950 border border-gray-800 flex flex-col sm:flex-row items-center gap-6">
                  {/* Score Circle */}
                  <div className="w-24 h-24 rounded-full border-4 border-gray-800 border-t-emerald-400 flex flex-col items-center justify-center flex-shrink-0">
                    <span className="text-2xl font-black font-mono text-white">{candidate.matchScore}</span>
                    <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold">MATCH</span>
                  </div>

                  {/* Summary */}
                  <div className="space-y-1.5 text-left flex-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 block">
                      Why This Candidate Ranked High
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed">
                      {candidate.aiContextSummary}
                    </p>
                  </div>
                </div>

                {/* 5 Pillar Breakdown Bars */}
                <div>
                  <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">
                    5-Pillar Score Breakdown
                  </h4>
                  <div className="space-y-2.5">
                    {pillars.map((p) => (
                      <div key={p.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-300">{p.label}</span>
                          <span className="font-mono font-bold text-white">{p.score}%</span>
                        </div>
                        <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-gradient-to-r from-gray-500 to-emerald-400 rounded-full"
                            style={{ width: `${p.score}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Section 9 Evidence Visual Language */}
                <div className="space-y-4 pt-2">
                  {/* 1. Confirmed Evidence */}
                  <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2.5">
                    <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                      <Check className="w-3.5 h-3.5" /> Confirmed Evidence
                    </h4>
                    <ul className="text-xs text-gray-300 space-y-1.5">
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-400">✓</span>
                        <span><strong>Production ML:</strong> Deployed ranking models to 4M+ daily queries (&lt;45ms SLA).</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-400">✓</span>
                        <span><strong>PyTorch:</strong> Real-time Transformer fraud scoring pipeline ownership.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-400">✓</span>
                        <span><strong>MLOps:</strong> Automated retraining loops with MLflow, Feast, and Docker.</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <span className="text-emerald-400">✓</span>
                        <span><strong>AWS Cloud:</strong> SageMaker, ECS, S3, and Lambda infrastructure verified.</span>
                      </li>
                    </ul>
                  </div>

                  {/* 2. Needs Verification */}
                  <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                    <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span>△</span> Needs Verification
                    </h4>
                    <p className="text-xs text-amber-200">
                      • <strong>Kubernetes:</strong> Container deployment verified, but direct cluster administration & Helm chart authoring is unconfirmed.
                    </p>
                  </div>

                  {/* 3. Gaps to Investigate */}
                  <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                    <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                      <span>—</span> Gaps to Investigate
                    </h4>
                    <p className="text-xs text-gray-300">
                      • <strong>Leadership Scope:</strong> Track record is heavily individual contributor; probe capability to lead cross-functional sprint planning.
                    </p>
                  </div>
                </div>

                {/* Recommended Interview Focus */}
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
                  <span className="text-xs font-bold text-white uppercase tracking-wider block">
                    Recommended Interview Focus
                  </span>
                  <p className="text-xs text-gray-300 italic border-l-2 border-brand-500 pl-3">
                    "Ask about production model monitoring, deployment architecture, and Kubernetes exposure."
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'interview' && (
              <div className="space-y-4">
                <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                  Tailored Interview Question Sequence
                </h4>
                <div className="space-y-3">
                  {candidate.suggestedQuestions.map((q, idx) => (
                    <div key={q.id} className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-1.5">
                      <div className="flex items-center justify-between">
                        <span className="badge-neutral text-[10px] font-mono">Question 0{idx + 1}</span>
                        <span className="text-[10px] text-gray-500">{q.category}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed">
                        "{q.question}"
                      </p>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-gray-800 flex items-center justify-between">
                  {feedbackSaved ? (
                    <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Saved to Candidate Record!
                    </span>
                  ) : (
                    <span className="text-xs text-gray-500">Auto-generated for Technical Interview Round</span>
                  )}
                  <button
                    onClick={() => {
                      setFeedbackSaved(true)
                      setTimeout(() => setFeedbackSaved(false), 2000)
                    }}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    <Save className="w-3.5 h-3.5" />
                    Save Evaluation Notes
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Footer Action Bar */}
          <div className="px-6 py-4 bg-gray-950 border-t border-gray-800 flex items-center justify-between text-xs">
            <span className="text-gray-400">
              Stage: <strong className="text-white capitalize">{candidate.stage}</strong>
            </span>
            <div className="flex gap-2">
              <button
                onClick={onClose}
                className="btn-secondary text-xs py-2 px-4"
              >
                Close
              </button>
              {onUpdateStage && (
                <button
                  onClick={() => {
                    onUpdateStage(candidate.id, 'interview')
                    onClose()
                  }}
                  className="btn-primary text-xs py-2 px-4 font-bold"
                >
                  Advance to Interview
                </button>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
