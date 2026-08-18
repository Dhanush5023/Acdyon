import { useState } from 'react'
import { ArrowRight, Mail, CheckCircle2, Loader2, Building, Users, Briefcase } from 'lucide-react'
import { motion } from 'framer-motion'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [company, setCompany] = useState('')
  const [volume, setVolume] = useState('5-20 hires/year')
  const [roles, setRoles] = useState('AI & Machine Learning')
  const [status, setStatus] = useState<'idle' | 'loading' | 'done'>('idle')
  const [error, setError] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid work email.')
      return
    }
    if (!company) {
      setError('Please enter your company name.')
      return
    }
    setError('')
    setStatus('loading')
    setTimeout(() => setStatus('done'), 1000)
  }

  return (
    <section id="early-access-form" className="py-20 md:py-28 relative overflow-hidden bg-gray-950/80 border-t border-gray-800/80">
      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="section-label mb-4 inline-flex">
          Early Access Program
        </span>

        <h2 className="section-headline text-3xl sm:text-4xl md:text-5xl mb-4">
          Build your next team with{' '}
          <span className="italic font-serif font-normal text-brand-300">
            better hiring intelligence.
          </span>
        </h2>

        <p className="text-gray-400 text-sm sm:text-base mb-10 max-w-2xl mx-auto leading-relaxed">
          Join the early-access program and help shape AcdyON before public launch.
          Test our contextual ranking on your active job descriptions.
        </p>

        {/* Form / Success State */}
        {status === 'done' ? (
          <div className="card-premium p-8 max-w-lg mx-auto border-emerald-500/30 text-center space-y-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto text-emerald-400">
              <CheckCircle2 className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-white">Application Received</h3>
            <p className="text-xs text-gray-300">
              Thank you for applying for early access for <strong className="text-white">{company}</strong>. We will reach out to <span className="text-brand-300">{email}</span> with onboarding instructions.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="card-premium p-6 sm:p-8 max-w-xl mx-auto border border-gray-800 space-y-4 text-left">
            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                Work Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => { setEmail(e.target.value); setError('') }}
                  placeholder="name@company.com"
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-500"
                  disabled={status === 'loading'}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Company Name
                </label>
                <div className="relative">
                  <Building className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    value={company}
                    onChange={(e) => { setCompany(e.target.value); setError('') }}
                    placeholder="Acme Inc"
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-brand-500"
                    disabled={status === 'loading'}
                  />
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                  Annual Hiring Volume
                </label>
                <div className="relative">
                  <Users className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <select
                    value={volume}
                    onChange={(e) => setVolume(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                    disabled={status === 'loading'}
                  >
                    <option value="1-5 hires/year">1–5 hires/year</option>
                    <option value="5-20 hires/year">5–20 hires/year</option>
                    <option value="20-50 hires/year">20–50 hires/year</option>
                    <option value="50+ hires/year">50+ hires/year</option>
                  </select>
                </div>
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-bold text-gray-300 uppercase tracking-wider">
                Primary Hiring Focus
              </label>
              <div className="relative">
                <Briefcase className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                <select
                  value={roles}
                  onChange={(e) => setRoles(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-gray-950 border border-gray-800 rounded-xl text-xs text-white focus:outline-none focus:ring-2 focus:ring-brand-500"
                  disabled={status === 'loading'}
                >
                  <option value="AI & Machine Learning">AI & Machine Learning Engineers</option>
                  <option value="Fullstack & Backend">Fullstack & Backend Engineering</option>
                  <option value="Data & Cloud Infrastructure">Data & Cloud Infrastructure</option>
                </select>
              </div>
            </div>

            {error && (
              <p className="text-xs text-rose-400 font-medium">{error}</p>
            )}

            <button
              type="submit"
              disabled={status === 'loading'}
              className="btn-primary w-full py-3 text-xs font-bold justify-center"
            >
              {status === 'loading' ? (
                <span className="flex items-center gap-2">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </span>
              ) : (
                <span className="flex items-center gap-2">
                  Request Early Access
                  <ArrowRight className="w-4 h-4" />
                </span>
              )}
            </button>

            <p className="text-[11px] text-gray-500 text-center pt-1 font-normal">
              No credit card required · Privacy-first candidate handling
            </p>
          </form>
        )}
      </div>
    </section>
  )
}
