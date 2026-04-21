const API_URL = 'http://localhost:5000/api';

const getHeaders = () => {
  let token = null;
  if (typeof window !== 'undefined') {
    token = localStorage.getItem('token');
  }
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
  };
};

export const simulateLogin = async (email: string, password: string) => {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password }),
  });
  if (!res.ok) throw new Error('Invalid email or password');
  const data = await res.json();
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', data.token);
    localStorage.setItem('currentUser', JSON.stringify(data.user));
  }
  return data.user;
};

export const simulateSignUp = async (email: string, password: string, role: string) => {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ email, password, role: role.toUpperCase() }),
  });
  if (!res.ok) throw new Error('Email is already in use or registration failed.');
  const data = await res.json();
  if (typeof window !== 'undefined') {
    localStorage.setItem('token', data.token);
    localStorage.setItem('currentUser', JSON.stringify(data.user));
  }
  return data.user;
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('token');
    localStorage.removeItem('currentUser');
  }
};

export const saveApplicantProfile = async (data: any) => {
  const res = await fetch(`${API_URL}/applicant/profile`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const saveEmployerProfile = async (data: any) => {
  const res = await fetch(`${API_URL}/profiles/employer`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const saveJobPosting = async (data: any) => {
  const res = await fetch(`${API_URL}/employer/jobs`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify(data),
  });
  return res.json();
};

export const getEmployerJobs = async () => {
  const res = await fetch(`${API_URL}/employer/jobs`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch jobs');
  const data = await res.json();
  return data.map((job: any) => ({
    id: job._id,
    title: job.title,
    location: job.location,
    salary: job.salaryRange || 'Not specified',
    status: job.isActive ? 'Active' : 'Inactive',
    candidates: 0,
    postedAt: new Date(job.createdAt).toLocaleDateString(),
  }));
};

export const updateCandidateStatus = async (candidateId: string, newStatus: string) => {
  const res = await fetch(`${API_URL}/applications/${candidateId}/status`, {
    method: 'PATCH',
    headers: getHeaders(),
    body: JSON.stringify({ status: newStatus }),
  });
  return res.json();
};

export const getEmployerJobCandidates = async (jobId: string) => {
  const res = await fetch(`${API_URL}/employer/jobs/${jobId}/candidates`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch candidates');
  const data = await res.json();
  return data.map((app: any) => ({
    id: app._id,
    jobId: app.jobId,
    name: app.candidateName || "Unknown Candidate",
    email: app.applicantId?.email || "No Email Provided",
    appliedAt: new Date(app.createdAt).toLocaleDateString(),
    status: app.status || "PENDING",
    matchScore: app.matchScore || null,
    summary: app.aiSummary || "",
  }));
};

export const getCandidateById = async (id: string) => {
  const res = await fetch(`${API_URL}/applications/${id}`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch candidate');
  const data = await res.json();
  return {
    id: data._id,
    jobId: data.jobId,
    name: data.candidateName || "Unknown Candidate",
    email: data.candidateEmail || "No Email Provided",
    appliedAt: new Date(data.createdAt).toLocaleDateString(),
    status: data.status || "PENDING",
    matchScore: data.matchScore || null,
    summary: data.aiSummary || "",
    resumeUrl: data.resumeUrl,
    matchedSkills: ["React", "JavaScript"],
    missingSkills: ["GraphQL"]
  };
};

export const getAllJobs = async () => {
  const res = await fetch(`${API_URL}/jobs`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch jobs');
  const data = await res.json();
  return data.map((job: any) => ({
    id: job._id,
    title: job.title,
    company: job.companyName,
    location: job.location,
    type: "Full-time", // Defaulting to Full-time as backend doesn't store type yet
    salary: job.salaryRange || 'Not specified',
    postedAt: new Date(job.createdAt).toLocaleDateString(),
    matchScore: Math.floor(Math.random() * 20) + 80, // Mock score until AI is ready
    tags: job.requiredSkills || [],
    logoColor: "bg-blue-500", // Default UI color
    description: job.description,
    requirements: job.requiredSkills || []
  }));
};

export const getJobById = async (id: string) => {
  const res = await fetch(`${API_URL}/jobs/${id}`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch job');
  const job = await res.json();
  return {
    id: job._id,
    title: job.title,
    company: job.companyName,
    location: job.location,
    type: "Full-time",
    salary: job.salaryRange || 'Not specified',
    postedAt: new Date(job.createdAt).toLocaleDateString(),
    matchScore: Math.floor(Math.random() * 20) + 80,
    tags: job.requiredSkills || [],
    logoColor: "bg-blue-500",
    description: job.description,
    requirements: job.requiredSkills || []
  };
};

export const applyForJob = async (jobId: string, file: File) => {
  const formData = new FormData();
  formData.append('jobId', jobId);
  formData.append('resume', file);

  const token = localStorage.getItem('token');
  const res = await fetch(`${API_URL}/applicant/apply`, {
    method: 'POST',
    headers: {
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
    body: formData,
  });

  if (!res.ok) {
    const errorData = await res.json().catch(() => ({}));
    throw new Error(errorData.message || 'Failed to submit application');
  }
  return res.json();
};

export const getApplicantApplications = async () => {
  const res = await fetch(`${API_URL}/applicant/applications`, {
    method: 'GET',
    headers: getHeaders(),
  });
  if (!res.ok) throw new Error('Failed to fetch applications');
  const data = await res.json();
  return data.map((app: any) => ({
    id: app._id,
    jobTitle: app.jobTitle,
    company: app.company,
    logoColor: "bg-blue-500", // Fallback UI color
    dateApplied: new Date(app.appliedAt).toLocaleDateString(),
    status: app.status
  }));
};

// Fallback mocks for UI while backend endpoints for GET are pending implementation
export const mockJobs = [
  { id: "job_1", title: "Senior Frontend Engineer", company: "NovaTech Solutions", location: "Remote, US", type: "Full-time", salary: "$130k - $160k", postedAt: "2 days ago", matchScore: 94, tags: ["React", "Next.js", "TypeScript"], logoColor: "bg-blue-500", description: "NovaTech Solutions is looking for a Senior Frontend Engineer to lead the development of our next-generation web applications. You will work closely with our design and backend teams to build highly scalable and interactive user interfaces.", requirements: ["5+ years of experience with React and TypeScript", "Deep understanding of Next.js and SSR/SSG", "Experience with Framer Motion and modern CSS (Tailwind)"] },
  { id: "job_2", title: "AI Product Manager", company: "Synthetix AI", location: "San Francisco, CA", type: "Full-time", salary: "$150k - $180k", postedAt: "5 hours ago", matchScore: 88, tags: ["Product", "AI/ML", "Strategy"], logoColor: "bg-purple-500", description: "Join Synthetix AI as a Product Manager to drive the vision and strategy for our core ML models. You will be at the forefront of AI innovation, translating complex technical capabilities into user-centric products.", requirements: ["3+ years of PM experience, preferably in AI/ML", "Strong technical background and ability to communicate with researchers", "Proven track record of taking products from 0 to 1"] }
];

export const mockEmployerJobs = [
  { id: "emp_job_1", title: "Senior Full Stack Developer", location: "Remote", salary: "$140k - $170k", status: "Active", candidates: 12, postedAt: "Oct 20, 2023" }
];

export const mockCandidates: any[] = [
  { id: "cand_1", jobId: "emp_job_1", name: "Alice Johnson", email: "alice@example.com", appliedAt: "2 hours ago", status: "Reviewed", matchScore: 92, summary: "Alice is a highly experienced frontend engineer with a deep understanding of React and performance optimization.", matchedSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS"], missingSkills: ["GraphQL"] },
  { id: "cand_2", jobId: "emp_job_1", name: "Bob Smith", email: "bob@example.com", appliedAt: "1 day ago", status: "Processing", matchScore: null, summary: "", matchedSkills: [], missingSkills: [] }
];

export const mockApplications = [
  { id: "app_1", jobTitle: "Senior Frontend Engineer", company: "NovaTech Solutions", logoColor: "bg-blue-500", dateApplied: "Oct 24, 2023", status: "Interview" },
];
