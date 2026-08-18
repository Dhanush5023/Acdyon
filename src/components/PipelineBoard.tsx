import { useState } from 'react'
import { motion } from 'framer-motion'
import { MoreHorizontal, ArrowRight, User, Sparkles, Check, ChevronRight, Clock, Plus } from 'lucide-react'
import { Candidate, PipelineStageId } from '../types'

interface PipelineBoardProps {
  candidates: Candidate[]
  blindMode: boolean
  onSelectCandidate: (c: Candidate) => void
}

interface Column {
  id: PipelineStageId
  title: string
  count: number
  color: string
}

export default function PipelineBoard({
  candidates,
  blindMode,
  onSelectCandidate,
}: PipelineBoardProps) {
  const [candidateList, setCandidateList] = useState<Candidate[]>(candidates)

  const columns: Column[] = [
    { id: 'new', title: 'New Ingested', count: 156, color: 'border-gray-700 text-gray-400' },
    { id: 'screened', title: 'AI Screened', count: 31, color: 'border-brand-600 text-brand-400' },
    { id: 'shortlisted', title: 'Shortlisted', count: 8, color: 'border-emerald-600 text-emerald-400' },
    { id: 'interview', title: 'Interviewing', count: 3, color: 'border-amber-600 text-amber-400' },
    { id: 'offer', title: 'Offer Stage', count: 1, color: 'border-purple-600 text-purple-400' },
  ]

  const moveCandidate = (candidateId: string, direction: 'next' | 'prev') => {
    const stageOrder: PipelineStageId[] = ['new', 'screened', 'shortlisted', 'interview', 'offer', 'hired']
    setCandidateList((prev) =>
      prev.map((c) => {
        if (c.id !== candidateId) return c
        const curIdx = stageOrder.indexOf(c.stage)
        const nextIdx = direction === 'next' ? Math.min(stageOrder.length - 1, curIdx + 1) : Math.max(0, curIdx - 1)
        return { ...c, stage: stageOrder[nextIdx], lastActivity: 'Just now' }
      })
    )
  }

  return (
    <section id="pipeline-board" className="py-20 md:py-28 relative bg-gray-950/60 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div>
            <span className="section-label mb-3 inline-flex">
              Interactive Pipeline Kanban
            </span>
            <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl">
              From application to offer{' '}
              <span className="italic font-serif font-normal text-brand-300">
                in one unified view.
              </span>
            </h2>
          </div>
          <p className="text-xs text-gray-400 max-w-md">
            Click next stage to move candidates along the pipeline with synchronized audit logs and interview status.
          </p>
        </div>

        {/* Kanban Board Columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto pb-4">
          {columns.map((col) => {
            const colCandidates = candidateList.filter((c) => c.stage === col.id)
            return (
              <div
                key={col.id}
                className="bg-gray-950/90 border border-gray-800/90 rounded-2xl p-3.5 flex flex-col min-w-[240px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-gray-800">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${
                      col.id === 'shortlisted' ? 'bg-emerald-400' :
                      col.id === 'screened' ? 'bg-brand-400' :
                      col.id === 'interview' ? 'bg-amber-400' :
                      col.id === 'offer' ? 'bg-purple-400' : 'bg-gray-500'
                    }`} />
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider">{col.title}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold text-gray-400 bg-gray-900 px-2 py-0.5 rounded border border-gray-800">
                    {col.count}
                  </span>
                </div>

                {/* Candidate Cards in this Stage */}
                <div className="space-y-3 flex-1">
                  {colCandidates.map((cand) => (
                    <motion.div
                      key={cand.id}
                      layout
                      className="card p-3.5 border-gray-800 hover:border-brand-500/50 bg-gray-900/90 space-y-2.5 transition-all text-xs"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-lg bg-brand-600/20 text-brand-300 font-bold flex items-center justify-center text-[10px]">
                            {blindMode ? '#' : cand.avatarInitials}
                          </div>
                          <div>
                            <p className="font-bold text-white text-xs leading-tight">
                              {blindMode ? cand.anonymousId : cand.name}
                            </p>
                            <p className="text-[10px] text-gray-400">{cand.title}</p>
                          </div>
                        </div>
                        <span className="font-mono font-bold text-emerald-400 text-xs">
                          {cand.matchScore}%
                        </span>
                      </div>

                      <div className="p-2 rounded bg-gray-950/80 border border-gray-800/80 text-[11px] text-gray-300">
                        <span className="text-emerald-400 font-semibold">Strong: </span>
                        {cand.keyStrength.slice(0, 50)}...
                      </div>

                      <div className="pt-2 border-t border-gray-800/80 flex items-center justify-between text-[10px] text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {cand.lastActivity}
                        </span>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => onSelectCandidate(cand)}
                            className="text-brand-400 hover:text-white font-medium underline"
                          >
                            Inspect
                          </button>
                          <button
                            onClick={() => moveCandidate(cand.id, 'next')}
                            className="p-1 rounded bg-gray-800 hover:bg-brand-600 text-gray-300 hover:text-white transition-colors"
                            title="Move to Next Stage"
                          >
                            <ChevronRight className="w-3 h-3" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  ))}

                  {colCandidates.length === 0 && (
                    <div className="h-24 border border-dashed border-gray-800/60 rounded-xl flex items-center justify-center text-[11px] text-gray-600">
                      No active candidates
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
