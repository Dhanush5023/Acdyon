import { useState } from 'react'
import { Check, ShieldAlert, Cpu } from 'lucide-react'

export default function ContextualMatching() {
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null)

  const skillComparisons: Record<string, { ats: string; acdyon: string }> = {
    PyTorch: {
      ats: 'Keyword string "PyTorch" detected in skills list (1 mention)',
      acdyon: 'Built & fine-tuned Transformer model deployed to 4M+ daily queries (<45ms SLA)',
    },
    AWS: {
      ats: 'Keyword string "AWS" detected (2 mentions)',
      acdyon: 'Architected production SageMaker endpoints and ECS automated retraining',
    },
    MLOps: {
      ats: 'Keyword string "MLOps" found without verifying deployment ownership',
      acdyon: 'Implemented MLflow model registry and automated Feast feature store pipelines',
    },
    Python: {
      ats: 'Keyword string "Python" detected (4 mentions)',
      acdyon: '5.2 years writing high-throughput, tested production backend and model code',
    },
  }

  const activeCompare = hoveredSkill ? skillComparisons[hoveredSkill] : null

  return (
    <section id="contextual-matching" className="py-20 md:py-28 relative bg-gray-950/60 border-y border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-label mb-3 inline-flex">
            Core Differentiation
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Keywords tell you what someone mentioned.<br />
            <span className="italic font-serif font-normal text-gray-400">
              Context tells you what they actually did.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Hover over any technical requirement below to observe how traditional ATS systems perform superficial string matches versus how AcdyON extracts verified production evidence.
          </p>
        </div>

        {/* Side by Side Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch max-w-5xl mx-auto">
          {/* Panel 1: Traditional ATS */}
          <div className="card p-6 sm:p-8 bg-gray-950/80 border-gray-800 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/10 border border-rose-500/20 flex items-center justify-center">
                    <ShieldAlert className="w-4 h-4 text-rose-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">Traditional ATS</h3>
                    <p className="text-[11px] text-gray-500">Surface Keyword String Matching</p>
                  </div>
                </div>
                <span className="text-[10px] font-semibold px-2.5 py-1 rounded bg-rose-500/10 border border-rose-500/30 text-rose-300 font-mono">
                  Keyword Match
                </span>
              </div>

              {/* Keyword List */}
              <div className="space-y-2 mb-6">
                <p className="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-2">
                  Scanned Resume Keywords (Hover to test):
                </p>
                <div className="grid grid-cols-2 gap-2">
                  {['PyTorch', 'AWS', 'MLOps', 'Python'].map((kw) => (
                    <button
                      key={kw}
                      type="button"
                      onMouseEnter={() => setHoveredSkill(kw)}
                      onMouseLeave={() => setHoveredSkill(null)}
                      className={`p-2.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                        hoveredSkill === kw
                          ? 'bg-rose-950/40 border-rose-500/40 text-white'
                          : 'bg-gray-900 border-gray-800 text-gray-300 hover:border-gray-700'
                      }`}
                    >
                      <span className="text-xs font-mono">{kw}</span>
                      <Check className="w-3.5 h-3.5 text-emerald-400" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-gray-900/60 border border-gray-800 space-y-2 text-xs min-h-[90px]">
                {activeCompare ? (
                  <div>
                    <span className="text-[10px] uppercase font-bold text-rose-400 block mb-1">ATS Interpretation:</span>
                    <p className="text-gray-300">{activeCompare.ats}</p>
                  </div>
                ) : (
                  <p className="text-gray-400">
                    <strong className="text-white">Mechanism:</strong> Passes candidate because words appear in document text without assessing real production experience.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-400">ATS Verdict</span>
              <span className="text-xs font-bold text-rose-400 font-mono">Surface Match (Passes without Evidence)</span>
            </div>
          </div>

          {/* Panel 2: AcdyON AI Contextual Matching */}
          <div className="card-premium p-6 sm:p-8 border-gray-800 glow-border flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 border-b border-gray-800 mb-6">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center">
                    <Cpu className="w-4 h-4 text-emerald-400" />
                  </div>
                  <div>
                    <h3 className="text-xs font-bold text-white uppercase tracking-wider">AcdyON AI</h3>
                    <p className="text-[11px] text-gray-400">Contextual Ability Extraction</p>
                  </div>
                </div>
                <span className="badge-success text-[10px] font-mono">
                  Demonstrated Ability
                </span>
              </div>

              {/* Semantic Analysis Box */}
              <div className="mb-6 space-y-3">
                <p className="text-xs font-semibold text-gray-300 uppercase tracking-wider">
                  Semantic Evidence Extraction:
                </p>
                <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 text-xs leading-relaxed text-gray-200 min-h-[140px] flex flex-col justify-center">
                  {activeCompare ? (
                    <div className="space-y-1.5">
                      <span className="text-[10px] uppercase font-bold text-emerald-400 block font-mono">
                        AcdyON Verified Signal ({hoveredSkill}):
                      </span>
                      <p className="italic text-gray-200 border-l-2 border-emerald-400 pl-3">
                        "{activeCompare.acdyon}"
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <p className="italic text-gray-300 border-l-2 border-brand-500 pl-3">
                        "Candidate built and deployed a real-time fraud detection system using PyTorch and AWS,
                        demonstrating production ML, model deployment, monitoring, and cloud infrastructure experience."
                      </p>
                      <span className="text-[11px] text-emerald-400 block pt-1 font-mono">
                        ✓ Production Deployment & SLA Verified
                      </span>
                    </div>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-xl bg-gray-950 border border-gray-800 text-xs text-gray-300">
                ✓ Evaluates what the candidate delivered rather than raw keyword density.
              </div>
            </div>

            <div className="mt-8 pt-4 border-t border-gray-800 flex items-center justify-between">
              <span className="text-xs text-gray-400">AcdyON Verdict</span>
              <span className="text-xs font-extrabold text-emerald-400 font-mono">
                Contextual Match (94% Verified Evidence)
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
