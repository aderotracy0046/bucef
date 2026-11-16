import React, { useState } from 'react';
import { MapPin, Calendar, Target, ArrowRight, X, ExternalLink } from 'lucide-react';

export interface ProjectData {
  id: string;
  title: string;
  category: string;
  location: string;
  status: string;
  phase: string;
  year: string;
  summary: string;
  description: string;
  objectives: string[];
  image: string;
  gallery?: string[];
  impactTarget?: string;
  tags: string[];
}

export const ProjectCard: React.FC<{ project: ProjectData }> = ({ project }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [activeImage, setActiveImage] = useState(project.image);

  return (
    <>
      <div className="rounded-2xl overflow-hidden glass-card border border-gold/20 hover:border-gold/50 transition-all duration-500 hover:shadow-elevated hover:-translate-y-1.5 flex flex-col h-full group reveal-on-scroll">
        {/* Project Thumbnail Image */}
        <div className="relative h-56 w-full overflow-hidden bg-forest-900">
          <img
            src={project.image}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/30 to-transparent" />

          {/* Category & Status */}
          <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-900/90 text-ivory border border-gold/30 backdrop-blur-md">
              {project.category}
            </span>
            <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-gold/90 text-forest-950 shadow-sm">
              {project.status}
            </span>
          </div>

          {/* Location and Year */}
          <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-ivory/90">
            <div className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              <span>{project.location}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-gold" />
              <span>{project.year}</span>
            </div>
          </div>
        </div>

        {/* Card Content */}
        <div className="p-6 md:p-7 flex-1 flex flex-col justify-between">
          <div>
            <h3 className="font-serif text-xl font-bold text-forest-900 group-hover:text-emerald-primary transition-colors">
              {project.title}
            </h3>

            <p className="mt-3 text-sm text-charcoal-muted leading-relaxed line-clamp-3">
              {project.summary}
            </p>

            {project.impactTarget && (
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-forest-800 bg-forest-50 px-3 py-1.5 rounded-lg border border-forest-100">
                <Target className="w-3.5 h-3.5 text-gold-dark" />
                <span>{project.impactTarget}</span>
              </div>
            )}

            {/* Tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {project.tags.map((tag, i) => (
                <span
                  key={i}
                  className="px-2.5 py-0.5 rounded-md text-[11px] font-medium bg-ivory-dark/60 text-charcoal/80 border border-gold/15"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-forest-100/80 flex items-center justify-between">
            <button
              onClick={() => {
                setActiveImage(project.image);
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-primary hover:text-forest-900 transition-colors group/btn"
            >
              <span>View Project Details</span>
              <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </button>
            <span className="text-[11px] font-semibold text-gold-dark uppercase tracking-wider">
              {project.phase}
            </span>
          </div>
        </div>
      </div>

      {/* Modal Detail Window */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-3xl bg-white rounded-3xl shadow-2xl border border-gold/40 overflow-hidden max-h-[92vh] flex flex-col animate-scale-up">
            {/* Main Image Banner */}
            <div className="relative h-64 md:h-72 w-full bg-forest-950">
              <img
                src={activeImage}
                alt={project.title}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />

              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-forest-900/80 text-ivory hover:text-gold border border-gold/30 flex items-center justify-center transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <div className="flex items-center gap-2 mb-2">
                  <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-gold text-forest-950">
                    {project.status}
                  </span>
                  <span className="px-3 py-0.5 rounded-full text-xs font-medium bg-forest-900/80 text-ivory border border-gold/30">
                    {project.phase}
                  </span>
                </div>
                <h3 className="font-serif text-2xl md:text-3xl font-bold text-ivory">
                  {project.title}
                </h3>
              </div>
            </div>

            {/* Gallery Thumbnails */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="bg-forest-950 px-6 py-2.5 flex items-center gap-3 overflow-x-auto border-t border-gold/20">
                <span className="text-xs text-gold-light/70 whitespace-nowrap">Gallery:</span>
                <button
                  onClick={() => setActiveImage(project.image)}
                  className={`relative w-14 h-10 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                    activeImage === project.image ? 'border-gold scale-105' : 'border-transparent opacity-60'
                  }`}
                >
                  <img src={project.image} alt="Main" className="w-full h-full object-cover" />
                </button>
                {project.gallery.map((imgUrl, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveImage(imgUrl)}
                    className={`relative w-14 h-10 rounded-md overflow-hidden border-2 transition-all flex-shrink-0 ${
                      activeImage === imgUrl ? 'border-gold scale-105' : 'border-transparent opacity-60'
                    }`}
                  >
                    <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Modal Body */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div className="flex flex-wrap items-center gap-4 text-xs text-charcoal/70 bg-ivory-dark/40 p-3 rounded-xl border border-gold/20">
                <div className="flex items-center gap-1.5 font-medium">
                  <MapPin className="w-4 h-4 text-forest-700" />
                  <span>Location: {project.location}</span>
                </div>
                <div className="flex items-center gap-1.5 font-medium">
                  <Calendar className="w-4 h-4 text-forest-700" />
                  <span>Timeline: {project.year}</span>
                </div>
                {project.impactTarget && (
                  <div className="flex items-center gap-1.5 font-semibold text-forest-900">
                    <Target className="w-4 h-4 text-gold-dark" />
                    <span>Projected: {project.impactTarget}</span>
                  </div>
                )}
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-primary mb-2">
                  Project Description
                </h4>
                <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
                  {project.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-primary mb-3">
                  Key Planned Milestones
                </h4>
                <ul className="space-y-2">
                  {project.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
                      <span className="w-2 h-2 rounded-full bg-gold-dark mt-2 flex-shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-charcoal-muted italic">
                  Note: Demonstration showcase project. Contact BUCEF for partnership or pilot sponsorship.
                </p>
                <button
                  onClick={() => setIsModalOpen(false)}
                  className="px-5 py-2 rounded-xl bg-forest-900 text-ivory text-sm font-semibold hover:bg-forest-800 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};
