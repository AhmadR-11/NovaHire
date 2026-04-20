const initialMockUsers = [
  {
    id: "applicant_1",
    email: "applicant@test.com",
    password: "password123", // In a real app, passwords would be hashed
    role: "applicant",
    firstName: "John",
    lastName: "Doe",
  },
  {
    id: "employer_1",
    email: "employer@test.com",
    password: "password123",
    role: "employer",
    companyName: "NovaTech Solutions",
    firstName: "Jane",
    lastName: "Smith",
  }
];

// Helper to get users from localStorage or default
const getMockUsers = () => {
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('novaHireUsers');
    if (stored) return JSON.parse(stored);
    
    // Initialize if not present
    localStorage.setItem('novaHireUsers', JSON.stringify(initialMockUsers));
  }
  return initialMockUsers;
};

// Helper function to simulate a login API call with network delay
export const simulateLogin = async (email: string, password: string) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getMockUsers();
      const user = users.find(
        (u: any) => u.email === email && u.password === password
      );
      
      if (user) {
        const { password: _, ...userWithoutPassword } = user;
        if (typeof window !== 'undefined') {
          localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
        }
        resolve(userWithoutPassword);
      } else {
        reject(new Error("Invalid email or password"));
      }
    }, 800);
  });
};

// Helper function to simulate sign up
export const simulateSignUp = async (email: string, password: string, role: string) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const users = getMockUsers();
      
      if (users.find((u: any) => u.email === email)) {
        reject(new Error("Email is already in use."));
        return;
      }
      
      const newUser = {
        id: `${role}_${Date.now()}`,
        email,
        password,
        role,
        firstName: "New",
        lastName: "User",
      };
      
      users.push(newUser);
      if (typeof window !== 'undefined') {
        localStorage.setItem('novaHireUsers', JSON.stringify(users));
        const { password: _, ...userWithoutPassword } = newUser;
        localStorage.setItem('currentUser', JSON.stringify(userWithoutPassword));
      }
      resolve(newUser);
    }, 800);
  });
};

export const logout = () => {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentUser');
  }
};

export const mockJobs = [
  {
    id: "job_1",
    title: "Senior Frontend Engineer",
    company: "NovaTech Solutions",
    location: "Remote, US",
    type: "Full-time",
    salary: "$130k - $160k",
    postedAt: "2 days ago",
    matchScore: 94,
    tags: ["React", "Next.js", "TypeScript"],
    logoColor: "bg-blue-500",
    description: "NovaTech Solutions is looking for a Senior Frontend Engineer to lead the development of our next-generation web applications. You will work closely with our design and backend teams to build highly scalable and interactive user interfaces.",
    requirements: ["5+ years of experience with React and TypeScript", "Deep understanding of Next.js and SSR/SSG", "Experience with Framer Motion and modern CSS (Tailwind)"],
  },
  {
    id: "job_2",
    title: "AI Product Manager",
    company: "Synthetix AI",
    location: "San Francisco, CA",
    type: "Full-time",
    salary: "$150k - $180k",
    postedAt: "5 hours ago",
    matchScore: 88,
    tags: ["Product", "AI/ML", "Strategy"],
    logoColor: "bg-purple-500",
    description: "Join Synthetix AI as a Product Manager to drive the vision and strategy for our core ML models. You will be at the forefront of AI innovation, translating complex technical capabilities into user-centric products.",
    requirements: ["3+ years of PM experience, preferably in AI/ML", "Strong technical background and ability to communicate with researchers", "Proven track record of taking products from 0 to 1"],
  },
  {
    id: "job_3",
    title: "Full Stack Developer",
    company: "CloudScale Inc.",
    location: "New York, NY (Hybrid)",
    type: "Contract",
    salary: "$80 - $110/hr",
    postedAt: "1 day ago",
    matchScore: 76,
    tags: ["Node.js", "AWS", "React"],
    logoColor: "bg-emerald-500",
    description: "CloudScale Inc. needs a versatile Full Stack Developer to help build scalable cloud-native architectures. You will handle everything from database schema design to frontend component development.",
    requirements: ["Proficiency in Node.js and React", "Experience deploying to AWS (EC2, S3, Lambda)", "Strong understanding of REST APIs and GraphQL"],
  },
  {
    id: "job_4",
    title: "UX/UI Designer",
    company: "CreativeFlow",
    location: "Remote",
    type: "Full-time",
    salary: "$110k - $140k",
    postedAt: "3 days ago",
    matchScore: 91,
    tags: ["Figma", "Prototyping", "User Research"],
    logoColor: "bg-rose-500",
    description: "CreativeFlow is seeking a talented UX/UI Designer to craft beautiful and intuitive digital experiences. You will lead the design process from wireframing to high-fidelity prototypes.",
    requirements: ["Portfolio demonstrating exceptional UX/UI skills", "Expertise in Figma and interactive prototyping", "Experience conducting user testing and research"],
  }
];

export const mockApplicantProfiles: any[] = [];

export const saveApplicantProfile = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockApplicantProfiles.push({ id: `profile_${Date.now()}`, ...data });
      resolve({ success: true, data });
    }, 800);
  });
};

export const mockEmployerProfiles: any[] = [];

export const saveEmployerProfile = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockEmployerProfiles.push({ id: `company_${Date.now()}`, ...data });
      resolve({ success: true, data });
    }, 800);
  });
};

export const mockEmployerJobs = [
  {
    id: "emp_job_1",
    title: "Senior Full Stack Developer",
    location: "Remote",
    salary: "$140k - $170k",
    status: "Active",
    candidates: 12,
    postedAt: "Oct 20, 2023",
  },
  {
    id: "emp_job_2",
    title: "Product Designer",
    location: "New York, NY",
    salary: "$110k - $130k",
    status: "Active",
    candidates: 5,
    postedAt: "Oct 22, 2023",
  }
];

export const saveJobPosting = async (data: any) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      mockEmployerJobs.unshift({ 
        id: `emp_job_${Date.now()}`, 
        status: "Active", 
        candidates: 0, 
        postedAt: "Just now",
        ...data 
      });
      resolve({ success: true, data });
    }, 800);
  });
};

export const mockCandidates: any[] = [
  {
    id: "cand_1",
    jobId: "emp_job_1",
    name: "Alice Johnson",
    email: "alice@example.com",
    appliedAt: "2 hours ago",
    status: "Reviewed",
    matchScore: 92,
    summary: "Alice is a highly experienced frontend engineer with a deep understanding of React and performance optimization. Her background aligns perfectly with the required tech stack.",
    matchedSkills: ["React", "TypeScript", "Next.js", "Tailwind CSS"],
    missingSkills: ["GraphQL"],
  },
  {
    id: "cand_2",
    jobId: "emp_job_1",
    name: "Bob Smith",
    email: "bob@example.com",
    appliedAt: "1 day ago",
    status: "Processing", 
    matchScore: null,
    summary: "",
    matchedSkills: [],
    missingSkills: [],
  },
  {
    id: "cand_3",
    jobId: "emp_job_1",
    name: "Charlie Davis",
    email: "charlie@example.com",
    appliedAt: "3 days ago",
    status: "Interview",
    matchScore: 85,
    summary: "Charlie has strong full-stack skills and excellent communication. While he lacks deep Next.js experience, his Node.js background is highly valuable for this role.",
    matchedSkills: ["React", "Node.js", "TypeScript"],
    missingSkills: ["Next.js", "Tailwind CSS"],
  }
];

export const updateCandidateStatus = async (candidateId: string, newStatus: string) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const candidate = mockCandidates.find(c => c.id === candidateId);
      if (candidate) {
        candidate.status = newStatus;
        if (candidate.matchScore === null) {
          candidate.matchScore = 88; // Provide a mock score since AI "finished"
          candidate.summary = "This candidate demonstrates strong overall competency for the role. Their experience aligns well with the core responsibilities.";
        }
      }
      resolve({ success: true, status: newStatus });
    }, 600);
  });
};

export const mockApplications = [
  {
    id: "app_1",
    jobTitle: "Senior Frontend Engineer",
    company: "NovaTech Solutions",
    logoColor: "bg-blue-500",
    dateApplied: "Oct 24, 2023",
    status: "Interview",
  },
  {
    id: "app_2",
    jobTitle: "AI Product Manager",
    company: "Synthetix AI",
    logoColor: "bg-purple-500",
    dateApplied: "Oct 20, 2023",
    status: "Under Review",
  },
  {
    id: "app_3",
    jobTitle: "Full Stack Developer",
    company: "CloudScale Inc.",
    logoColor: "bg-emerald-500",
    dateApplied: "Oct 15, 2023",
    status: "Rejected",
  },
  {
    id: "app_4",
    jobTitle: "UX/UI Designer",
    company: "CreativeFlow",
    logoColor: "bg-rose-500",
    dateApplied: "Oct 10, 2023",
    status: "Offer",
  }
];
