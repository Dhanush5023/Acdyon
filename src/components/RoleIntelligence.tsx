import { useState } from 'react'
import { FileText, Sliders, RefreshCw, Cpu, Check } from 'lucide-react'
import { JobRole } from '../types'

interface RoleIntelligenceProps {
  job: JobRole
  onWeightsChange?: (weights: JobRole['weights']) => void
}

export default function RoleIntelligence({ job, onWeightsChange }: RoleIntelligenceProps) {
  const [weights, setWeights] = useState(job.weights)
  const [recalculating, setRecalculating] = useState(false)

  const handleSliderChange = (key: keyof JobRole['weights'], val: number) => {
    const next = { ...weights, [key]: val }
    setWeights(next)
    setRecalculating(true)
    if (onWeightsChange) onWeightsChange(next)
    setTimeout(() => setRecalculating(false), 300)
  }

  return (
    <section id="role-intelligence" className="py-20 md:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            JD Intelligence & Tuning
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            AcdyON understands the role.{' '}
            <span className="italic font-serif font-normal text-brand-300">
              Then lets you tune priorities.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Upload any job description. AcdyON extracts required competencies and lets you dynamically tune
            scoring weights to match your specific team focus.
          </p>
        </div>

        {/* 2-Column Interface */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          {/* Left: Extracted Role Intelligence (7 cols) */}
          <div className="lg:col-span-7 card-premium p-6 sm:p-8 border border-gray-800 space-y-6">
            <div className="flex items-center justify-between pb-4 border-b border-gray-800">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-brand-500/10 border border-brand-500/20 flex items-center justify-center">
                  <FileText className="w-5 h-5 text-brand-400" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-white font-mono">ML_Engineer_JD.pdf</h3>
                  <p className="text-xs text-gray-500">Sample Upload · Competencies Extracted</p>
                </div>
              </div>
              <span className="badge-success text-xs font-mono">Scoring Active</span>
            </div>

            {/* Categorized Skills Extraction */}
            <div className="space-y-4 text-xs">
              {/* Required */}
              <div>
                <p className="font-bold text-gray-300 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Required Core (Non-Negotiable)
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.requiredSkills.map((sk) => (
                    <span key={sk} className="badge-neutral bg-gray-900 border-gray-700 text-gray-200">
                      <Check className="w-3 h-3 text-emerald-400" />
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* High Importance */}
              <div>
                <p className="font-bold text-gray-300 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-brand-400" />
                  High Importance
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.highImportance.map((sk) => (
                    <span key={sk} className="badge-neutral bg-brand-950/40 border-brand-800/50 text-brand-200">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>

              {/* Nice to Have */}
              <div>
                <p className="font-bold text-gray-400 uppercase tracking-wider text-[11px] mb-2 flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-gray-500" />
                  Nice to Have (Optional)
                </p>
                <div className="flex flex-wrap gap-2">
                  {job.niceToHave.map((sk) => (
                    <span key={sk} className="badge-neutral bg-gray-950 border-gray-800 text-gray-400">
                      {sk}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="p-3.5 rounded-xl bg-gray-950 border border-gray-800 flex items-center justify-between text-xs text-gray-400">
              <div className="flex items-center gap-2">
                <Cpu className="w-4 h-4 text-emerald-400" />
                <span>AI scoring model calibrated for 248 sample applicants</span>
              </div>
              <span className="text-emerald-400 font-mono font-bold">Ready</span>
            </div>
          </div>

          {/* Right: Live Interactive Weight Sliders (5 cols) */}
          <div className="lg:col-span-5 card p-6 sm:p-7 border border-brand-500/30 bg-gray-900/90 space-y-6">
            <div className="flex items-center justify-between pb-3 border-b border-gray-800">
              <div className="flex items-center gap-2">
                <Sliders className="w-4 h-4 text-brand-400" />
                <h4 className="text-xs font-bold text-white uppercase tracking-wider">Dynamic Weight Controls</h4>
              </div>
              {recalculating && (
                <span className="text-[11px] text-brand-300 flex items-center gap-1">
                  <RefreshCw className="w-3 h-3 animate-spin" /> Recalculating...
                </span>
              )}
            </div>

            <p className="text-xs text-gray-400">
              Drag sliders to shift priority. Candidate scores recalculate automatically based on your customized weighting.
            </p>

            <div className="space-y-4">
              {/* Slider 1: Production ML */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-200 font-medium">Production ML & Deployment</span>
                  <span className="font-mono text-brand-400 font-bold">{weights.productionML}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={weights.productionML}
                  onChange={(e) => handleSliderChange('productionML', Number(e.target.value))}
                  className="w-full accent-brand-500 bg-gray-800 cursor-pointer h-1.5 rounded-lg"
                />
              </div>

              {/* Slider 2: Cloud / MLOps */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-200 font-medium">Cloud & MLOps Pipelines</span>
                  <span className="font-mono text-brand-400 font-bold">{weights.cloudMLOps}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={weights.cloudMLOps}
                  onChange={(e) => handleSliderChange('cloudMLOps', Number(e.target.value))}
                  className="w-full accent-brand-500 bg-gray-800 cursor-pointer h-1.5 rounded-lg"
                />
              </div>

              {/* Slider 3: Research Depth */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-200 font-medium">Research & Algorithmic Depth</span>
                  <span className="font-mono text-brand-400 font-bold">{weights.research}%</span>
                </div>
                <input
                  type="range"
                  min="20"
                  max="100"
                  value={weights.research}
                  onChange={(e) => handleSliderChange('research', Number(e.target.value))}
                  className="w-full accent-brand-500 bg-gray-800 cursor-pointer h-1.5 rounded-lg"
                />
              </div>

              {/* Slider 4: Leadership */}
              <div className="space-y-1.5">
                <div className="flex justify-between text-xs">
                  <span className="text-gray-200 font-medium">Engineering Leadership</span>
                  <span className="font-mono text-brand-400 font-bold">{weights.leadership}%</span>
                </div>
                <input
                  type="range"
                  min="10"
                  max="100"
                  value={weights.leadership}
                  onChange={(e) => handleSliderChange('leadership', Number(e.target.value))}
                  className="w-full accent-brand-500 bg-gray-800 cursor-pointer h-1.5 rounded-lg"
                />
              </div>
            </div>

            <div className="pt-2 border-t border-gray-800 text-[11px] text-gray-500">
              ✓ Puts hiring managers in direct control of scoring priorities.
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
