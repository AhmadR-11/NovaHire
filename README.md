# NovaHire - AI-Powered Applicant Tracking System

NovaHire is a modern, responsive, and highly interactive Applicant Tracking System (ATS) built to demonstrate an intelligent recruitment workflow. The application is divided into two distinct, role-based journeys: **Applicants** (B2C aesthetic) and **Employers** (B2B aesthetic).

## 🚀 Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Vanilla utilities, dark mode support)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **State Management:** React Hooks + LocalStorage (for mock persistence)

## ✨ Core Features

### For Applicants (The Candidate Flow)
- **Authentication:** Dedicated `/auth/login` and `/auth/applicant` routes.
- **Onboarding:** A setup wizard to collect personal details and upload resumes.
- **Job Board:** A dynamic `/jobs` page with search, filters, and AI Match Scores.
- **Job Application Modal:** Seamless application submission without leaving the page.
- **Applicant Dashboard:** A central hub showing application history, tracking statuses (Under Review, Interview, Rejected), and metrics.

### For Employers (The Business Flow)
- **B2B Authentication:** A dedicated `/auth/employer` route with a professional aesthetic.
- **Company Setup:** Onboarding to establish brand identity, including logo uploads.
- **Employer Dashboard:** A command center displaying active postings, candidate pipelines, and high-level engagement metrics.
- **Job Creation:** A `/employer/jobs/new` flow featuring dynamic required-skills tags and a rich-text editor mock.
- **Candidate Pipeline:** A data table sorting candidates strictly by their AI-generated Match Score, featuring real-time search.
- **Candidate Scorecard:** A split-screen view (`/employer/candidate/[id]`) that renders a mock PDF of the candidate's resume alongside a simulated, animated AI intelligence report (Match Score, Executive Summary, Skills Checklist). It also handles final pipeline decisions (Reject / Move to Interview).

## 🛠 Setup Instructions

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Open the app:** Navigate to [http://localhost:3000](http://localhost:3000)

## 🔮 Future Roadmap
- Replace the `mockData.ts` and `localStorage` mock-backend with a real Postgres database and REST/GraphQL API.
- Implement real authentication (e.g., NextAuth.js or Clerk) replacing the simulated JWT flows.
- Integrate a real LLM backend (e.g., OpenAI, Anthropic) to dynamically parse uploaded PDFs and genuinely calculate semantic Match Scores and Executive Summaries.