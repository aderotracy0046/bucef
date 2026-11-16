import React, { useState } from 'react';
import { Sparkles, Search, Filter, ShieldCheck, HeartHandshake } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { ProgramCard } from '../components/ProgramCard';
import programsData from '../data/programs.json';
import { Link } from 'react-router-dom';

export const Programs: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedTag, setSelectedTag] = useState<string>('all');

  const filteredPrograms = programsData.filter((prog) => {
    const matchesSearch =
      prog.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prog.beneficiaries.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesSearch;
  });

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.25),transparent_50%)]" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Programmatic Framework</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Our Core Empowerment Programs
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              BUCEF's proposed interventions address systemic challenges in education, livelihoods, ecological sustainability, and innovation across Bugema and the wider Luweero region.
            </p>

            {/* Disclaimer Banner */}
            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-forest-950/80 border border-gold/40 text-xs text-gold-light font-medium">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Notice: These represent proposed program areas formulated for stakeholder review and pilot deployment.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Search & Filter Bar */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white border border-forest-100 shadow-soft flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="relative w-full sm:w-96">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search programs by keyword or beneficiary..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary focus:border-transparent bg-ivory/50"
            />
          </div>

          <div className="text-xs text-charcoal-muted">
            Showing <strong>{filteredPrograms.length}</strong> of <strong>{programsData.length}</strong> Focus Areas
          </div>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPrograms.map((prog) => (
            <ProgramCard key={prog.id} program={prog} />
          ))}
        </div>

        {filteredPrograms.length === 0 && (
          <div className="text-center py-16 bg-white rounded-3xl border border-gray-200 p-8">
            <p className="text-base text-charcoal-muted">No programs match your search term.</p>
            <button
              onClick={() => setSearchQuery('')}
              className="mt-4 px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold"
            >
              Reset Search
            </button>
          </div>
        )}

        {/* Co-Design Call to Action */}
        <div className="p-8 sm:p-12 rounded-3xl bg-forest-950 text-ivory border-2 border-gold/30 text-center space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
            Want to Collaborate on a Program Pillar?
          </h3>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            We are actively engaging with academic departments, NGO partners, community elders, and student mentors to refine our curriculum and rollout schedule.
          </p>
          <div className="pt-2">
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold btn-gold text-sm text-forest-950"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Partner or Volunteer With Us</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
