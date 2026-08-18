import { ArrowRight, Play, Check, ChevronRight } from 'lucide-react'
import { motion } from 'framer-motion'
import { Candidate } from '../types'

interface HeroProps {
  candidates: Candidate[]
  onSelectCandidate: (c: Candidate) => void
}

export default function Hero({
  candidates,
  onSelectCandidate,
}: HeroProps) {
  const priya = candidates[0]
  const meera = candidates[1]
  const arjun = candidates[2]

  return (
    <section id="product-demo" className="relative pt-24 sm:pt-32 pb-16 md:pb-24 overflow-hidden">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-20 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split Layout (Section 6) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Copy & CTAs (6 cols) */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35 }}
            >
              <span className="section-label">
                AI Hiring Intelligence
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.06 }}
              className="hero-headline text-4xl sm:text-5xl md:text-6xl lg:text-[68px]"
            >
              Hire based on ability,<br />
              <span className="text-gray-400 font-serif italic font-normal">
                not keywords.
              </span>
            </motion.h1>

            {/* Supporting Copy */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.12 }}
              className="text-base sm:text-lg text-gray-400 font-normal leading-relaxed max-w-xl"
            >
              AcdyON AI analyzes resumes, projects, experience, and role requirements to identify candidates based on demonstrated ability — not just keyword matches.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.18 }}
              className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-2"
            >
              <a
                href="#early-access-form"
                className="btn-primary text-xs sm:text-sm py-3 px-6 font-bold"
              >
                Get Early Access
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#explainable-scoring"
                className="btn-secondary text-xs sm:text-sm py-3 px-5 font-semibold"
              >
                <Play className="w-3.5 h-3.5 text-gray-400 fill-gray-400/20" />
                Explore the Demo
              </a>
            </motion.div>

            {/* Trust Note */}
            <div className="pt-4 border-t border-gray-800/80 text-xs text-gray-500 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>Interactive preview below with 248 sample candidate profiles</span>
            </div>
          </div>

          {/* RIGHT: Live Recruiter Workspace Preview (6 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.15 }}
            className="lg:col-span-6"
          >
            <div className="card-premium border border-gray-800 shadow-2xl overflow-hidden">
              {/* Card Header */}
              <div className="px-5 py-3.5 bg-gray-950/90 border-b border-gray-800/80 flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-white">Senior ML Engineer</span>
                    <span className="text-xs text-gray-500">· Bangalore</span>
                  </div>
                  <p className="text-[11px] text-gray-400">Interactive demo · 248 sample candidates analyzed</p>
                </div>
                <span className="badge-neutral text-[10px] font-mono">
                  Sample Workspace
                </span>
              </div>

              {/* Candidates List in Workspace */}
              <div className="p-4 sm:p-5 bg-[#030712]/95 space-y-3">
                {/* 01. Priya S. (Expanded Primary Candidate) */}
                <div className="p-4 rounded-xl bg-gray-900/90 border border-gray-700/80 hover:border-gray-600 transition-all space-y-3">
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-bold text-gray-500">01</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4 className="text-sm font-bold text-white">{priya.name}</h4>
                          <span className="text-xs text-gray-400">({priya.title})</span>
                        </div>
                        <span className="badge-success text-[10px] font-semibold mt-0.5 inline-block">
                          Strong Match
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-lg font-black font-mono text-emerald-400 block leading-tight">
                        {priya.matchScore}%
                      </span>
                      <span className="text-[10px] uppercase tracking-wider text-gray-500 font-bold">Match</span>
                    </div>
                  </div>

                  {/* Dimension Bars */}
                  <div className="grid grid-cols-3 gap-2 pt-1">
                    <div className="p-2 rounded bg-gray-950 border border-gray-800 text-[11px]">
                      <span className="text-gray-400 block text-[10px]">Required Skills</span>
                      <span className="font-mono font-bold text-white">98%</span>
                    </div>
                    <div className="p-2 rounded bg-gray-950 border border-gray-800 text-[11px]">
                      <span className="text-gray-400 block text-[10px]">Experience</span>
                      <span className="font-mono font-bold text-white">92%</span>
                    </div>
                    <div className="p-2 rounded bg-gray-950 border border-gray-800 text-[11px]">
                      <span className="text-gray-400 block text-[10px]">Projects</span>
                      <span className="font-mono font-bold text-white">95%</span>
                    </div>
                  </div>

                  {/* Skills checklist */}
                  <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
                    <span className="badge-neutral bg-gray-950 text-gray-200">
                      <Check className="w-3 h-3 text-emerald-400" /> PyTorch
                    </span>
                    <span className="badge-neutral bg-gray-950 text-gray-200">
                      <Check className="w-3 h-3 text-emerald-400" /> MLOps
                    </span>
                    <span className="badge-neutral bg-gray-950 text-gray-200">
                      <Check className="w-3 h-3 text-emerald-400" /> AWS
                    </span>
                    <span className="badge-neutral bg-gray-950 text-amber-300">
                      <span className="text-xs">△</span> Kubernetes
                    </span>
                  </div>

                  <div className="pt-2 border-t border-gray-800 flex justify-end">
                    <button
                      onClick={() => onSelectCandidate(priya)}
                      className="btn-primary text-xs py-1.5 px-3 font-semibold"
                    >
                      <span>View Intelligence</span>
                      <ChevronRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 02. Meera T. (Compact) */}
                <div className="p-3.5 rounded-xl bg-gray-900/60 border border-gray-800 hover:border-gray-700 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gray-500">02</span>
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white">{meera.name}</span>
                      <span className="text-xs text-gray-400 ml-1.5">({meera.title})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-emerald-400 text-xs sm:text-sm">
                      {meera.matchScore}% MATCH
                    </span>
                    <button
                      onClick={() => onSelectCandidate(meera)}
                      className="btn-ghost text-[11px] py-1 px-2.5 bg-gray-950 border border-gray-800"
                    >
                      Inspect
                    </button>
                  </div>
                </div>

                {/* 03. Arjun K. (Compact) */}
                <div className="p-3.5 rounded-xl bg-gray-900/60 border border-gray-800 hover:border-gray-700 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-xs font-bold text-gray-500">03</span>
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white">{arjun.name}</span>
                      <span className="text-xs text-gray-400 ml-1.5">({arjun.title})</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="font-mono font-bold text-emerald-400 text-xs sm:text-sm">
                      {arjun.matchScore}% MATCH
                    </span>
                    <button
                      onClick={() => onSelectCandidate(arjun)}
                      className="btn-ghost text-[11px] py-1 px-2.5 bg-gray-950 border border-gray-800"
                    >
                      Inspect
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
