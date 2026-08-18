import { useState } from 'react'
import { Check, AlertCircle, Save, CheckCircle2, Star } from 'lucide-react'
import { Candidate } from '../types'

interface InterviewIntelligenceProps {
  candidate: Candidate
}

export default function InterviewIntelligence({ candidate }: InterviewIntelligenceProps) {
  const [scorecard, setScorecard] = useState({
    technicalDepth: 5,
    productionExp: 5,
    problemSolving: 4,
    communication: 4,
  })
  const [saved, setSaved] = useState(false)

  const handleScoreChange = (dim: keyof typeof scorecard, val: number) => {
    setScorecard((prev) => ({ ...prev, [dim]: val }))
    setSaved(false)
  }

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2500)
  }

  const questions = [
    {
      num: 1,
      q: 'Describe the largest ML system you have deployed to production. What was the throughput, latency SLA, and business outcome?',
      focus: 'Production Scale & Business Impact',
    },
    {
      num: 2,
      q: 'How did you monitor model performance after deployment? How did your automated alarms catch model drift vs data distribution shift?',
      focus: 'MLOps & Telemetry Depth',
    },
    {
      num: 3,
      q: 'What was your role in the MLOps pipeline? Did you write the automated retraining orchestration or consume existing internal services?',
      focus: 'Individual Contribution vs Team Work',
    },
  ]

  return (
    <section id="interview-intelligence" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Interview Intelligence
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Walk into every interview{' '}
            <span className="italic font-serif font-normal text-brand-300">
              knowing exactly what to ask.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Stop asking generic textbook questions. AcdyON generates candidate-specific interview dossiers
            highlighting confirmed strengths, unverified claims, and interactive rubrics.
          </p>
        </div>

        {/* Dossier Card */}
        <div className="max-w-4xl mx-auto card-premium p-6 sm:p-8 border border-gray-800 shadow-2xl space-y-6">
          {/* Dossier Topbar */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b border-gray-800">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="badge-neutral text-xs font-mono">Guide</span>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Candidate Interview Guide: {candidate.name}
                </h3>
              </div>
              <p className="text-xs text-gray-400 mt-1">
                Role: <strong className="text-gray-200">Senior ML Engineer</strong> · Tailored to resume gap analysis
              </p>
            </div>

            <span className="badge-neutral text-[11px] self-start sm:self-auto font-mono">
              Auto-Generated Dossier
            </span>
          </div>

          {/* Strengths to Validate vs Gaps to Investigate */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2">
              <h4 className="text-xs font-bold text-emerald-400 uppercase tracking-wider flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" /> Strengths to Validate
              </h4>
              <ul className="text-xs text-gray-300 space-y-1">
                <li>• PyTorch model training & quantization</li>
                <li>• Real-time SageMaker endpoint deployment (&lt;45ms SLA)</li>
                <li>• Automated MLOps retraining pipelines with MLflow</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-amber-500/5 border border-amber-500/20 space-y-2">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <AlertCircle className="w-3.5 h-3.5" /> Needs Verification
              </h4>
              <ul className="text-xs text-amber-200 space-y-1">
                <li>• Kubernetes cluster administration & Helm chart authoring</li>
                <li>• Multi-GPU distributed training scaling beyond 64 nodes</li>
              </ul>
            </div>
          </div>

          {/* 3 Tailored Questions */}
          <div className="space-y-3 pt-2">
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
              Tailored Probe Questions
            </h4>

            {questions.map((q) => (
              <div key={q.num} className="p-3.5 rounded-xl bg-gray-950/80 border border-gray-800 space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-mono font-bold text-brand-400">Question 0{q.num}</span>
                  <span className="text-[10px] font-medium px-2 py-0.5 rounded bg-brand-950 text-brand-300 border border-brand-800/60">
                    Focus: {q.focus}
                  </span>
                </div>
                <p className="text-xs sm:text-sm text-gray-200 font-medium leading-relaxed">
                  "{q.q}"
                </p>
              </div>
            ))}
          </div>

          {/* Compact Interactive Scorecard */}
          <div className="pt-4 border-t border-gray-800 space-y-4">
            <div className="flex items-center justify-between">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Interview Scorecard Rubric
              </h4>
              {saved && (
                <span className="text-xs text-emerald-400 font-medium flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Feedback saved!
                </span>
              )}
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { key: 'technicalDepth', label: 'Technical Depth' },
                { key: 'productionExp', label: 'Production ML' },
                { key: 'problemSolving', label: 'Problem Solving' },
                { key: 'communication', label: 'Communication' },
              ].map((dim) => {
                const cur = scorecard[dim.key as keyof typeof scorecard]
                return (
                  <div key={dim.key} className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-center">
                    <p className="text-[11px] font-semibold text-gray-300 mb-1.5">{dim.label}</p>
                    <div className="flex items-center justify-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => handleScoreChange(dim.key as keyof typeof scorecard, star)}
                          className="focus:outline-none hover:scale-110 transition-transform"
                        >
                          <Star
                            className={`w-3.5 h-3.5 ${
                              star <= cur ? 'text-amber-400 fill-amber-400' : 'text-gray-700'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>
                )
              })}
            </div>

            <div className="flex justify-end pt-1">
              <button
                onClick={handleSave}
                className="btn-primary text-xs py-2 px-4 font-semibold"
              >
                <Save className="w-3.5 h-3.5" />
                Save Interview Feedback
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
