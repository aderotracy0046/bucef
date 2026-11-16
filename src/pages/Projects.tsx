import React, { useState } from 'react';
import { Sparkles, Filter, Search, ShieldAlert, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ProjectCard } from '../components/ProjectCard';
import projectsData from '../data/projects.json';
import { Link } from 'react-router-dom';

export const Projects: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = ['All', 'Youth & Skills', 'Environment', 'Women Empowerment', 'Education', 'Health'];

  const filteredProjects = projectsData.filter((proj) => {
    const matchesCategory = selectedCategory === 'All' || proj.category === selectedCategory;
    const matchesSearch =
      proj.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.location.toLowerCase().includes(searchQuery.toLowerCase()) ||
      proj.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase()));
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.2),transparent_50%)]" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Project Portfolio</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Community Demonstration Projects
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Explore concrete project concepts designed for grassroots execution across Bugema and the Luweero District corridor.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-forest-950/80 border border-gold/40 text-xs text-gold-light font-medium">
                <ShieldAlert className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Notice: All projects displayed are demonstration models and in-planning prototypes.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        {/* Filtering & Category Controls */}
        <div className="p-6 rounded-2xl bg-white border border-forest-100 shadow-soft flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Category Tabs */}
          <div className="flex items-center gap-2 overflow-x-auto w-full md:w-auto pb-2 md:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-forest-900 text-gold-light shadow-sm'
                    : 'bg-ivory text-charcoal/70 hover:bg-forest-50 hover:text-forest-900'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Search by keyword, tag..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-4 pr-4 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/50"
            />
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {filteredProjects.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8">
            <p className="text-base text-charcoal-muted">No projects found matching the selected filter.</p>
            <button
              onClick={() => { setSelectedCategory('All'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Call to Action */}
        <div className="p-8 sm:p-12 rounded-3xl bg-forest-950 text-ivory border-2 border-gold/30 text-center space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
            Interested in Sponsoring or Piloting a Project?
          </h3>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            BUCEF collaborates with local councils, academic departments, and social impact investors to move projects from planning to execution.
          </p>
          <div className="pt-2">
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold btn-gold text-sm text-forest-950"
            >
              <span>Explore Sponsorship & Partnerships</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
