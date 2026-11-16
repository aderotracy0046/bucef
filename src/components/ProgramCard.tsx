import React, { useState } from 'react';
import {
  Sparkles,
  HeartHandshake,
  GraduationCap,
  Activity,
  Trees,
  Lightbulb,
  ArrowRight,
  CheckCircle2,
  Users,
  Target,
  X,
} from 'lucide-react';

export interface ProgramData {
  id: string;
  title: string;
  icon: string;
  summary: string;
  description: string;
  objectives: string[];
  beneficiaries: string;
  status: string;
  color?: string;
  image: string;
  metrics?: string;
}

const iconMap: Record<string, React.ElementType> = {
  Sparkles,
  HeartHandshake,
  GraduationCap,
  Activity,
  Trees,
  Lightbulb,
};

export const ProgramCard: React.FC<{ program: ProgramData; onSelect?: () => void }> = ({
  program,
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const IconComponent = iconMap[program.icon] || Sparkles;

  return (
    <>
      <div className="relative rounded-2xl overflow-hidden glass-card border border-gold/20 hover:border-gold/60 transition-all duration-500 hover:shadow-elevated hover:-translate-y-1.5 flex flex-col h-full group reveal-on-scroll">
        {/* Card Image Banner */}
        <div className="relative h-52 w-full overflow-hidden bg-forest-900">
          <img
            src={program.image}
            alt={program.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-forest-950/90 via-forest-950/40 to-transparent" />

          {/* Status Badge */}
          <div className="absolute top-4 left-4">
            <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-900/90 text-gold-light border border-gold/30 backdrop-blur-md">
              {program.status}
            </span>
          </div>

          {/* Icon Badge */}
          <div className="absolute -bottom-5 right-6 w-12 h-12 rounded-xl bg-forest-900 border-2 border-gold flex items-center justify-center text-gold shadow-gold-glow group-hover:scale-110 transition-transform duration-300">
            <IconComponent className="w-6 h-6" />
          </div>
        </div>

        {/* Card Body */}
        <div className="p-6 md:p-7 flex-1 flex flex-col justify-between pt-8">
          <div>
            <h3 className="font-serif text-xl md:text-2xl font-bold text-forest-900 group-hover:text-emerald-primary transition-colors">
              {program.title}
            </h3>

            <p className="mt-3 text-sm text-charcoal-muted leading-relaxed">
              {program.summary}
            </p>

            {program.metrics && (
              <div className="mt-4 flex items-center gap-2 text-xs font-medium text-forest-700 bg-forest-50 px-3 py-1.5 rounded-lg border border-forest-100">
                <Target className="w-3.5 h-3.5 text-gold-dark" />
                <span>{program.metrics}</span>
              </div>
            )}
          </div>

          <div className="mt-6 pt-5 border-t border-forest-100/80 flex items-center justify-between">
            <button
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-primary hover:text-forest-900 transition-colors group/btn"
              aria-label={`Learn more about ${program.title}`}
            >
              <span>Explore Framework</span>
              <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
            </button>
            <span className="text-xs text-charcoal/40 font-mono">Bugema, UG</span>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gold/40 overflow-hidden max-h-[90vh] flex flex-col animate-scale-up">
            {/* Header Image */}
            <div className="relative h-48 w-full bg-forest-900">
              <img
                src={program.image}
                alt={program.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/60 to-transparent" />
              
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 w-9 h-9 rounded-full bg-forest-900/80 text-ivory hover:text-gold border border-gold/30 flex items-center justify-center transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-4 left-6 right-6">
                <span className="px-3 py-0.5 rounded-full text-xs font-semibold bg-gold/90 text-forest-950 uppercase tracking-wider">
                  {program.status}
                </span>
                <h3 className="font-serif text-2xl font-bold text-ivory mt-2">
                  {program.title}
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8 overflow-y-auto space-y-6">
              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-primary mb-2">
                  Program Overview
                </h4>
                <p className="text-sm md:text-base text-charcoal-muted leading-relaxed">
                  {program.description}
                </p>
              </div>

              <div>
                <h4 className="text-xs uppercase tracking-wider font-semibold text-emerald-primary mb-3">
                  Strategic Objectives
                </h4>
                <ul className="space-y-2.5">
                  {program.objectives.map((obj, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-charcoal">
                      <CheckCircle2 className="w-4 h-4 text-gold-dark mt-0.5 flex-shrink-0" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="bg-ivory-dark/40 p-4 rounded-xl border border-gold/20 flex items-start gap-3">
                <Users className="w-5 h-5 text-forest-700 mt-0.5 flex-shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-forest-900 uppercase tracking-wide">
                    Target Beneficiaries
                  </h5>
                  <p className="text-xs md:text-sm text-charcoal-muted mt-1">
                    {program.beneficiaries}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-charcoal-muted italic">
                  Note: This is a proposed program area for stakeholder consultation.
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
