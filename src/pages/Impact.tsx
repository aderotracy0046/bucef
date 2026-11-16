import React from 'react';
import { Sparkles, Target, ShieldCheck, CheckCircle2, Clock, Calendar, ArrowRight } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import { AnimatedCounter } from '../components/AnimatedCounter';
import statisticsData from '../data/statistics.json';
import { Link } from 'react-router-dom';

export const Impact: React.FC = () => {
  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.2),transparent_50%)]" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Projected Impact</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Measuring Change & Strategic Milestones
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Transparent, measurable targets established for our multi-year community empowerment rollout in Bugema, Uganda.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-forest-950/80 border border-gold/40 text-xs text-gold-light font-medium">
                <ShieldCheck className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Notice: All metrics shown represent programmatic targets and strategic projections.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* Animated Counter Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {statisticsData.metrics.map((metric) => (
            <AnimatedCounter
              key={metric.id}
              target={metric.target}
              prefix={metric.prefix}
              suffix={metric.suffix}
              label={metric.label}
              category={metric.category}
              description={metric.description}
              typeBadge={metric.type}
            />
          ))}
        </div>

        {/* Strategic Roadmap Milestones */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl border border-forest-100 shadow-soft">
          <SectionHeading
            badge="Implementation Phases"
            title="Strategic Development Roadmap"
            description="Our structured 4-phase rollout plan designed to ensure sustainable governance, community ownership, and measurable results."
          />

          <div className="relative pl-6 sm:pl-10 space-y-10 before:absolute before:left-3 sm:before:left-5 before:top-3 before:bottom-3 before:w-0.5 before:bg-gold/40">
            {statisticsData.milestones.map((m, idx) => (
              <div key={idx} className="relative group">
                {/* Node icon */}
                <div
                  className={`absolute -left-6 sm:-left-10 top-0.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${
                    m.completed
                      ? 'bg-gold border-gold text-forest-950'
                      : 'bg-white border-forest-300 text-forest-400 group-hover:border-gold'
                  }`}
                >
                  {m.completed ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <Clock className="w-3.5 h-3.5" />
                  )}
                </div>

                <div className="p-6 rounded-2xl glass-card border border-gold/20 hover:border-gold/50 transition-all">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="text-xs uppercase font-bold text-emerald-primary tracking-wider">
                      {m.phase}
                    </span>
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-forest-100 text-forest-800">
                      {m.timeline}
                    </span>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-forest-900">
                    {m.title}
                  </h3>

                  <p className="text-sm text-charcoal-muted mt-2 leading-relaxed">
                    {m.details}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Commitment to Data Integrity */}
        <div className="p-8 rounded-3xl bg-forest-900 text-ivory border-2 border-gold/30 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 max-w-2xl">
            <h4 className="font-serif text-xl font-bold text-gold-light">
              Commitment to Verifiable Accountability
            </h4>
            <p className="text-xs sm:text-sm text-ivory/80 leading-relaxed">
              BUCEF believes in transparent reporting. As pilot programs launch, independent third-party monitoring reports, participant interviews, and financial reviews will be published publicly.
            </p>
          </div>
          <Link
            to="/get-involved"
            className="px-6 py-3 rounded-xl font-semibold btn-gold text-xs sm:text-sm whitespace-nowrap text-forest-950"
          >
            Support Our Roadmap
          </Link>
        </div>
      </div>
    </div>
  );
};
