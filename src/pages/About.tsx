import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Target,
  Sparkles,
  HeartHandshake,
  CheckCircle2,
  Users,
  Compass,
  ArrowRight,
  Eye,
  Award,
} from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import foundationData from '../data/foundation.json';

export const About: React.FC = () => {
  const { organization } = foundationData;

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* 1. Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.2),transparent_50%)]" />
          
          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              <span>About Our Foundation</span>
            </div>
            
            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Rooted in Bugema, Dedicated to Sustainable Transformation
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Discover the principles, story, and institutional ethos driving the Bugema University Community Empowerment Foundation (BUCEF).
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20 lg:space-y-28">
        
        {/* 2. WHO WE ARE & OUR STORY */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <SectionHeading
              badge="Organizational Identity"
              title="Who We Are"
              description="A community empowerment foundation born from the conviction that higher education must actively uplift its surrounding community."
              centered={false}
            />

            <div className="space-y-4 text-sm sm:text-base text-charcoal-muted leading-relaxed">
              <p>
                The <strong>Bugema University Community Empowerment Foundation (BUCEF)</strong> is a development and empowerment foundation associated with Bugema University in Uganda. It was conceived by founder <strong>Adero Tracy</strong> (Identification: 25/EDS/BU/R/0046) to channel student passion, scholarly research, and community-led innovation into sustainable grassroots solutions.
              </p>
              <p>
                Too often, university campuses operate as isolated centers of learning separated from neighboring villages. BUCEF bridges this divide by establishing ongoing, respectful partnerships with local village elders, primary educators, young entrepreneurs, and women farmers across the Luweero District.
              </p>
            </div>

            {/* Quick Pillars Box */}
            <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-soft flex items-start gap-4">
              <div className="p-2.5 rounded-xl bg-forest-50 text-forest-800">
                <Compass className="w-6 h-6 text-emerald-primary" />
              </div>
              <div>
                <h4 className="font-serif font-bold text-forest-900 text-sm sm:text-base">
                  Community-Led Co-Design
                </h4>
                <p className="text-xs sm:text-sm text-charcoal-muted mt-1 leading-relaxed">
                  We do not impose external formulas. Every program area is refined through participatory consultations with local community representatives.
                </p>
              </div>
            </div>

            {/* Institutional Association Card with Bugema University Crest */}
            <div className="p-4 rounded-2xl bg-amber-50/60 border border-gold/30 shadow-soft flex items-center gap-4">
              <img
                src="./images/bugema-university-logo.png"
                alt="Bugema University Official Seal"
                className="w-14 h-14 rounded-full bg-white object-contain p-1 shadow-md border border-gold/40 flex-shrink-0"
              />
              <div>
                <div className="flex items-center gap-2">
                  <h4 className="font-serif font-bold text-forest-900 text-sm sm:text-base">
                    Bugema University Heritage
                  </h4>
                  <span className="text-[10px] font-mono font-bold text-gold-dark px-2 py-0.5 rounded-full bg-forest-900 text-ivory">
                    Est. 1948
                  </span>
                </div>
                <p className="text-xs text-charcoal-muted mt-0.5 leading-relaxed">
                  Grounded in Bugema University's historical commitment to <em>"Excellence in Service"</em>, extending educational impact into rural community livelihoods.
                </p>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/30 aspect-[4/3] bg-forest-900 group">
              <img
                src="https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80"
                alt="Community workshop in progress"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
              
              <div className="absolute bottom-6 left-6 right-6 p-4 rounded-xl bg-forest-900/90 backdrop-blur-md border border-gold/30 text-ivory">
                <p className="text-xs text-gold font-semibold uppercase tracking-wide">
                  Bugema, Luweero District, Uganda
                </p>
                <p className="text-sm font-serif font-bold text-ivory mt-0.5">
                  Fostering Community Resilience & Self-Sufficiency
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. VISION & MISSION CARDS */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Vision */}
          <div className="p-8 sm:p-10 rounded-3xl bg-forest-900 text-ivory border-2 border-gold/40 shadow-elevated relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-gold/10 rounded-bl-full pointer-events-none" />
            
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-950 border border-gold/40 flex items-center justify-center text-gold mb-6 shadow-gold-glow">
                <Eye className="w-6 h-6" />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-gold-light block mb-2">
                Our Guiding Horizon
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory mb-4">
                Our Vision
              </h3>
              <p className="text-base sm:text-lg text-ivory/90 leading-relaxed italic font-serif">
                "{organization.vision}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-forest-800 text-xs text-ivory/70">
              Anchored in inclusive growth and human dignity.
            </div>
          </div>

          {/* Mission */}
          <div className="p-8 sm:p-10 rounded-3xl bg-white text-forest-900 border-2 border-gold/30 shadow-elevated relative overflow-hidden flex flex-col justify-between">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-primary/10 rounded-bl-full pointer-events-none" />
            
            <div>
              <div className="w-12 h-12 rounded-2xl bg-forest-50 border border-forest-200 flex items-center justify-center text-emerald-primary mb-6">
                <Target className="w-6 h-6 text-gold-dark" />
              </div>
              <span className="text-xs uppercase tracking-wider font-semibold text-emerald-primary block mb-2">
                Our Daily Purpose
              </span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mb-4">
                Our Mission
              </h3>
              <p className="text-base sm:text-lg text-charcoal leading-relaxed italic font-serif">
                "{organization.mission}"
              </p>
            </div>

            <div className="mt-8 pt-6 border-t border-forest-100 text-xs text-charcoal-muted">
              Implemented through education, empowerment, and innovation.
            </div>
          </div>
        </section>

        {/* 4. CORE VALUES */}
        <section>
          <SectionHeading
            badge="Ethical Bedrock"
            title="Our Core Values"
            description="Seven enduring principles that govern our conduct, resource stewardship, and community relationships."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {organization.coreValues.map((val, idx) => (
              <div
                key={idx}
                className="p-6 rounded-2xl glass-card border border-gold/20 hover:border-gold/50 transition-all hover:shadow-soft flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="font-serif text-xl font-bold text-forest-900 group-hover:text-emerald-primary transition-colors">
                      {val.name}
                    </span>
                    <span className="text-xs font-mono font-bold text-gold px-2 py-0.5 rounded-full bg-forest-900">
                      0{idx + 1}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                    {val.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-forest-100/60 flex items-center gap-1.5 text-xs text-emerald-primary font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5 text-gold-dark" />
                  <span>Foundational Principle</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 5. STRATEGIC OBJECTIVES */}
        <section className="p-8 sm:p-12 rounded-3xl bg-forest-900 text-ivory border-2 border-gold/30">
          <div className="max-w-3xl mb-8">
            <span className="text-xs uppercase tracking-wider font-semibold text-gold-light block mb-2">
              Action Framework
            </span>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
              Strategic Objectives
            </h3>
            <p className="text-sm sm:text-base text-ivory/80 mt-2">
              Key operational objectives designed to ensure tangible, measurable community transformation.
            </p>
          </div>

          <div className="space-y-4">
            {organization.objectives.map((obj, i) => (
              <div
                key={i}
                className="p-4 sm:p-5 rounded-2xl bg-forest-950/70 border border-gold/25 flex items-start gap-4 hover:border-gold transition-colors"
              >
                <div className="w-7 h-7 rounded-xl bg-gold text-forest-950 font-bold text-xs flex items-center justify-center flex-shrink-0 mt-0.5">
                  {i + 1}
                </div>
                <p className="text-sm sm:text-base text-ivory/90 leading-relaxed">
                  {obj}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* 6. CALL TO ACTION TO MEET FOUNDER */}
        <section className="text-center bg-white p-10 sm:p-14 rounded-3xl border border-forest-100 shadow-soft space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900">
            Meet the Leadership Behind BUCEF
          </h3>
          <p className="text-sm sm:text-base text-charcoal-muted max-w-xl mx-auto leading-relaxed">
            Learn more about founder Adero Tracy and the organizational roadmap guiding our initiatives in Bugema.
          </p>
          <div className="pt-2">
            <Link
              to="/founder"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold btn-forest text-sm"
            >
              <span>View Founder Profile</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

      </div>
    </div>
  );
};
