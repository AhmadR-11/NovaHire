# NovaHire - AI-Powered Applicant Tracking System

NovaHire is a modern, responsive, and highly interactive Applicant Tracking System (ATS) built to demonstrate an intelligent recruitment workflow. The application is a full-stack application divided into two distinct, role-based journeys: **Applicants** (B2C aesthetic) and **Employers** (B2B aesthetic).

## 🚀 Tech Stack
### Frontend
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Vanilla utilities, dark mode support)
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Backend
- **Framework:** Node.js & Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcrypt
- **File Uploads:** Multer (Local storage for Resumes and Logos)

## ✨ Core Features

### For Applicants (The Candidate Flow)
- **Authentication:** Dedicated `/auth/login` and `/auth/applicant` routes backed by JWT.
- **Onboarding:** A setup wizard to collect personal details and save to a MongoDB profile.
- **Job Board:** A dynamic `/jobs` page with search and filters fetching live data from the database.
- **Job Application Modal:** Seamless application submission with secure multipart/form-data PDF/DOCX file uploads.
- **Applicant Dashboard:** A central hub showing live application history, tracking statuses (Under Review, Interview, Rejected), and metrics.

### For Employers (The Business Flow)
- **B2B Authentication:** A dedicated `/auth/employer` route with a professional aesthetic and Role-Based Access Control (RBAC).
- **Company Setup:** Onboarding to establish brand identity and company profile.
- **Employer Dashboard:** A command center displaying active live postings, candidate pipelines, and high-level engagement metrics.
- **Job Creation:** A `/employer/jobs/new` flow featuring dynamic required-skills tags which securely saves to MongoDB.
- **Candidate Pipeline:** A live data table sorting candidates, pulling related Applicant Profiles and Job data via Mongoose Population.
- **Candidate Scorecard:** A split-screen view (`/employer/candidate/[id]`) that renders the candidate's resume alongside an AI intelligence report. It handles live backend pipeline decisions (Reject / Move to Interview).

## 🛠 Setup Instructions

### 1. Backend Setup
```bash
cd backend-node
npm install
# Ensure MongoDB is running locally or provide a connection string in an .env file
npm run dev
# The server will start on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# The Next.js app will start on http://localhost:3000
```

## 🔮 Future Roadmap
- **AI Integration:** Drop application messages into a RabbitMQ queue for a Python-based worker service to dynamically parse uploaded resumes and genuinely calculate semantic Match Scores and Executive Summaries using an LLM.
- **Production Storage:** Migrate Multer file uploads from local disk storage to an AWS S3 bucket.
- **Email Notifications:** Integrate SendGrid or Resend to alert applicants when an Employer changes their application status.