# Acdyon AI — Evidence-Driven Hiring Intelligence

An interactive hiring dashboard designed to help recruiters evaluate technical candidates using structured scoring and supporting evidence.

**Live Demo:** [Acdyon AI](https://acdyon-neon.vercel.app/)  
**Repository:** [GitHub](https://github.com/Dhanush5023/Acdyon)

## Overview

Acdyon AI is a frontend prototype that explores a more transparent approach to candidate evaluation. It focuses on job-related skills, experience, projects, and evidence rather than relying exclusively on resume keywords.

## Features

- **Candidate Evaluation:** Structured assessment of technical qualifications.
- **Explainable Scoring:** Five evaluation dimensions with configurable weights.
- **Candidate Comparison:** Compare profiles using consistent criteria.
- **Evidence-Based Review:** Explore supporting evidence in candidate profiles.
- **Blind Screening:** Demonstrates a screening workflow focused on job-related information.
- **Interactive Dashboard:** Responsive interface with animations and interactive controls.

## Technology Stack

- React
- TypeScript
- Vite
- Tailwind CSS
- Framer Motion
- Lucide React

## Scoring Model

The evaluation framework uses five dimensions:

| Criteria | Weight |
|---|---:|
| Required Skills | 30% |
| Experience | 25% |
| Projects | 20% |
| Scope of Work | 15% |
| Domain Knowledge | 10% |

The scoring model is intended to support structured evaluation and human review.

## Getting Started

### Prerequisites

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Dhanush5023/Acdyon.git
cd Acdyon
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in your terminal.

### Production Build

```bash
npm run build
```

Preview the production build:

```bash
npm run preview
```

## Project Architecture

The application uses React components for the user interface and client-side logic for interactive candidate evaluation.

The current prototype uses demonstration data and does not establish a live AI inference service or production backend.

## Future Improvements

- AI-powered resume parsing and semantic matching.
- Python/FastAPI backend integration.
- PostgreSQL database and secure authentication.
- Applicant Tracking System integrations.
- Candidate-matching evaluation and fairness testing.

## Current Status

**Frontend prototype** demonstrating structured candidate evaluation and interactive hiring workflows. Planned features are not represented as completed functionality.

## Author

**Dhanush Kumar Reddy**

- GitHub: [@Dhanush5023](https://github.com/Dhanush5023)
- Project: [Acdyon AI](https://github.com/Dhanush5023/Acdyon)

---

*Acdyon AI — Hire based on ability, not keywords.*
