import { useState } from 'react'
import { Candidate } from '../types'
import { ChevronRight, BarChart3, TrendingUp, Info } from 'lucide-react'

interface ProofSectionProps {
  candidates: Candidate[]
  blindMode: boolean
  onSelectCandidate: (c: Candidate) => void
}

export default function ProofSection({
  candidates,
  blindMode,
  onSelectCandidate,
}: ProofSectionProps) {
  const [candidateList, setCandidateList] = useState<Candidate[]>(candidates)

  const columns = [
    { id: 'new', title: 'New', count: 156 },
    { id: 'screened', title: 'AI Screened', count: 31 },
    { id: 'shortlisted', title: 'Shortlisted', count: 8 },
    { id: 'interview', title: 'Interviewing', count: 3 },
    { id: 'offer', title: 'Offer Stage', count: 1 },
  ]

  const advanceCandidate = (id: string) => {
    const stages = ['new', 'screened', 'shortlisted', 'interview', 'offer']
    setCandidateList((prev) =>
      prev.map((c) => {
        if (c.id !== id) return c
        const curIdx = stages.indexOf(c.stage)
        const nextIdx = Math.min(stages.length - 1, curIdx + 1)
        return { ...c, stage: stages[nextIdx] as any, lastActivity: 'Just now' }
      })
    )
  }

  const scoreDistribution = [
    { range: '90-100%', count: 8, pct: 15, label: 'High Fit' },
    { range: '80-89%', count: 23, pct: 40, label: 'Qualified' },
    { range: '70-79%', count: 74, pct: 85, label: 'Moderate' },
    { range: '60-69%', count: 95, pct: 100, label: 'Partial' },
    { range: '<60%', count: 48, pct: 55, label: 'Low Match' },
  ]

  const sourceYield = [
    { source: 'Inbound Requisitions', candidates: 142, qualifiedRate: '14%' },
    { source: 'Referral Submissions', candidates: 38, qualifiedRate: '42%' },
    { source: 'Sourced Portfolio Ingestion', candidates: 68, qualifiedRate: '28%' },
  ]

  return (
    <section id="pipeline-proof" className="py-20 md:py-28 relative bg-gray-950/60 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Pipeline & Analytics Preview
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Structured pipeline.{' '}
            <span className="italic font-serif font-normal text-gray-400">
              Clear hiring velocity.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Move candidates from raw ingestion to offer stage with transparent audit logs and conversion metrics.
          </p>
        </div>

        {/* Top Summary Metrics */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5 max-w-5xl mx-auto mb-8">
          {[
            { label: 'Sample Candidates Screened', val: '248', note: 'Illustrative demo pool' },
            { label: 'Screening Speed Benchmark', val: '4m 12s', note: 'Internal pilot observation' },
            { label: 'Shortlist Rate', val: '12.5%', note: '31 qualified profiles' },
            { label: 'Interview Conversion', val: '33.3%', note: '1 offer from 3 finalists' },
          ].map((m) => (
            <div key={m.label} className="card p-4 border border-gray-800 bg-gray-900/60">
              <span className="text-[11px] text-gray-400 block mb-1">{m.label}</span>
              <span className="text-2xl font-mono font-bold text-white block mb-0.5">{m.val}</span>
              <span className="text-[10px] text-gray-500 font-mono">{m.note}</span>
            </div>
          ))}
        </div>

        {/* Compact Kanban Pipeline */}
        <div className="max-w-5xl mx-auto card-premium p-6 border border-gray-800 space-y-4 mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3 border-b border-gray-800">
            <div>
              <h3 className="text-sm font-bold text-white uppercase tracking-wider">Candidate Stage Pipeline</h3>
              <p className="text-xs text-gray-400">Click advance arrow to progress candidate stage</p>
            </div>
            <span className="badge-neutral text-[10px] font-mono self-start sm:self-auto">
              Demo Kanban
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3 overflow-x-auto pb-2">
            {columns.map((col) => {
              const colCandidates = candidateList.filter((c) => c.stage === col.id)
              return (
                <div key={col.id} className="bg-gray-950/80 border border-gray-800 rounded-xl p-3 min-w-[190px] flex flex-col space-y-2.5">
                  <div className="flex items-center justify-between pb-2 border-b border-gray-800">
                    <span className="text-[11px] font-bold text-white uppercase tracking-wider">{col.title}</span>
                    <span className="text-[10px] font-mono text-gray-400 bg-gray-900 px-1.5 py-0.5 rounded">
                      {col.count}
                    </span>
                  </div>

                  <div className="space-y-2 flex-1">
                    {colCandidates.map((cand) => (
                      <div
                        key={cand.id}
                        className="p-2.5 bg-gray-900/90 rounded-lg border border-gray-800 space-y-1 text-xs hover:border-gray-600 transition-colors"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-white text-[11px]">{blindMode ? cand.anonymousId : cand.name}</span>
                          <span className="font-mono text-emerald-400 font-bold text-xs">{cand.matchScore}%</span>
                        </div>
                        <p className="text-[10px] text-gray-400 line-clamp-1">{cand.keyStrength}</p>
                        <div className="pt-1 border-t border-gray-800 flex justify-between items-center text-[10px]">
                          <button
                            onClick={() => onSelectCandidate(cand)}
                            className="text-gray-300 hover:text-white underline"
                          >
                            Inspect
                          </button>
                          <button
                            onClick={() => advanceCandidate(cand.id)}
                            className="p-0.5 rounded bg-gray-800 hover:bg-gray-700 text-gray-300 hover:text-white transition-colors"
                            title="Advance Stage"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    ))}

                    {colCandidates.length === 0 && (
                      <div className="h-16 border border-dashed border-gray-800/60 rounded-lg flex items-center justify-center text-[10px] text-gray-600">
                        No candidates
                      </div>
                    )}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Minimal Analytics Preview (Section 10) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {/* Score Distribution Chart */}
          <div className="card p-5 bg-gray-950/90 border-gray-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-4 h-4 text-gray-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Score Distribution (248 Demo Pool)
                </h4>
              </div>
              <span className="text-[10px] font-mono text-gray-500">Sample Data</span>
            </div>

            <div className="space-y-2 text-xs">
              {scoreDistribution.map((s) => (
                <div key={s.range} className="space-y-1">
                  <div className="flex justify-between text-[11px] text-gray-400">
                    <span>{s.range} ({s.label})</span>
                    <span className="font-mono text-white">{s.count} candidates</span>
                  </div>
                  <div className="w-full h-1.5 bg-gray-900 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gray-400 rounded-full"
                      style={{ width: `${s.pct}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Candidate Source Yield */}
          <div className="card p-5 bg-gray-950/90 border-gray-800 space-y-4">
            <div className="flex items-center justify-between pb-2 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-gray-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">
                  Sourcing Channel Yield
                </h4>
              </div>
              <span className="text-[10px] font-mono text-gray-500">Pilot Observation</span>
            </div>

            <div className="space-y-3 text-xs">
              {sourceYield.map((src) => (
                <div key={src.source} className="p-2.5 rounded-lg bg-gray-900/60 border border-gray-800 flex items-center justify-between">
                  <div>
                    <p className="font-medium text-white text-[11px]">{src.source}</p>
                    <span className="text-[10px] text-gray-500">{src.candidates} resumes processed</span>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-bold text-emerald-400 text-xs">{src.qualifiedRate}</span>
                    <span className="text-[9px] text-gray-500 block uppercase">Qualified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
