'use client';

import { useState } from 'react';
import { FadeIn } from '@/components/animations/FadeIn';
import { Badge } from '@/components/ui/Badge';
import { ProjectCard } from '@/features/projects/ProjectCard';
import { projectsData } from '@/data/projects';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  const categories = ['All', 'AI/ML', 'Full Stack', 'Blockchain', 'Data Science'];

  const filteredProjects = activeCategory === 'All'
    ? projectsData
    : projectsData.filter(p => p.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto px-6 space-y-12 py-8">
      <FadeIn className="space-y-4 text-center max-w-3xl mx-auto">
        <Badge variant="glass">Case Study Directory</Badge>
        <h1 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
          Featured Engineering Projects
        </h1>
        <p className="text-slate-400 text-base md:text-lg">
          Explore complete architectural breakdowns, problem statements, performance benchmarks, and live code repositories.
        </p>

        {/* Filter Pills */}
        <div className="flex flex-wrap items-center justify-center gap-2 pt-4">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat
                  ? 'bg-indigo-600 text-white shadow-lg'
                  : 'bg-white/5 text-slate-400 hover:text-white hover:bg-white/10'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </FadeIn>

      {/* Projects List */}
      <div className="space-y-8">
        {filteredProjects.map((project, index) => (
          <FadeIn key={project.id} delay={index * 0.1}>
            <ProjectCard project={project} index={index} />
          </FadeIn>
        ))}
      </div>
    </div>
  );
}
