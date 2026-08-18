import { Lock, Database, UserCheck, Key, CheckCircle2 } from 'lucide-react'

export default function SecurityTrust() {
  const securityItems = [
    {
      icon: Lock,
      title: 'Privacy-Conscious Workflows',
      desc: 'Candidate resumes and evaluation records are isolated to your organization workspace. Resumes are not shared or accessible across accounts.',
    },
    {
      icon: Database,
      title: 'Zero Public Model Training',
      desc: 'Your candidate dossiers and evaluation notes remain confidential. Customer data is never used to train public foundation AI models.',
    },
    {
      icon: Key,
      title: 'Role-Based Product Access',
      desc: 'Architected with granular permission boundaries between Technical Interviewers, Hiring Managers, and Recruiting Admins.',
    },
    {
      icon: UserCheck,
      title: 'Candidate Data Controls',
      desc: 'Configurable data retention schedules and deletion protocols supporting applicant privacy and GDPR compliance principles.',
    },
  ]

  return (
    <section id="security-trust" className="py-20 md:py-28 relative bg-gray-950/40 border-t border-gray-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <span className="section-label mb-3 inline-flex">
            Data Governance & Trust
          </span>
          <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
            Built for sensitive{' '}
            <span className="italic font-serif font-normal text-gray-400">
              hiring decisions.
            </span>
          </h2>
          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            We treat applicant and evaluation data with strict architectural boundaries.
            No unauthorized model training, no cross-tenant leaks, and transparent retention controls.
          </p>
        </div>

        {/* 4 Clean Cards (Section 18) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 max-w-4xl mx-auto">
          {securityItems.map((item) => {
            const Icon = item.icon
            return (
              <div
                key={item.title}
                className="card p-5 sm:p-6 border border-gray-800/90 bg-gray-900/60 space-y-2.5 hover:border-gray-700 transition-colors"
              >
                <div className="w-8 h-8 rounded-lg bg-gray-800 border border-gray-700/80 flex items-center justify-center text-white">
                  <Icon className="w-4 h-4" />
                </div>
                <h3 className="text-sm font-bold text-white">{item.title}</h3>
                <p className="text-xs text-gray-400 leading-relaxed">{item.desc}</p>
              </div>
            )
          })}
        </div>

        {/* Honest Trust Indicators */}
        <div className="mt-10 p-3.5 rounded-xl bg-gray-900 border border-gray-800 max-w-3xl mx-auto flex flex-wrap items-center justify-center gap-5 text-xs text-gray-400">
          <span className="flex items-center gap-1.5 font-medium text-gray-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Tenant Data Isolation
          </span>
          <span className="flex items-center gap-1.5 font-medium text-gray-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Privacy-First Retention
          </span>
          <span className="flex items-center gap-1.5 font-medium text-gray-300">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Blind Screening Architecture
          </span>
        </div>
      </div>
    </section>
  )
}
