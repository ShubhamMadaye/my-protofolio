import { ExperienceItem } from '@/types';

export const experienceData: ExperienceItem[] = [
  {
    id: "deloitte-internship",
    role: "Technology Consulting Virtual Intern",
    company: "Deloitte",
    period: "2026",
    location: "Virtual",
    type: "Internship",
    badge: "Virtual Internship",
    description: [
      "Analyzed business requirements for digital transformation projects and formulated technical strategy recommendations.",
      "Evaluated cloud migration pathways, security considerations, and system architecture specifications.",
      "Designed mock presentation dashboards detailing data integration pipelines for client stakeholders."
    ],
    technologies: ["Cloud Architecture", "System Design", "Data Analytics", "Agile"]
  },
  {
    id: "open-source",
    role: "Open Source Contributor & Developer",
    company: "GitHub Community",
    period: "2023 - 2024",
    location: "Remote",
    type: "Open Source",
    badge: "Open Source",
    description: [
      "Maintained personal and public repositories showcasing full-stack applications, machine learning experiments, and Web3 prototypes.",
      "Contributed bug fixes, documentation improvements, and utility scripts to community projects.",
      "Built developer tools including data analysis dashboards and UI starter templates."
    ],
    technologies: ["TypeScript", "Python", "Git", "React", "Node.js"]
  },
  {
    id: "education-degree",
    role: "Bachelor of Engineering in Computer Engineering",
    company: "University of Mumbai",
    period: "2023 - 2027",
    location: "Mumbai, India",
    type: "Education",
    badge: "Degree",
    description: [
      "Current Cumulative Grade Point Average (CGPA): 7.87",
      "Coursework: Data Structures & Algorithms, Database Management Systems, Machine Learning, Operating Systems, Computer Networks, Software Engineering.",
      "Active participant in technical student associations and coding circles."
    ],
    technologies: ["Data Structures", "Algorithms", "Machine Learning", "DBMS", "OS"]
  },
  {
    id: "education-hsc",
    role: "Higher Secondary Certificate (HSC) - Science",
    company: "Nirmala Memorial Foundation College of Science & Commerce",
    period: "2021 - 2023",
    location: "Mumbai, India",
    type: "Education",
    badge: "HSC",
    description: [
      "Completed Higher Secondary Education in the Science stream with 70.17%.",
      "Studied Physics, Chemistry, Mathematics, and Computer Science, building a strong foundation for engineering studies.",
      "Developed analytical thinking and problem-solving skills through practical and theoretical coursework."
    ],
    technologies: ["Physics", "Chemistry", "Mathematics", "Computer Science"]
  },
  {
    id: "education-ssc",
    role: "Secondary School Certificate (SSC)",
    company: "Vivek Vidyalaya",
    period: "2011 - 2021",
    location: "Mumbai, India",
    type: "Education",
    badge: "SSC",
    description: [
      "Completed Secondary School Education with 78.40%.",
      "Built a strong academic foundation across mathematics, science, and computer fundamentals.",
      "Actively participated in school academics and extracurricular activities, developing teamwork and communication skills."
    ],
    technologies: ["Mathematics", "Science", "Computer Basics"]
  }
];
