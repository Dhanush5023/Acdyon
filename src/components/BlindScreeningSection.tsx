import { EyeOff, Eye, Check, Info } from 'lucide-react'

interface BlindScreeningSectionProps {
  blindMode: boolean
  setBlindMode: (val: boolean) => void
}

export default function BlindScreeningSection({
  blindMode,
  setBlindMode,
}: BlindScreeningSectionProps) {
  return (
    <section id="blind-screening" className="py-20 md:py-28 relative bg-gray-950/40 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Bias-Aware Evaluation
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Identity signals sanitized.{' '}
            <span className="italic font-serif font-normal text-brand-300">
              Ability evidence amplified.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Removes unnecessary identity signals during initial screening while preserving job-relevant evidence.
            We do not claim magical "zero bias"—we provide structural mitigation so decisions rely on verified ability.
          </p>
        </div>

        {/* Interactive Blind Screening Showcase Card */}
        <div className="max-w-4xl mx-auto card-premium p-6 sm:p-8 border border-gray-800 shadow-2xl space-y-6">
          {/* Interactive Switch */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-800">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center border transition-colors ${
                blindMode ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-400' : 'bg-gray-800 border-gray-700 text-gray-400'
              }`}>
                {blindMode ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">Blind Screening Evaluation Mode</h3>
                <p className="text-xs text-gray-400">Toggle to observe how candidate data is sanitized</p>
              </div>
            </div>

            <button
              onClick={() => setBlindMode(!blindMode)}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 border ${
                blindMode
                  ? 'bg-emerald-600 hover:bg-emerald-500 text-white border-emerald-400 shadow-lg shadow-emerald-900/40'
                  : 'bg-gray-800 hover:bg-gray-700 text-gray-300 border-gray-600'
              }`}
            >
              {blindMode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              <span>{blindMode ? 'Blind Mode Active (ON)' : 'Enable Blind Mode (OFF)'}</span>
            </button>
          </div>

          {/* Masked vs Unmasked Comparison View */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Demographic Info Box */}
            <div className="p-4 rounded-xl bg-gray-950 border border-gray-800 space-y-3">
              <h4 className="text-xs font-bold text-gray-400 uppercase tracking-wider">
                Identity & Demographic Metadata
              </h4>

              <div className="space-y-2 text-xs">
                <div className="flex justify-between py-1.5 border-b border-gray-900">
                  <span className="text-gray-500">Candidate Name:</span>
                  <span className={`font-mono font-medium ${blindMode ? 'text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded' : 'text-white'}`}>
                    {blindMode ? 'Candidate #A-1024 [REDACTED]' : 'Priya Sharma'}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-gray-900">
                  <span className="text-gray-500">Profile Photo:</span>
                  <span className={`font-mono ${blindMode ? 'text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded' : 'text-white'}`}>
                    {blindMode ? '[AVATAR MASKED]' : 'avatar_priya.jpg'}
                  </span>
                </div>

                <div className="flex justify-between py-1.5 border-b border-gray-900">
                  <span className="text-gray-500">Graduation Year:</span>
                  <span className={`font-mono ${blindMode ? 'text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded' : 'text-white'}`}>
                    {blindMode ? '[REDACTED TO YEARS OF EXP]' : '2019'}
                  </span>
                </div>

                <div className="flex justify-between py-1.5">
                  <span className="text-gray-500">Demographic Markers:</span>
                  <span className={`font-mono ${blindMode ? 'text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded' : 'text-white'}`}>
                    {blindMode ? '[REDACTED FROM RESUME]' : 'Not evaluated'}
                  </span>
                </div>
              </div>
            </div>

            {/* Preserved Ability Evidence Box */}
            <div className="p-4 rounded-xl bg-gray-950 border border-brand-500/30 space-y-3">
              <h4 className="text-xs font-bold text-brand-300 uppercase tracking-wider flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5 text-emerald-400" /> Preserved Technical Evidence
              </h4>

              <div className="space-y-2 text-xs text-gray-300">
                <p>• <strong>5.2 Years:</strong> Verified commercial ML & MLOps production systems</p>
                <p>• <strong>PyTorch:</strong> Production Transformer ranking architecture deployed</p>
                <p>• <strong>Latency Impact:</strong> Maintained &lt;45ms p99 SLA under 12M queries</p>
                <p>• <strong>Cloud Stack:</strong> AWS SageMaker, ECS, MLflow, Feast Feature Store</p>
              </div>
            </div>
          </div>

          <div className="pt-2 border-t border-gray-800 flex items-center gap-2 text-xs text-gray-400">
            <Info className="w-4 h-4 text-emerald-400 flex-shrink-0" />
            <span>
              Removes unnecessary identity signals during initial screening while preserving job-relevant evidence.
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
