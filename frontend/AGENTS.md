# AI Agent Handoff & Context Document

**Project:** NovaHire Full-Stack ATS
**Purpose:** This document provides AI agents with a comprehensive understanding of the current project state, architecture, and remaining work.

## 🏗 System Architecture

NovaHire is a full-stack application using **Next.js App Router** (frontend) and **Node.js/Express + MongoDB** (backend).

### The Real Backend (`backend-node/`)
- Mongoose schemas represent `User`, `EmployerProfile`, `ApplicantProfile`, `Job`, and `Application`.
- Authentication uses `jsonwebtoken` and `bcryptjs`. Protected routes use `authMiddleware` and role-specific middleware (`requireEmployer`, `requireApplicant`).

### The API Client (`frontend/src/lib/api.ts`)
- The UI completely replaced the old `mockData.ts` with real `fetch` calls to the Express server.
- The `api.ts` file intercepts API calls, injects the JWT token, and handles the network operations.

## ✅ Done and Dusted Work
- **Authentication:** `POST /api/auth/register` and `POST /api/auth/login` completely functional with JWT and bcrypt.
- **Employer Workflows:**
  - `POST /api/employer/profile`: Employer profile creation locked behind `requireEmployer`.
  - `POST /api/employer/jobs`: Job creation dynamically linked to the employer's `_id`.
  - `GET /api/employer/jobs`: Live fetching of employer's jobs for the Dashboard.
  - `GET /api/employer/jobs/:jobId/candidates`: Pipeline candidate fetching with populated names.
  - `GET /api/applications/:id`: Live Candidate Scorecard fetching.
  - `PATCH /api/applications/:id/status`: Updating application status (e.g., Reject / Interview).
- **Applicant Workflows:**
  - `POST /api/applicant/profile`: Applicant profile creation locked behind `requireApplicant` (Done).
  - `POST /api/applicant/apply`: Live application submission with Multer PDF upload.
  - `GET /api/applicant/applications`: Live fetching of user's application history.

- **Job Board Workflows:**
  - `GET /api/jobs`: Public live fetching of all active jobs.
  - `GET /api/jobs/:id`: Public live fetching of a specific job's details.

## 🚀 Remaining Work
- Replace remaining UI mock fallbacks in `api.ts` (like `mockEmployerJobs`) with live endpoints.
