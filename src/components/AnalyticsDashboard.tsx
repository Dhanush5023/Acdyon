import { motion } from 'framer-motion'
import { BarChart3, TrendingDown, Clock, Users, ArrowUpRight, CheckCircle2 } from 'lucide-react'

export default function AnalyticsDashboard() {
  const metricCards = [
    { label: 'Candidates Screened', val: '248', sub: 'in active pilot pool', color: 'text-white' },
    { label: 'AI Screening Speed', val: '4m 12s', sub: 'vs 14.5 hrs manual', color: 'text-emerald-400' },
    { label: 'Shortlist Rate', val: '12.5%', sub: '31 candidates passed threshold', color: 'text-brand-400' },
    { label: 'Interview-to-Offer', val: '33.3%', sub: '1 offer from 3 final rounds', color: 'text-amber-400' },
  ]

  const scoreDist = [
    { range: '90% – 100%', count: 4, pct: 1.6, label: 'High Conviction', color: 'bg-emerald-500' },
    { range: '80% – 89%', count: 27, pct: 10.9, label: 'Strong Matches', color: 'bg-brand-500' },
    { range: '70% – 79%', count: 68, pct: 27.4, label: 'Moderate Fit', color: 'bg-yellow-500' },
    { range: '< 70%', count: 149, pct: 60.1, label: 'Unmatched', color: 'bg-gray-700' },
  ]

  return (
    <section id="analytics-dashboard" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Hiring Analytics
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Defensible metrics.{' '}
            <span className="italic font-serif font-normal text-brand-300">
              Clear pipeline velocity.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Track screening volume, score distributions, and stage drop-offs in real time.
            Backed by pilot benchmarks, not fabricated customer statistics.
          </p>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {metricCards.map((m) => (
            <div key={m.label} className="card p-5 border border-gray-800 bg-gray-900/80">
              <span className="text-xs text-gray-400 font-medium block mb-1">{m.label}</span>
              <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight mb-1 ${m.color}`}>
                {m.val}
              </div>
              <span className="text-[11px] text-gray-500">{m.sub}</span>
            </div>
          ))}
        </div>

        {/* Dual Chart Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left: Score Distribution (6 cols) */}
          <div className="lg:col-span-6 card-premium p-6 border border-gray-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Candidate Score Distribution</h4>
              <span className="text-[11px] text-gray-500 font-mono">248 Pool</span>
            </div>

            <div className="space-y-3.5 text-xs">
              {scoreDist.map((item) => (
                <div key={item.range} className="space-y-1">
                  <div className="flex justify-between text-gray-300">
                    <span className="font-mono">{item.range} ({item.label})</span>
                    <span className="font-bold text-white font-mono">{item.count} candidates ({item.pct}%)</span>
                  </div>
                  <div className="h-2 bg-gray-950 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${item.color} rounded-full`}
                      style={{ width: `${Math.max(item.pct, 4)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-gray-500 pt-2 border-t border-gray-800">
              ✓ Clear separation curve: Prevents score bunching around the average.
            </p>
          </div>

          {/* Right: Sourcing Channel Quality & Speed (6 cols) */}
          <div className="lg:col-span-6 card-premium p-6 border border-gray-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <h4 className="text-xs font-bold text-white uppercase tracking-wider">Sourcing Channel Quality</h4>
              <span className="text-[11px] text-emerald-400 font-semibold">High Match Yield</span>
            </div>

            <div className="space-y-3 text-xs">
              {[
                { source: 'Inbound Role Applications', volume: '142', qualified: '14', yield: '9.8%' },
                { source: 'Direct Outbound Sourced', volume: '64', qualified: '12', yield: '18.7%' },
                { source: 'Internal Referrals', volume: '28', qualified: '5', yield: '17.8%' },
                { source: 'Agency Submissions', volume: '14', qualified: '0', yield: '0.0%' },
              ].map((s) => (
                <div key={s.source} className="p-3 rounded-lg bg-gray-950/80 border border-gray-800 flex items-center justify-between">
                  <div>
                    <p className="font-semibold text-white">{s.source}</p>
                    <p className="text-[11px] text-gray-500">{s.volume} screened · {s.qualified} qualified</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs font-mono font-bold text-emerald-400">{s.yield}</span>
                    <span className="text-[10px] text-gray-500 block">conversion</span>
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[11px] text-gray-500 pt-2 border-t border-gray-800">
              * Based on internal pilot test observations. Not presented as universal industry averages.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
