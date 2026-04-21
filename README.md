# NovaHire - AI-Powered Applicant Tracking System

NovaHire is a modern, responsive, and highly interactive Applicant Tracking System (ATS) built to demonstrate an intelligent recruitment workflow. The platform leverages a distributed microservice architecture, divided into three core components: the Next.js Frontend, the Node.js/Express core API, and the Python Data Science/AI worker.

---

## 1. Frontend Architecture (Next.js)
The frontend provides two distinct, role-based journeys: **Applicants** (B2C aesthetic) and **Employers** (B2B aesthetic).

### Tech Stack
- **Framework:** Next.js 14+ (App Router)
- **Language:** TypeScript
- **Styling:** Tailwind CSS (Vanilla utilities, dark mode support)
- **Animations:** Framer Motion
- **Icons:** Lucide React

### Core Features
- **Applicant Flow:** Dedicated onboarding, a dynamic job board (`/jobs`), seamless multipart/form-data resume uploading, and an Applicant Dashboard for tracking application statuses.
- **Employer Flow:** Professional B2B dashboard, job creation with dynamic tags, and a Candidate Pipeline sorting applicants by AI Match Score.
- **Candidate Scorecard:** A split-screen view (`/employer/candidate/[id]`) rendering the candidate's resume alongside the AI intelligence report.

---

## 2. Backend Architecture (Node.js)
The core backend handles all standard business logic, database operations, user authentication, and secure file storage.

### Tech Stack
- **Framework:** Node.js & Express.js
- **Database:** MongoDB & Mongoose
- **Authentication:** JSON Web Tokens (JWT) & bcrypt
- **File Uploads:** Multer (Local storage for Resumes and Logos)

### Core Features
- **Authentication:** Secure JWT-backed routes for login, registration, and role-based access control (RBAC).
- **CRUD Operations:** Manages state and relational schemas across `Users`, `EmployerProfiles`, `ApplicantProfiles`, `Jobs`, and `Applications`.
- **Mongoose Population:** Intelligently joins data across collections (e.g. populating company names and candidate profiles into job applications).
- **Integration Hub:** Exposes RESTful endpoints for the frontend and acts as the publisher to the RabbitMQ broker for asynchronous AI processing.

---

## 3. Python AI Worker Service (Data Science & NLP)
*(Currently in planning/development phase)*
The Python service acts as an asynchronous consumer, performing heavy natural language processing (NLP) and GenAI summarization without blocking the main Node.js event loop.

### Tech Stack
- **Framework:** FastAPI (Used for health checks and internal webhooks)
- **Database Driver:** `motor` (Asynchronous MongoDB driver) or `pymongo`
- **Message Broker:** `pika` or `aio-pika` (RabbitMQ connection)
- **NLP & Data Science:** `pdfplumber` (PDF text extraction), `spacy` (Named Entity Recognition), `sentence-transformers` (Vector math for scoring)
- **Local GenAI:** `ollama` Python library (Interacting with the local Gemma model)

### The AI Processing Pipeline

**Step 1: The Message Queue Listener**
- Establishes a connection to RabbitMQ on startup and listens to `resume_processing_queue`.
- Expects a JSON payload from Node.js containing `applicationId`, `jobId`, and `resumePath`.
- Acknowledges receipt but retains the message in the queue during processing to prevent data loss.

**Step 2: The Data Science & NLP Pipeline**
1. **Text Extraction:** Uses `pdfplumber` to open the file at `resumePath`, extract all text, and clean it of noise/special characters.
2. **Named Entity Recognition (NER):** Passes the text through a custom fine-tuned `spacy` NER model to output a structured dictionary (e.g. `{"extracted_skills": ["React", "Python"], "education": "B.Sc."}`).
3. **Vector Similarity Scoring:** Connects to MongoDB to fetch the employer's `requiredSkills` for the `jobId`. Uses `sentence-transformers` (e.g., `all-MiniLM-L6-v2`) to convert both the employer's required skills and applicant's extracted skills into mathematical vectors, calculating the Cosine Similarity to output a precise Match Score (e.g. 85.5%).
4. **AI Summarization:** Formats a prompt with the extracted text to write a 2-sentence summary of the candidate. Sends this prompt to a locally running Gemma model via the `ollama` API.

**Step 3: The Database Update (Closing the Loop)**
- Connects directly to MongoDB, locates the specific `applicationId`, and updates the document:
  - `status`: Transitions from `PENDING` to `SCORED`.
  - `matchScore`: Inserts the calculated float value.
  - `aiSummary`: Inserts the 2-sentence generated string.
  - `extractedData`: Saves the raw JSON of skills extracted by spaCy.

**Step 4: Queue Management & Notification**
- Sends an `ack` (acknowledgment) back to RabbitMQ to permanently clear the message.
- *(Planned)* Fires an HTTP POST webhook back to Node.js (e.g., `/api/internal/notify-employer`), allowing Node.js to emit a WebSocket event to instantly update the Employer's UI without a manual refresh.

---

## 🛠 Setup Instructions

### 1. Backend Setup
```bash
cd backend-node
npm install
npm run dev
# The Node.js server starts on http://localhost:5000
```

### 2. Frontend Setup
```bash
cd frontend
npm install
npm run dev
# The Next.js app starts on http://localhost:3000
```