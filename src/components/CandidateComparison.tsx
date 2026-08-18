import { Candidate } from '../types'
import { Check, ChevronRight } from 'lucide-react'

interface CandidateComparisonProps {
  candidates: Candidate[]
  blindMode: boolean
  onSelectCandidate: (c: Candidate) => void
}

export default function CandidateComparison({
  candidates,
  blindMode,
  onSelectCandidate,
}: CandidateComparisonProps) {
  const priya = candidates[0]
  const meera = candidates[1]
  const arjun = candidates[2]

  const candidateCards = [
    {
      data: priya,
      isTop: true,
      rank: '01',
      bestFit: 'Production ML & Real-time Serving',
      scope: 'End-to-End MLOps Pipeline Ownership',
      borderColor: 'border-emerald-500/40 bg-gray-900/90',
    },
    {
      data: meera,
      isTop: false,
      rank: '02',
      bestFit: 'Deep Modeling & Algorithm Research',
      scope: 'Neural Architecture Optimization',
      borderColor: 'border-gray-800 bg-gray-950/80',
    },
    {
      data: arjun,
      isTop: false,
      rank: '03',
      bestFit: 'ML Platform & Cloud Infrastructure',
      scope: 'Kubernetes & Distributed Data Streams',
      borderColor: 'border-gray-800 bg-gray-950/80',
    },
  ]

  return (
    <section id="candidate-comparison" className="py-20 md:py-28 relative bg-gray-950/40 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Candidate Comparison
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Side-by-side evidence.{' '}
            <span className="italic font-serif font-normal text-gray-400">
              Not gut feeling.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Compare finalists across all 5 evaluation pillars with clear scope differentiation rather than generic percentages.
          </p>
        </div>

        {/* 3 Premium Candidate Cards (Section 13) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {candidateCards.map(({ data, isTop, rank, bestFit, scope, borderColor }) => (
            <div
              key={data.id}
              className={`card p-6 border ${borderColor} rounded-2xl flex flex-col justify-between relative transition-all hover:border-gray-600`}
            >
              {isTop && (
                <div className="absolute -top-3 left-6">
                  <span className="badge-success text-[10px] font-bold uppercase tracking-wider shadow-sm">
                    ★ #1 Recommended Match
                  </span>
                </div>
              )}

              <div className="space-y-5">
                {/* Top Identity & Score */}
                <div className="flex items-start justify-between gap-3 pb-4 border-b border-gray-800/80">
                  <div>
                    <span className="font-mono text-xs text-gray-500 font-bold block mb-1">RANK {rank}</span>
                    <h3 className="text-lg font-bold text-white">
                      {blindMode ? data.anonymousId : data.name}
                    </h3>
                    <p className="text-xs text-gray-400">{data.title}</p>
                  </div>

                  <div className="text-right">
                    <span className="text-2xl font-black font-mono text-emerald-400 block leading-none">
                      {data.matchScore}%
                    </span>
                    <span className="text-[9px] uppercase tracking-wider text-gray-500 font-bold mt-1 block">
                      Ability Match
                    </span>
                  </div>
                </div>

                {/* 5 Dimension Metrics */}
                <div className="space-y-2.5 text-xs">
                  {[
                    { label: 'Required Skills', val: data.scoreBreakdown.requiredSkills },
                    { label: 'Relevant Experience', val: data.scoreBreakdown.relevantExperience },
                    { label: 'Project Evidence', val: data.scoreBreakdown.projectRelevance },
                    { label: 'Seniority & Scope', val: data.scoreBreakdown.seniority },
                    { label: 'Domain Depth', val: data.scoreBreakdown.domainExperience },
                  ].map((dim) => (
                    <div key={dim.label} className="space-y-1">
                      <div className="flex justify-between text-gray-300">
                        <span className="text-[11px] text-gray-400">{dim.label}</span>
                        <span className="font-mono font-bold text-white">{dim.val}%</span>
                      </div>
                      <div className="h-1 bg-gray-900 rounded-full overflow-hidden">
                        <div
                          className="h-full bg-gray-400 rounded-full"
                          style={{ width: `${dim.val}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* Best Fit Scope */}
                <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 space-y-1 text-xs">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-gray-500 block">
                    Best Suited For:
                  </span>
                  <p className="font-semibold text-white">{bestFit}</p>
                  <p className="text-[11px] text-gray-400">{scope}</p>
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-5 border-t border-gray-800/80 mt-5">
                <button
                  onClick={() => onSelectCandidate(data)}
                  className={`w-full py-2 px-3 text-xs font-bold rounded-xl justify-center flex items-center gap-1.5 transition-colors ${
                    isTop
                      ? 'btn-primary'
                      : 'btn-secondary'
                  }`}
                >
                  <span>View Candidate Intelligence</span>
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
