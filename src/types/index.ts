export interface Job {
  id: string;
  title: string;
  company: string;
  location: string;
  type: string;
  salary: string;
  description: string;
  postedAt: string;
  seniority: "Junior" | "Mid" | "Senior" | "Lead";
  industry: string;
  isRemote: boolean;
}

export interface CVFeedback {
  atsScore: number;
  missingSkills: string[];
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
  professionalSummary: string;
  recommendedRoles: string[];
}

export interface InterviewQuestion {
  question: string;
  sampleAnswer: string;
}

export interface NavItem {
  label: string;
  path: string;
  icon?: any;
}

export interface Testimonial {
  name: string;
  role: string;
  university: string;
  content: string;
  avatar: string;
}

export type AlertFrequency = "Daily" | "Weekly" | "Monthly" | "Instant";

export interface SavedSearch {
  id: string;
  name: string;
  searchTerm: string;
  locationFilter: string;
  activeTab: string;
  seniorityFilter: string;
  industryFilter: string;
  remotePreference: string;
  createdAt: string;
  emailAlerts: boolean;
  alertFrequency?: AlertFrequency;
  alertKeywords?: string[];
}

export interface PortfolioData {
  name: string;
  role: string;
  about: string;
  skills: string[];
  projects: {
    title: string;
    description: string;
    tags: string[];
    link?: string;
  }[];
  contact: {
    email: string;
    phone: string;
    linkedin?: string;
    github?: string;
    youtube?: string;
    telegram?: string;
    upwork?: string;
  };
}

export type ApplicationStatus = "Applied" | "Interviewing" | "Offer" | "Rejected" | "Hired";

export interface JobApplication {
  id: string;
  jobId: string;
  jobTitle: string;
  companyName: string;
  applicationDate: string;
  status: ApplicationStatus;
  notes: string;
}
