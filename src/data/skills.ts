import { SkillCategory } from '@/types';

export const skillsData: SkillCategory[] = [
  {
    title: "AI & Machine Learning",
    icon: "BrainCircuit",
    skills: [
      { name: "Python", level: "Advanced" },
      { name: "TensorFlow", level: "Proficient" },
      { name: "Scikit-Learn", level: "Advanced" },
      { name: "Pandas", level: "Advanced" },
      { name: "NumPy", level: "Advanced" },
      { name: "OpenAI API / LLMs", level: "Proficient" },
      { name: "NLTK / NLP", level: "Proficient" }
    ]
  },
  {
    title: "Frontend Development",
    icon: "Layout",
    skills: [
      { name: "React 19", level: "Advanced" },
      { name: "Next.js 15", level: "Advanced" },
      { name: "TypeScript", level: "Advanced" },
      { name: "Tailwind CSS v4", level: "Advanced" },
      { name: "Framer Motion", level: "Proficient" },
      { name: "HTML5 / CSS3", level: "Advanced" }
    ]
  },
  {
    title: "Backend Engineering",
    icon: "Server",
    skills: [
      { name: "Node.js", level: "Proficient" },
      { name: "Express", level: "Proficient" },
      { name: "FastAPI", level: "Proficient" },
      { name: "REST APIs", level: "Advanced" }
    ]
  },
  {
    title: "Databases & Storage",
    icon: "Database",
    skills: [
      { name: "MongoDB", level: "Proficient" },
      { name: "MySQL", level: "Proficient" },
      { name: "SQLite", level: "Proficient" },
      { name: "Prisma ORM", level: "Proficient" }
    ]
  },
  {
    title: "Developer Tools & Cloud",
    icon: "Wrench",
    skills: [
      { name: "Git & GitHub", level: "Advanced" },
      { name: "Vercel", level: "Advanced" },
      { name: "Postman", level: "Proficient" },
      { name: "Docker", level: "Learning" }
    ]
  }
];
