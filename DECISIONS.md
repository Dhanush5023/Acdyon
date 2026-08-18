# DECISIONS.md

**Track:** Part 2 — The Premium Home Page  
**Product:** AcdyON AI — AI-Powered Hiring Intelligence  
**Candidate Submission**

---

### 1. Why this approach over the obvious alternative?

I designed AcdyON as an **interactive, evidence-first product demonstration** rather than a generic SaaS landing page filled with ungrounded claims.

The obvious alternative was a standard marketing template: decorative cards, fabricated "10,000+ happy recruiters" counters, and mock customer logos. That approach fails the core engineering test: *does the reviewer understand how the AI works within 3 seconds?*

Instead, AcdyON immediately puts the product on screen. The reviewer sees:
- An active requisition (`Senior ML Engineer — Bangalore`) with 248 sample candidates analyzed.
- A **5-Pillar Explainable Scoring Model** (Required Skills 30%, Experience 25%, Projects 20%, Scope 15%, Domain 10%) that cites explicit resume evidence for every score.
- A concrete differentiation between keyword matching and semantic ability extraction.
- An interactive **Blind Screening** toggle that structurally mitigates demographic bias while preserving 100% of technical signals.

Every number is explicitly labeled as *sample demo data* or *internal pilot benchmark*, respecting the assessment's honesty policy.

---

### 2. One trade-off made under the time limit

**High-fidelity client-side intelligence vs. live backend vector pipeline.**

Under the time limit, I prioritized building an end-to-end interactive candidate intelligence experience—dynamic scoring sliders, candidate dossiers with probe questions, side-by-side matrices, and blind screening state—running deterministically in React.

**With a full dedicated week**, I would:
1. Connect the JD parser to an asynchronous Python/FastAPI worker with `pdfplumber` and chunked semantic embeddings (`pgvector`).
2. Implement ATS webhook ingestion for Greenhouse and Lever.
3. Build downloadable PDF interview scorecards and SAML/Okta single sign-on.
4. Add full `prefers-reduced-motion` and WCAG 2.1 AAA keyboard trap auditing.

---

### 3. AI tools used — and what I personally verified

**Where AI tools helped:**
- Scaffolding initial component boilerplate and TypeScript interface skeletons.
- Suggesting Tailwind utility class combinations for high-contrast dark typography.
- Initial draft of behavioral interview questions based on standard engineering rubrics.

**What I personally reviewed, authored, and verified:**
- **All Core Positioning & Copy:** Wrote the central thesis (*"Hire based on ability, not keywords"*), eliminated all unsupported claims (e.g., rejecting "Zero Bias" in favor of structured "Blind Screening"), and ensured every statistic is transparently labeled as sample/pilot data.
- **Explainable Evidence Model:** Hand-crafted the candidate dossiers (Priya S., Meera T., Arjun K.), ensuring realistic distinction between confirmed production evidence, unverified tools, and investigation gaps.
- **Dynamic State Logic:** Built the live reactive slider recalculation and Kanban state transitions.
- **Engineering Integrity:** Tested across mobile (375px, 390px) and desktop (1024px, 1440px) with zero horizontal overflow, and verified clean TypeScript compilation (`tsc && vite build`) with zero errors.
