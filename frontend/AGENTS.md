# AI Agent Handoff & Context Document

**Project:** NovaHire Frontend
**Purpose:** This document provides AI agents with a comprehensive understanding of the current project state, architecture, and remaining work. Read this before suggesting architectural changes.

## 🏗 System Architecture

NovaHire is purely a frontend prototype right now. It uses the **Next.js App Router** (`/src/app`).
There is NO real backend. All data persistence, authentication, and "AI processing" is simulated entirely on the client-side.

### The Mock Backend (`src/lib/mockData.ts`)
This is the most critical file for data flow. It acts as our database.
- It seeds initial data (`mockJobs`, `mockCandidates`, `mockEmployerJobs`).
- It contains simulated asynchronous API calls (e.g., `simulateLogin`, `updateCandidateStatus`) wrapped in `setTimeout` to mimic network latency and show loading spinners in the UI.
- It leverages `localStorage` to persist "logged in" user sessions across page reloads.

### Routing Paradigm
- Public routes: `/`, `/jobs` (viewing only), `/auth/login`, `/auth/employer`
- Applicant protected routes: `/applicant/dashboard`, `/applicant/setup`
- Employer protected routes: `/employer/dashboard`, `/employer/setup`, `/employer/jobs/new`, `/employer/jobs/[id]/pipeline`, `/employer/candidate/[id]`
- Navigation state is handled globally by `src/components/shared/Navbar.tsx`, which conditionally renders links based on the `currentUser` object stored in `localStorage`.

## 🎨 Design System & UI/UX Rules
1. **Aesthetic Divisions:**
   - **Applicants:** Friendly, B2C style. Accents are generally Blue.
   - **Employers:** Professional, B2B style. Accents are strictly Emerald/Green.
2. **Components:** Do not use heavy UI libraries (like Material UI). Stick to raw Tailwind CSS and Framer Motion. 
3. **Icons:** Always use `lucide-react`.
4. **Modals & Overlays:** Must use `framer-motion` for smooth entrance/exit (`AnimatePresence`). 
5. **Glassmorphism:** Heavily utilized in navigation and modals (`bg-white/70 backdrop-blur-md`).

## 🛑 Known Limitations (To be fixed by real backend later)
- Resumes are not actually uploaded to an S3 bucket; they are stored locally in state or simulated.
- The "Candidate Scorecard" PDF viewer is a hardcoded UI mock, not an actual PDF rendering canvas (like `react-pdf`).
- AI "Processing" is just a `setTimeout` that reveals hardcoded strings.

## 🚀 Next Steps for Development
1. Extract reusable UI components (Buttons, Inputs, Modals) from the page files into `src/components/ui`.
2. Implement Zod validation on the Job Creation and Onboarding forms.
3. Prepare the data fetching layer using `SWR` or `React Query` to easily swap out `mockData.ts` for real `fetch` calls.
