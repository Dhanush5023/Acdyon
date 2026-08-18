import { motion } from 'framer-motion'
import { ATS_VS_ACDYON_COMPARISON } from '../data/mockData'
import { Check, X, ArrowRight, ShieldAlert, Cpu } from 'lucide-react'

export default function ATSComparison() {
  return (
    <section className="py-20 md:py-28 relative bg-gray-950/60 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="section-label mb-3 inline-flex">
            Architecture Comparison
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Traditional ATS vs{' '}
            <span className="italic font-serif font-normal text-brand-300">
              AcdyON AI.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Legacy recruiting software was designed as a static filing cabinet. AcdyON is built
            from the ground up as a hiring intelligence engine.
          </p>
        </div>

        {/* Comparison Grid */}
        <div className="max-w-5xl mx-auto card-premium overflow-hidden border border-gray-800 shadow-2xl">
          <div className="grid grid-cols-1 md:grid-cols-12 bg-gray-950 border-b border-gray-800 font-bold text-xs uppercase tracking-wider text-gray-400">
            <div className="md:col-span-4 p-4 sm:p-5">Capability</div>
            <div className="md:col-span-4 p-4 sm:p-5 border-t md:border-t-0 md:border-l border-gray-800 text-rose-400 flex items-center gap-1.5">
              <ShieldAlert className="w-4 h-4" /> Traditional ATS
            </div>
            <div className="md:col-span-4 p-4 sm:p-5 border-t md:border-t-0 md:border-l border-gray-800 text-brand-300 flex items-center gap-1.5 bg-brand-950/20">
              <Cpu className="w-4 h-4 text-brand-400" /> AcdyON AI
            </div>
          </div>

          <div className="divide-y divide-gray-800 text-xs sm:text-sm">
            {ATS_VS_ACDYON_COMPARISON.map((row, idx) => (
              <div
                key={row.feature}
                className={`grid grid-cols-1 md:grid-cols-12 items-stretch ${
                  idx % 2 === 0 ? 'bg-gray-900/30' : 'bg-gray-950/30'
                }`}
              >
                <div className="md:col-span-4 p-4 sm:p-5 font-semibold text-white bg-gray-950/40">
                  {row.feature}
                </div>
                <div className="md:col-span-4 p-4 sm:p-5 text-gray-400 border-t md:border-t-0 md:border-l border-gray-800 text-xs leading-relaxed">
                  <div className="flex items-start gap-2">
                    <X className="w-3.5 h-3.5 text-rose-500 mt-0.5 flex-shrink-0" />
                    <span>{row.ats}</span>
                  </div>
                </div>
                <div className="md:col-span-4 p-4 sm:p-5 text-gray-200 border-t md:border-t-0 md:border-l border-gray-800 text-xs leading-relaxed bg-brand-950/10">
                  <div className="flex items-start gap-2">
                    <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span className="font-medium text-gray-100">{row.acdyon}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
