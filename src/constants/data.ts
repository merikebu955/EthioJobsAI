import { Testimonial, Job } from "../types";

export const ETHIOPIAN_UNIVERSITIES = [
  "Addis Ababa University",
  "Jimma University",
  "Bahir Dar University",
  "Mekelle University",
  "Hawassa University",
  "Gondar University",
  "Adama Science and Technology University",
  "Arba Minch University",
];

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Abebe Kebede",
    role: "Junior Software Engineer",
    university: "Addis Ababa University",
    content: "EthioJobs AI Coach helped me refine my CV and identify the skills I was missing for tech roles in Addis. The interview prep was a lifesaver!",
    avatar: "https://i.pravatar.cc/150?u=abebe",
  },
  {
    name: "Selamawit Tessema",
    role: "Marketing Specialist",
    university: "Hawassa University",
    content: "As a fresh graduate, I was intimidated by the job market. The AI recommendations gave me a clear path to follow. Highly recommended!",
    avatar: "https://i.pravatar.cc/150?u=selam",
  },
  {
    name: "Dawit Wolde",
    role: "Data Analyst",
    university: "Bahir Dar University",
    content: "The ATS score feature showed me exactly why I wasn't getting callbacks. After fixing my CV based on the AI feedback, I got 3 interviews in one week.",
    avatar: "https://i.pravatar.cc/150?u=dawit",
  }
];

export const MOCK_JOBS: Job[] = [
  {
    id: "1",
    title: "Junior Frontend Developer",
    company: "Gebeya Inc.",
    location: "Addis Ababa",
    type: "Full-time",
    salary: "15,000 - 25,000 ETB",
    description: "Looking for a React developer to join our growing team in Addis.",
    postedAt: "2 days ago",
    seniority: "Junior",
    industry: "Technology",
    isRemote: true
  },
  {
    id: "2",
    title: "Marketing Manager",
    company: "Safaricom Ethiopia",
    location: "Addis Ababa",
    type: "Contract",
    salary: "40,000 - 60,000 ETB",
    description: "Lead our marketing campaigns for the new network rollout.",
    postedAt: "1 week ago",
    seniority: "Senior",
    industry: "Telecommunications",
    isRemote: false
  },
  {
    id: "3",
    title: "Civil Engineer",
    company: "Sunshine Construction",
    location: "Hawassa",
    type: "Full-time",
    salary: "20,000 - 35,000 ETB",
    description: "Supervise site operations for our new luxury resort project.",
    postedAt: "3 days ago",
    seniority: "Mid",
    industry: "Construction",
    isRemote: false
  },
  {
    id: "4",
    title: "Customer Success Officer",
    company: "Ethio Telecom",
    location: "Bishoftu",
    type: "Full-time",
    salary: "12,000 - 18,000 ETB",
    description: "Provide exceptional support to our residential customers.",
    postedAt: "5 hours ago",
    seniority: "Junior",
    industry: "Telecommunications",
    isRemote: false
  },
  {
    id: "5",
    title: "Senior Backend Developer",
    company: "Kifiya Financial Technology",
    location: "Addis Ababa",
    type: "Full-time",
    salary: "50,000 - 80,000 ETB",
    description: "Build robust payment systems for the next generation of Ethiopian fintech.",
    postedAt: "1 day ago",
    seniority: "Senior",
    industry: "Fintech",
    isRemote: true
  }
];

export const FEATURES = [
  {
    title: "AI CV Analysis",
    description: "Upload your CV and get instant feedback on ATS compatibility, missing skills, and structural improvements.",
    icon: "FileSearch",
    color: "from-green-500 to-green-600"
  },
  {
    title: "Interview Preparation",
    description: "Practice with AI-generated behavioral and technical questions specific to the Ethiopian job market.",
    icon: "MessageSquare",
    color: "from-yellow-500 to-yellow-600"
  },
  {
    title: "Skill Gap Detection",
    description: "Identify exactly which skills you need to develop to land your dream job in Ethiopia's growing industries.",
    icon: "Target",
    color: "from-red-500 to-red-600"
  },
  {
    title: "Career Recommendations",
    description: "Get personalized career path suggestions based on your background and current market trends.",
    icon: "TrendingUp",
    color: "from-blue-500 to-blue-600"
  }
];
