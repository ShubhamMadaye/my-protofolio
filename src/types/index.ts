export interface Project {
  id: string;
  slug: string;
  title: string;
  tagline: string;
  category: 'AI/ML' | 'Full Stack' | 'Blockchain' | 'Data Science';
  description: string;
  longDescription: string;
  problemStatement: string;
  architecture: string[];
  features: string[];
  techStack: string[];
  githubUrl: string;
  liveUrl?: string;
  image: string;
  featured: boolean;
  metrics?: { label: string; value: string }[];
  challenges?: string[];
  lessonsLearned?: string[];
}

export interface SkillCategory {
  title: string;
  icon: string;
  skills: {
    name: string;
    level: string; // e.g., 'Advanced', 'Proficient', 'Learning'
    icon?: string;
  }[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  type: 'Internship' | 'Hackathon' | 'Open Source' | 'Education';
  description: string[];
  technologies: string[];
  badge?: string;
}

export interface Certification {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  credentialId?: string;
  credentialUrl?: string;
  skills: string[];
  image?: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  category: string;
  content: string;
}
