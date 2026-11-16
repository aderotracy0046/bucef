import React, { useState } from 'react';
import { Sparkles, ShieldAlert, Users, Info, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import teamData from '../data/team.json';
import { Link } from 'react-router-dom';

export const Team: React.FC = () => {
  const { founder, leadership, volunteers } = teamData;
  const [useFallback, setUseFallback] = useState(false);

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.2),transparent_50%)]" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Leadership & Team</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Our Leadership & Governance
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Meet the foundational leadership and proposed coordinator structure guiding BUCEF's community empowerment mission.
            </p>

            <div className="pt-2">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-forest-950/80 border border-gold/40 text-xs text-gold-light font-medium">
                <ShieldAlert className="w-4 h-4 text-gold flex-shrink-0" />
                <span>Notice: Non-founder leadership roles are demonstration profiles pending board appointment.</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        
        {/* 1. FOUNDER PROFILE CARD */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl border-2 border-gold/30 shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <div className="relative w-64 aspect-[3/4] rounded-2xl overflow-hidden bg-forest-950 border-2 border-gold shadow-lg group">
                <img
                  src={useFallback ? './images/founder-placeholder.svg' : './images/founder-portrait.jpg'}
                  alt="Adero Tracy - Founder of BUCEF"
                  className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  onError={() => setUseFallback(true)}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-forest-900 text-gold-light border border-gold/30">
                    ID: {founder.identification}
                  </span>
                  <h4 className="font-serif text-xl font-bold text-ivory mt-1">
                    {founder.name}
                  </h4>
                  <p className="text-xs text-gold-light">Founder, BUCEF</p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-8 space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-forest-100 text-forest-800 text-xs font-semibold uppercase tracking-wider">
                <span>Founder Profile</span>
              </div>

              <h2 className="font-serif text-3xl font-bold text-forest-900">
                Adero Tracy
              </h2>

              <p className="text-sm font-semibold text-emerald-primary">
                Founder, Bugema University Community Empowerment Foundation
              </p>

              <p className="text-xs font-mono text-gold-dark">
                Identification: {founder.identification}
              </p>

              <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed">
                {founder.bio}
              </p>

              <div className="p-4 rounded-xl bg-forest-50 border-l-4 border-gold text-xs sm:text-sm text-forest-900 italic">
                "{founder.quote}"
              </div>

              <div className="pt-2">
                <Link
                  to="/founder"
                  className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-emerald-primary hover:text-forest-900 transition-colors"
                >
                  <span>View Dedicated Founder Page →</span>
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* 2. DEMONSTRATION LEADERSHIP POSITIONS */}
        <section>
          <SectionHeading
            badge="Demonstration Profiles"
            title="Coordinator & Governance Framework"
            description="Proposed functional coordinator roles to be appointed under the foundation's steering committee."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {leadership.map((member) => (
              <div
                key={member.id}
                className="rounded-2xl overflow-hidden glass-card border border-gold/20 hover:border-gold/50 transition-all hover:shadow-soft flex flex-col justify-between group"
              >
                <div>
                  <div className="relative h-48 w-full overflow-hidden bg-forest-900">
                    <img
                      src={member.image}
                      alt={member.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-90"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
                    <div className="absolute top-3 right-3">
                      <span className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-forest-900/90 text-gold-light border border-gold/30">
                        {member.status}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="text-xs uppercase tracking-wider font-semibold text-emerald-primary">
                      {member.department}
                    </span>
                    <h3 className="font-serif text-lg font-bold text-forest-900 mt-1">
                      {member.title}
                    </h3>
                    <p className="text-xs text-charcoal-muted mt-2 leading-relaxed">
                      {member.focus}
                    </p>
                  </div>
                </div>

                <div className="p-6 pt-0">
                  <div className="p-2.5 rounded-lg bg-ivory-dark/40 border border-gold/15 text-[11px] text-charcoal/70 italic">
                    {member.note}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* 3. VOLUNTEER CORPS & ADVISORY */}
        <section className="bg-white p-8 sm:p-12 rounded-3xl border border-forest-100 shadow-soft">
          <SectionHeading
            badge="Grassroots Mobilization"
            title="Volunteer Pillars & Advisory Circles"
            description="The driving heartbeat of BUCEF: student volunteers, community elders, and technical facilitators."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {volunteers.map((vol, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl bg-forest-50 border border-forest-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <h4 className="font-serif text-base font-bold text-forest-900">
                    {vol.role}
                  </h4>
                  <span className="px-2 py-0.5 rounded-full text-[10px] font-bold bg-gold/20 text-gold-dark">
                    Active Target
                  </span>
                </div>
                <div className="text-xs font-semibold text-emerald-primary">
                  {vol.count}
                </div>
                <p className="text-xs text-charcoal-muted leading-relaxed">
                  {vol.description}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/get-involved"
              className="inline-flex items-center gap-2 px-8 py-3 rounded-xl font-semibold btn-forest text-xs sm:text-sm"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Join the Volunteer Corps</span>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
};
