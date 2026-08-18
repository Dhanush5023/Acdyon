import { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ExplainableScoring from './components/ExplainableScoring'
import ContextualMatching from './components/ContextualMatching'
import RoleIntelligence from './components/RoleIntelligence'
import CandidateComparison from './components/CandidateComparison'
import BlindScreeningSection from './components/BlindScreeningSection'
import InterviewIntelligence from './components/InterviewIntelligence'
import ProofSection from './components/ProofSection'
import SecurityTrust from './components/SecurityTrust'
import CTA from './components/CTA'
import Footer from './components/Footer'
import EasterEgg from './components/EasterEgg'
import CandidateModal from './components/CandidateModal'
import { INITIAL_CANDIDATES, INITIAL_JOB } from './data/mockData'
import { Candidate, JobRole } from './types'

export default function App() {
  const [blindMode, setBlindMode] = useState<boolean>(false)
  const [candidates, setCandidates] = useState<Candidate[]>(INITIAL_CANDIDATES)
  const [job, setJob] = useState<JobRole>(INITIAL_JOB)
  const [selectedCandidate, setSelectedCandidate] = useState<Candidate | null>(null)

  const handleSelectCandidate = (cand: Candidate) => {
    setSelectedCandidate(cand)
  }

  const handleWeightsChange = (newWeights: JobRole['weights']) => {
    setJob((prev) => ({ ...prev, weights: newWeights }))
    // Dynamically adjust fit scores based on weighting adjustments
    setCandidates((prev) =>
      prev.map((c) => {
        const delta =
          (newWeights.productionML - 90) * 0.05 +
          (newWeights.research - 60) * (c.id === 'cand-02' ? 0.08 : -0.02) +
          (newWeights.cloudMLOps - 80) * (c.id === 'cand-03' ? 0.07 : 0.01)
        const newScore = Math.min(99, Math.max(60, Math.round(c.matchScore + delta)))
        return { ...c, matchScore: newScore }
      })
    )
  }

  const handleUpdateStage = (candidateId: string, newStage: Candidate['stage']) => {
    setCandidates((prev) =>
      prev.map((c) => (c.id === candidateId ? { ...c, stage: newStage, lastActivity: 'Just now' } : c))
    )
  }

  return (
    <div className="min-h-screen bg-[#030712] text-gray-100 overflow-x-hidden font-sans">
      {/* 1. Navbar */}
      <Navbar
        onOpenCandidateDossier={() => setSelectedCandidate(candidates[0])}
      />

      <main>
        {/* 2. Hero with Split Layout + Live Recruiter Workspace (Section 6 & 7) */}
        <Hero
          candidates={candidates}
          onSelectCandidate={handleSelectCandidate}
        />

        {/* 3. Core Candidate Intelligence & 5-Pillar Score Breakdown (Section 8 & 9) */}
        <ExplainableScoring
          candidate={candidates[0]}
          onGenerateInterviewGuide={() => {
            const el = document.getElementById('interview-intelligence')
            if (el) el.scrollIntoView({ behavior: 'smooth' })
          }}
        />

        {/* 4. Contextual AI Matching vs Traditional Keywords (Section 10) */}
        <ContextualMatching />

        {/* 5. Job Description Intelligence & Dynamic Tuning (Section 12) */}
        <RoleIntelligence
          job={job}
          onWeightsChange={handleWeightsChange}
        />

        {/* 6. Multi-Candidate Side-by-Side Comparison (Section 13) */}
        <CandidateComparison
          candidates={candidates}
          blindMode={blindMode}
          onSelectCandidate={handleSelectCandidate}
        />

        {/* 7. Blind Screening Bias-Aware Evaluation (Section 14) */}
        <BlindScreeningSection
          blindMode={blindMode}
          setBlindMode={setBlindMode}
        />

        {/* 8. Candidate Interview Guide Intelligence (Section 15) */}
        <InterviewIntelligence candidate={candidates[0]} />

        {/* 9. Lightweight Pipeline & Analytics Proof (Section 16 & 17) */}
        <ProofSection
          candidates={candidates}
          blindMode={blindMode}
          onSelectCandidate={handleSelectCandidate}
        />

        {/* 10. Data Governance & Trust (Section 18) */}
        <SecurityTrust />

        {/* 11. Early Access Onboarding Form (Section 19) */}
        <CTA />
      </main>

      {/* 12. Minimal Enterprise Footer (Section 20) */}
      <Footer />

      {/* Candidate Intelligence Slide-Over Dossier */}
      <CandidateModal
        candidate={selectedCandidate}
        blindMode={blindMode}
        onClose={() => setSelectedCandidate(null)}
        onUpdateStage={handleUpdateStage}
        onGenerateInterviewGuide={() => {
          setSelectedCandidate(null)
          const el = document.getElementById('interview-intelligence')
          if (el) el.scrollIntoView({ behavior: 'smooth' })
        }}
      />

      {/* Konami Code Bonus Round Easter Egg */}
      <EasterEgg />
    </div>
  )
}
