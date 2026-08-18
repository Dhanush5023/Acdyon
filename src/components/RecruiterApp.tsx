import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  LayoutDashboard,
  Briefcase,
  Users,
  GitPullRequest,
  MessageSquare,
  BarChart3,
  Settings,
  Search,
  Filter,
  ArrowRight,
  Sparkles,
  Check,
  EyeOff,
  Eye,
  Plus,
  Clock,
  ShieldCheck,
  FileText,
  Sliders,
  ChevronRight,
  Layers,
  Save,
  Star,
  ExternalLink,
} from 'lucide-react'
import { Candidate, JobRole, PipelineStageId } from '../types'
import CandidateModal from './CandidateModal'

interface RecruiterAppProps {
  candidates: Candidate[]
  job: JobRole
  blindMode: boolean
  setBlindMode: (val: boolean) => void
  onExitToLanding: () => void
}

type TabType = 'overview' | 'jobs' | 'candidates' | 'pipeline' | 'interviews' | 'analytics' | 'settings'

export default function RecruiterApp({
  candidates,
  job,
  blindMode,
  setBlindMode,
  onExitToLanding,
}: RecruiterAppProps) {
  const [activeTab, setActiveTab] = useState<TabType>('overview')
  const [candidateList, setCandidateList] = useState<Candidate[]>(candidates)
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [scoreFilter, setScoreFilter] = useState<number>(0)
  const [activeJob, setActiveJob] = useState<JobRole>(job)

  const filteredCandidates = candidateList.filter((c) => {
    const matchSearch =
      c.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      c.anonymousId.toLowerCase().includes(searchQuery.toLowerCase())
    const matchScore = c.matchScore >= scoreFilter
    return matchSearch && matchScore
  })

  const handleUpdateStage = (candidateId: string, newStage: PipelineStageId) => {
    setCandidateList((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, stage: newStage, lastActivity: 'Just now' } : c))
    )
  }

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 flex flex-col pt-16">
      {/* Subheader Navigation Bar */}
      <div className="bg-gray-950/90 border-b border-gray-800 px-4 sm:px-6 py-3 flex flex-wrap items-center justify-between gap-4 sticky top-16 z-40 backdrop-blur-md">
        <div className="flex items-center gap-3">
          <button
            onClick={onExitToLanding}
            className="text-xs text-gray-400 hover:text-white flex items-center gap-1 font-medium mr-2"
          >
            ← Back to Marketing Site
          </button>
          <span className="text-gray-700">|</span>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Recruiter Workspace Portal
            </span>
          </div>
          <span className="badge-neutral text-[11px] font-mono hidden sm:inline">
            Active: {activeJob.title}
          </span>
        </div>

        {/* Global Controls */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setBlindMode(!blindMode)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-xs font-semibold transition-all ${
              blindMode
                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                : 'bg-gray-900 border-gray-800 text-gray-400 hover:text-white'
            }`}
          >
            {blindMode ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
            <span>Blind Screening: {blindMode ? 'ACTIVE' : 'OFF'}</span>
          </button>
        </div>
      </div>

      {/* Main App Layout */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Sidebar Navigation (3 cols) */}
        <div className="lg:col-span-3 space-y-1">
          {[
            { id: 'overview', label: 'Overview Dashboard', icon: LayoutDashboard },
            { id: 'jobs', label: 'Active Jobs & Roles', icon: Briefcase, count: 1 },
            { id: 'candidates', label: 'Candidate Directory', icon: Users, count: candidateList.length },
            { id: 'pipeline', label: 'Pipeline Kanban', icon: GitPullRequest, count: 8 },
            { id: 'interviews', label: 'Interview Intelligence', icon: MessageSquare },
            { id: 'analytics', label: 'Hiring Analytics', icon: BarChart3 },
            { id: 'settings', label: 'Organization Settings', icon: Settings },
          ].map((tab) => {
            const Icon = tab.icon
            const isActive = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as TabType)}
                className={`w-full flex items-center justify-between p-3 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-brand-600 text-white shadow-lg shadow-brand-900/30'
                    : 'text-gray-400 hover:bg-gray-900/80 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </div>
                {tab.count !== undefined && (
                  <span
                    className={`text-[10px] font-mono px-2 py-0.5 rounded-full ${
                      isActive ? 'bg-brand-800 text-white' : 'bg-gray-800 text-gray-400'
                    }`}
                  >
                    {tab.count}
                  </span>
                )}
              </button>
            )
          })}

          <div className="mt-8 p-4 rounded-xl bg-gray-950 border border-gray-800/80 space-y-2 text-xs">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <ShieldCheck className="w-4 h-4" />
              <span>Enterprise Mode</span>
            </div>
            <p className="text-[11px] text-gray-500">
              Role isolation active. No external data leakage. All evaluations recorded to audit logs.
            </p>
          </div>
        </div>

        {/* Content Pane (9 cols) */}
        <div className="lg:col-span-9 space-y-6">
          {/* TAB 1: OVERVIEW DASHBOARD */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              {/* Header Greeting */}
              <div className="card-premium p-6 border border-gray-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl sm:text-2xl font-bold text-white">Good morning, Hiring Team</h2>
                  <p className="text-xs text-gray-400 mt-1">
                    Active role: <strong className="text-white">{activeJob.title}</strong> · 248 resumes analyzed in 4m 12s
                  </p>
                </div>
                <button
                  onClick={() => setActiveTab('candidates')}
                  className="btn-primary text-xs py-2 px-4 whitespace-nowrap self-start sm:self-auto"
                >
                  Review 8 Shortlisted Candidates
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Quick Stat Cards */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                {[
                  { label: 'Total Ingested', val: '248', sub: 'resumes processed' },
                  { label: 'Shortlisted (>85%)', val: '8', sub: 'high conviction' },
                  { label: 'Technical Interviews', val: '3', sub: 'scheduled this week' },
                  { label: 'Offer Stage', val: '1', sub: 'senior ML candidate' },
                ].map((s) => (
                  <div key={s.label} className="card p-4 bg-gray-900/60 border border-gray-800">
                    <span className="text-xs text-gray-400 block mb-1">{s.label}</span>
                    <span className="text-2xl font-black font-mono text-white">{s.val}</span>
                    <span className="text-[10px] text-gray-500 block mt-1">{s.sub}</span>
                  </div>
                ))}
              </div>

              {/* Top Ranked Candidates List */}
              <div className="card-premium p-6 border border-gray-800 space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-sm font-bold text-white uppercase tracking-wider">Top AI Recommendations</h3>
                    <p className="text-xs text-gray-400">Ranked by demonstrated ability & production impact</p>
                  </div>
                  <button
                    onClick={() => setActiveTab('candidates')}
                    className="text-xs text-brand-400 hover:text-brand-300 font-semibold"
                  >
                    View All ({candidateList.length}) →
                  </button>
                </div>

                <div className="space-y-3">
                  {candidateList.slice(0, 3).map((cand, idx) => (
                    <div
                      key={cand.id}
                      className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-brand-500/40 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="flex items-start gap-3">
                        <div className="w-9 h-9 rounded-xl bg-brand-900/40 text-brand-300 font-bold flex items-center justify-center text-xs flex-shrink-0">
                          {blindMode ? `#${idx + 1}` : cand.avatarInitials}
                        </div>
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-white text-sm">
                              {blindMode ? cand.anonymousId : cand.name}
                            </span>
                            <span className="badge-success text-[10px]">{cand.matchStatus}</span>
                          </div>
                          <p className="text-xs text-gray-400 mt-0.5">{cand.title} · {cand.yearsOfExp} yrs exp</p>
                          <p className="text-[11px] text-emerald-400/90 mt-1">
                            ✓ {cand.keyStrength}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-4 self-end sm:self-center">
                        <div className="text-right">
                          <span className="text-xl font-mono font-black text-emerald-400">{cand.matchScore}%</span>
                          <span className="text-[10px] text-gray-500 block">Match Score</span>
                        </div>
                        <button
                          onClick={() => setSelectedCandidate(cand)}
                          className="btn-primary text-xs py-2 px-3.5"
                        >
                          Inspect Profile
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: ACTIVE JOBS */}
          {activeTab === 'jobs' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">Active Job Requisitions</h3>
                  <p className="text-xs text-gray-400">Manage role requirements, scoring models, and candidate pipelines</p>
                </div>
                <button className="btn-primary text-xs py-2 px-4">
                  <Plus className="w-3.5 h-3.5" />
                  Create New Role
                </button>
              </div>

              <div className="card-premium p-6 border border-gray-800 space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-gray-800">
                  <div>
                    <span className="badge-success text-[10px] mb-1 inline-block">Active Pipeline</span>
                    <h4 className="text-base font-bold text-white">{activeJob.title}</h4>
                    <p className="text-xs text-gray-400">{activeJob.department} · {activeJob.location}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-400 font-mono">ID: {activeJob.id}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
                  <div className="p-3 bg-gray-950 rounded-xl border border-gray-800">
                    <span className="text-xs text-gray-400 block">Total Ingested</span>
                    <span className="text-lg font-mono font-bold text-white">{activeJob.candidateCount}</span>
                  </div>
                  <div className="p-3 bg-gray-950 rounded-xl border border-gray-800">
                    <span className="text-xs text-gray-400 block">Shortlisted</span>
                    <span className="text-lg font-mono font-bold text-brand-400">{activeJob.shortlistedCount}</span>
                  </div>
                  <div className="p-3 bg-gray-950 rounded-xl border border-gray-800">
                    <span className="text-xs text-gray-400 block">Interviews</span>
                    <span className="text-lg font-mono font-bold text-amber-400">{activeJob.interviewCount}</span>
                  </div>
                  <div className="p-3 bg-gray-950 rounded-xl border border-gray-800">
                    <span className="text-xs text-gray-400 block">Offers</span>
                    <span className="text-lg font-mono font-bold text-emerald-400">{activeJob.offerCount}</span>
                  </div>
                </div>

                <div className="space-y-2 text-xs">
                  <span className="font-bold text-gray-400 uppercase tracking-wider block text-[10px]">
                    Extracted Mandatory Criteria:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {activeJob.requiredSkills.map((sk) => (
                      <span key={sk} className="badge-neutral bg-gray-950 text-gray-200">
                        <Check className="w-3 h-3 text-emerald-400" />
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-800 flex justify-end gap-2 text-xs">
                  <button
                    onClick={() => setActiveTab('candidates')}
                    className="btn-primary text-xs py-2 px-4"
                  >
                    View Role Candidates ({activeJob.candidateCount})
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: CANDIDATES DIRECTORY */}
          {activeTab === 'candidates' && (
            <div className="space-y-4">
              {/* Filter Bar */}
              <div className="flex flex-col sm:flex-row gap-3 items-center justify-between bg-gray-950 p-4 rounded-xl border border-gray-800">
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 text-gray-500 absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search candidate or skill..."
                    className="w-full pl-9 pr-4 py-2 bg-gray-900 border border-gray-800 rounded-lg text-xs text-white placeholder-gray-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
                  />
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-between sm:justify-end text-xs">
                  <div className="flex items-center gap-2">
                    <span className="text-gray-400">Min Score:</span>
                    <select
                      value={scoreFilter}
                      onChange={(e) => setScoreFilter(Number(e.target.value))}
                      className="bg-gray-900 border border-gray-800 rounded-lg px-2.5 py-1.5 text-xs text-white"
                    >
                      <option value={0}>All Scores (0%+)</option>
                      <option value={80}>Strong Matches (80%+)</option>
                      <option value={90}>Top Matches (90%+)</option>
                    </select>
                  </div>
                  <span className="text-xs text-gray-500 font-mono">
                    {filteredCandidates.length} results
                  </span>
                </div>
              </div>

              {/* Candidates Table */}
              <div className="card-premium overflow-x-auto border border-gray-800 shadow-xl">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-gray-800 bg-gray-950 text-gray-400 uppercase tracking-wider text-[10px]">
                      <th className="p-4">Candidate</th>
                      <th className="p-4">Ability Score</th>
                      <th className="p-4">Verified Exp</th>
                      <th className="p-4">Key Strength</th>
                      <th className="p-4">Stage</th>
                      <th className="p-4 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-800/80">
                    {filteredCandidates.map((cand) => (
                      <tr key={cand.id} className="hover:bg-gray-900/50 transition-colors">
                        <td className="p-4">
                          <div className="flex items-center gap-2.5">
                            <div className="w-7 h-7 rounded-lg bg-brand-900/40 text-brand-300 font-bold flex items-center justify-center text-[10px]">
                              {blindMode ? '#' : cand.avatarInitials}
                            </div>
                            <div>
                              <p className="font-bold text-white">
                                {blindMode ? cand.anonymousId : cand.name}
                              </p>
                              <p className="text-[10px] text-gray-400">{cand.title}</p>
                            </div>
                          </div>
                        </td>
                        <td className="p-4">
                          <span className="font-mono font-bold text-emerald-400 text-sm">
                            {cand.matchScore}%
                          </span>
                        </td>
                        <td className="p-4 text-gray-300 font-mono">
                          {cand.yearsOfExp} yrs
                        </td>
                        <td className="p-4 text-gray-300 max-w-xs truncate">
                          {cand.keyStrength}
                        </td>
                        <td className="p-4">
                          <span className="capitalize px-2 py-0.5 rounded bg-gray-800 text-gray-300 border border-gray-700 text-[10px]">
                            {cand.stage}
                          </span>
                        </td>
                        <td className="p-4 text-right">
                          <button
                            onClick={() => setSelectedCandidate(cand)}
                            className="btn-primary text-[11px] py-1.5 px-3"
                          >
                            Inspect
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 4: PIPELINE KANBAN */}
          {activeTab === 'pipeline' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-base font-bold text-white">Recruiter Stage Pipeline</h3>
                  <p className="text-xs text-gray-400">Drag or advance candidates through the structured evaluation loop</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-3.5 overflow-x-auto pb-4">
                {[
                  { id: 'new', title: 'New', count: 156 },
                  { id: 'screened', title: 'AI Screened', count: 31 },
                  { id: 'shortlisted', title: 'Shortlisted', count: 8 },
                  { id: 'interview', title: 'Interview', count: 3 },
                  { id: 'offer', title: 'Offer', count: 1 },
                ].map((col) => {
                  const stageCandidates = candidateList.filter((c) => c.stage === col.id)
                  return (
                    <div key={col.id} className="bg-gray-950 border border-gray-800 rounded-xl p-3 min-w-[200px] flex flex-col space-y-3">
                      <div className="flex items-center justify-between pb-2 border-b border-gray-800">
                        <span className="text-xs font-bold text-white uppercase tracking-wider">{col.title}</span>
                        <span className="text-[10px] font-mono text-gray-400 bg-gray-900 px-1.5 py-0.5 rounded">
                          {stageCandidates.length}
                        </span>
                      </div>

                      <div className="space-y-2 flex-1">
                        {stageCandidates.map((cand) => (
                          <div
                            key={cand.id}
                            className="p-3 bg-gray-900 rounded-lg border border-gray-800 space-y-1.5 text-xs hover:border-brand-500/40 transition-colors"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-bold text-white">{blindMode ? cand.anonymousId : cand.name}</span>
                              <span className="font-mono text-emerald-400 font-bold">{cand.matchScore}%</span>
                            </div>
                            <p className="text-[10px] text-gray-400 line-clamp-1">{cand.keyStrength}</p>
                            <div className="pt-1.5 border-t border-gray-800 flex justify-between items-center text-[10px]">
                              <button
                                onClick={() => setSelectedCandidate(cand)}
                                className="text-brand-400 underline"
                              >
                                View
                              </button>
                              <button
                                onClick={() => handleUpdateStage(cand.id, 'interview')}
                                className="text-gray-400 hover:text-white"
                              >
                                Advance →
                              </button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* TAB 5: INTERVIEW INTELLIGENCE */}
          {activeTab === 'interviews' && (
            <div className="space-y-6">
              <div className="card-premium p-6 border border-gray-800 space-y-4">
                <div className="flex items-center justify-between pb-3 border-b border-gray-800">
                  <div>
                    <h3 className="text-base font-bold text-white">Candidate Interview Guide Generator</h3>
                    <p className="text-xs text-gray-400">Select candidate to review auto-generated technical & behavioural probes</p>
                  </div>
                  <span className="badge-neutral text-xs">Interview Intelligence Engine</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {candidateList.slice(0, 3).map((cand) => (
                    <button
                      key={cand.id}
                      onClick={() => setSelectedCandidate(cand)}
                      className="p-4 rounded-xl bg-gray-950 border border-gray-800 hover:border-brand-500/50 text-left transition-all space-y-1"
                    >
                      <span className="font-mono text-emerald-400 text-xs font-bold block">{cand.matchScore}% Match</span>
                      <p className="font-bold text-white text-sm">{blindMode ? cand.anonymousId : cand.name}</p>
                      <p className="text-[11px] text-gray-400">{cand.title}</p>
                      <span className="text-[10px] text-brand-400 block pt-1">Open 5-Question Guide →</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* TAB 6: HIRING ANALYTICS */}
          {activeTab === 'analytics' && (
            <div className="space-y-6">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
                <div className="card p-4 bg-gray-900/60 border border-gray-800 text-center">
                  <span className="text-xs text-gray-400 block">Screened Volume</span>
                  <span className="text-2xl font-mono font-bold text-white">248</span>
                </div>
                <div className="card p-4 bg-gray-900/60 border border-gray-800 text-center">
                  <span className="text-xs text-gray-400 block">Mean AI Score</span>
                  <span className="text-2xl font-mono font-bold text-brand-400">74.2%</span>
                </div>
                <div className="card p-4 bg-gray-900/60 border border-gray-800 text-center">
                  <span className="text-xs text-gray-400 block">Screening Speed</span>
                  <span className="text-2xl font-mono font-bold text-emerald-400">4m 12s</span>
                </div>
                <div className="card p-4 bg-gray-900/60 border border-gray-800 text-center">
                  <span className="text-xs text-gray-400 block">Pipeline Conversion</span>
                  <span className="text-2xl font-mono font-bold text-amber-400">12.5%</span>
                </div>
              </div>
            </div>
          )}

          {/* TAB 7: ORGANIZATION SETTINGS */}
          {activeTab === 'settings' && (
            <div className="card-premium p-6 border border-gray-800 space-y-6 text-xs">
              <h3 className="text-base font-bold text-white pb-3 border-b border-gray-800">
                Organization & Security Settings
              </h3>

              <div className="space-y-4">
                <div className="flex items-center justify-between p-3.5 bg-gray-950 rounded-xl border border-gray-800">
                  <div>
                    <p className="font-bold text-white">Default Blind Screening</p>
                    <p className="text-gray-400 text-[11px]">Enforce demographic anonymization for all initial stage recruiters</p>
                  </div>
                  <button
                    onClick={() => setBlindMode(!blindMode)}
                    className={`px-3 py-1.5 rounded-lg font-bold ${
                      blindMode ? 'bg-emerald-600 text-white' : 'bg-gray-800 text-gray-300'
                    }`}
                  >
                    {blindMode ? 'ENABLED' : 'DISABLED'}
                  </button>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-gray-950 rounded-xl border border-gray-800">
                  <div>
                    <p className="font-bold text-white">Data Retention Policy</p>
                    <p className="text-gray-400 text-[11px]">Auto-purge unshortlisted applicant resumes after 90 days (GDPR align)</p>
                  </div>
                  <span className="font-mono text-emerald-400 font-bold">90 Days Active</span>
                </div>

                <div className="flex items-center justify-between p-3.5 bg-gray-950 rounded-xl border border-gray-800">
                  <div>
                    <p className="font-bold text-white">Audit Logging Trail</p>
                    <p className="text-gray-400 text-[11px]">Immutable record of all candidate match scores and stage updates</p>
                  </div>
                  <span className="badge-success text-[10px]">Active & Verified</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Candidate Detail Modal */}
      {selectedCandidate && (
        <CandidateModal
          candidate={selectedCandidate}
          blindMode={blindMode}
          onClose={() => setSelectedCandidate(null)}
          onUpdateStage={handleUpdateStage}
        />
      )}
    </div>
  )
}
