import { Check, AlertTriangle, ArrowRight, Sparkles, CheckCircle2 } from 'lucide-react'
import { Candidate } from '../types'

interface ExplainableScoringProps {
  candidate: Candidate
  onGenerateInterviewGuide?: () => void
}

export default function ExplainableScoring({
  candidate,
  onGenerateInterviewGuide,
}: ExplainableScoringProps) {
  const pillars = [
    { label: 'Required Skills', score: candidate.scoreBreakdown.requiredSkills, weight: '30%' },
    { label: 'Relevant Experience', score: candidate.scoreBreakdown.relevantExperience, weight: '25%' },
    { label: 'Project Relevance', score: candidate.scoreBreakdown.projectRelevance, weight: '20%' },
    { label: 'Seniority & Scope', score: candidate.scoreBreakdown.seniority, weight: '15%' },
    { label: 'Domain Experience', score: candidate.scoreBreakdown.domainExperience, weight: '10%' },
  ]

  return (
    <section id="explainable-scoring" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Explainable AI Scoring
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Never show an AI score{' '}
            <span className="italic font-serif font-normal text-gray-400">
              without explaining it.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Black-box percentages create recruiter skepticism. In AcdyON, every score is backed
            by five weighted evaluation pillars, cited resume evidence, and identified gaps.
          </p>
        </div>

        {/* Explainable Scoring Dossier Card */}
        <div className="max-w-5xl mx-auto card-premium p-6 sm:p-8 border border-gray-800 shadow-2xl space-y-6">
          {/* Header row with Circular Score (Section 8) */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-gray-800/80">
            <div className="flex items-center gap-4">
              {/* Semi-circular / circular score visual */}
              <div className="w-20 h-20 rounded-full border-4 border-gray-800 border-t-emerald-400 flex flex-col items-center justify-center flex-shrink-0 bg-gray-950">
                <span className="text-2xl font-black font-mono text-white leading-none">{candidate.matchScore}</span>
                <span className="text-[9px] uppercase tracking-widest text-emerald-400 font-bold mt-0.5">MATCH</span>
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <span className="text-xl sm:text-2xl font-black text-white">{candidate.name}</span>
                  <span className="badge-neutral text-xs font-mono">{candidate.anonymousId}</span>
                  <span className="badge-success text-xs font-semibold">{candidate.matchStatus}</span>
                </div>
                <p className="text-xs text-gray-400 mt-1">
                  Target Role: <strong className="text-gray-200">{candidate.appliedRole}</strong> · {candidate.yearsOfExp} yrs verified experience
                </p>
              </div>
            </div>

            <div className="text-left sm:text-right">
              <span className="text-xs text-gray-400 block font-mono">Evaluation Model: v2.4</span>
              <span className="text-xs text-emerald-400 font-semibold">5 / 5 Criteria Calibrated</span>
            </div>
          </div>

          {/* 5-Pillar Score Breakdown Row */}
          <div>
            <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-3.5">
              Why This Candidate Ranked High — 5-Pillar Breakdown
            </h4>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
              {pillars.map((pillar) => (
                <div
                  key={pillar.label}
                  className="p-3.5 rounded-xl bg-gray-950 border border-gray-800"
                >
                  <div className="flex justify-between items-center text-xs mb-1.5">
                    <span className="text-gray-400 font-medium text-[11px]">{pillar.label}</span>
                    <span className="text-[10px] font-mono text-gray-500">{pillar.weight}</span>
                  </div>
                  <div className="text-xl font-bold font-mono text-white mb-2">{pillar.score}%</div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-gray-500 to-emerald-400 rounded-full"
                      style={{ width: `${pillar.score}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Distinctive Evidence Visual Language (Section 9) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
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
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2.5">
              <h4 className="text-xs font-bold text-amber-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>△</span> Needs Verification
              </h4>
              <ul className="text-xs text-amber-200 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">△</span>
                  <span><strong>Kubernetes:</strong> Container deployment verified, but direct cluster administration & Helm chart authoring is unconfirmed.</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-amber-400 font-bold">△</span>
                  <span><strong>Distributed Training:</strong> Multi-node training (&gt;64 GPUs) not detailed in submitted portfolio.</span>
                </li>
              </ul>
            </div>

            {/* 3. Gaps to Investigate */}
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-2.5">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider flex items-center gap-1.5">
                <span>—</span> Gaps to Investigate
              </h4>
              <div className="space-y-2 text-xs text-gray-300">
                <p>
                  • <strong>Leadership Scope:</strong> Track record is individual contributor; probe capability to lead cross-functional sprint planning.
                </p>
                <p>
                  • <strong>Cost Optimization:</strong> Evaluate familiarity with GPU spot instances and inference autoscaling thresholds.
                </p>
              </div>
            </div>
          </div>

          {/* Recommended Interview Focus Callout */}
          <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-brand-400" />
                Recommended Interview Focus
              </span>
              <p className="text-xs text-gray-300 italic border-l-2 border-brand-500 pl-3 py-0.5">
                "Ask about production model monitoring, deployment architecture, and Kubernetes exposure."
              </p>
            </div>

            {onGenerateInterviewGuide && (
              <button
                onClick={onGenerateInterviewGuide}
                className="btn-primary text-xs py-2 px-4 whitespace-nowrap self-start sm:self-auto font-bold"
              >
                <span>Generate Interview Guide</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
