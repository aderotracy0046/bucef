import React from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ShieldCheck,
  Sparkles,
  Users,
  Target,
  CheckCircle,
  Calendar,
  HeartHandshake,
  ExternalLink,
  BookOpen,
} from 'lucide-react';
import { Hero } from '../components/Hero';
import { SectionHeading } from '../components/SectionHeading';
import { ProgramCard } from '../components/ProgramCard';
import { ProjectCard } from '../components/ProjectCard';
import { AnimatedCounter } from '../components/AnimatedCounter';
import { FounderProfile } from '../components/FounderProfile';

import foundationData from '../data/foundation.json';
import programsData from '../data/programs.json';
import projectsData from '../data/projects.json';
import statisticsData from '../data/statistics.json';
import eventsData from '../data/events.json';

export const Home: React.FC = () => {
  const { organization } = foundationData;
  const featuredPrograms = programsData.slice(0, 3);
  const featuredProjects = projectsData.slice(0, 3);
  const latestArticles = eventsData.articles.slice(0, 3);
  const upcomingEvents = eventsData.upcomingEvents.slice(0, 2);

  return (
    <div className="bg-ivory min-h-screen">
      {/* 1. HERO SECTION */}
      <Hero />

      {/* 2. INTRODUCTION TO THE FOUNDATION */}
      <section className="py-20 lg:py-28 relative overflow-hidden bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            {/* Visual Composition Left */}
            <div className="lg:col-span-5 relative">
              <div className="relative mx-auto max-w-md lg:max-w-none">
                <div className="relative rounded-3xl overflow-hidden shadow-2xl border-2 border-gold/30 aspect-[4/5] bg-forest-900">
                  <img
                    src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=1000&q=80"
                    alt="Community youth empowerment discussion"
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/30 to-transparent" />
                  
                  <div className="absolute bottom-6 left-6 right-6 p-4 rounded-2xl bg-forest-900/90 backdrop-blur-md border border-gold/30 text-ivory">
                    <div className="flex items-center gap-2 text-xs font-semibold text-gold-light uppercase tracking-wider mb-1">
                      <Sparkles className="w-3.5 h-3.5 text-gold" />
                      <span>Bugema Community Focus</span>
                    </div>
                    <p className="text-xs text-ivory/80 leading-relaxed">
                      Bridging higher education insights and grassroots community development in Luweero District, Uganda.
                    </p>
                  </div>
                </div>

                {/* Floating Experience Badge */}
                <div className="absolute -top-6 -right-4 p-4 rounded-2xl bg-forest-950 text-ivory border border-gold/40 shadow-elevated max-w-[200px] hidden sm:block">
                  <div className="flex items-center gap-2 text-gold">
                    <ShieldCheck className="w-5 h-5" />
                    <span className="font-serif font-bold text-sm">Integrity & Trust</span>
                  </div>
                  <p className="text-[11px] text-ivory/70 mt-1">
                    Transparent, community-led sustainable development framework.
                  </p>
                </div>
              </div>
            </div>

            {/* Content Right */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 text-forest-800 border border-forest-200 text-xs font-semibold uppercase tracking-wider">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                <span>About The Foundation</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-tight">
                Catalyzing Sustainable Opportunity in Bugema & Beyond
              </h2>

              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                The <strong className="text-forest-900">{organization.name}</strong> was conceived as a vibrant catalyst for positive change. Operating in Bugema, Uganda, our foundation unites student volunteerism, academic talent, and local community stakeholders to address pressing challenges in education, skills development, women's economic independence, and environmental stewardship.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-soft">
                  <div className="w-8 h-8 rounded-lg bg-forest-50 flex items-center justify-center text-forest-800 mb-2">
                    <Target className="w-4 h-4 text-gold-dark" />
                  </div>
                  <h4 className="font-bold text-forest-900 text-sm">Our Core Vision</h4>
                  <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                    {organization.vision}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-white border border-forest-100 shadow-soft">
                  <div className="w-8 h-8 rounded-lg bg-forest-50 flex items-center justify-center text-forest-800 mb-2">
                    <Sparkles className="w-4 h-4 text-gold-dark" />
                  </div>
                  <h4 className="font-bold text-forest-900 text-sm">Our Mission</h4>
                  <p className="text-xs text-charcoal-muted mt-1 leading-relaxed">
                    {organization.mission}
                  </p>
                </div>
              </div>

              <div className="pt-4 flex flex-wrap items-center gap-4">
                <Link
                  to="/about"
                  className="px-6 py-3 rounded-xl font-semibold btn-forest text-sm inline-flex items-center gap-2 group"
                >
                  <span>Read Our Full Story</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>

                <Link
                  to="/founder"
                  className="px-6 py-3 rounded-xl font-semibold border-2 border-forest-900/20 text-forest-900 hover:border-gold hover:text-emerald-primary text-sm transition-all"
                >
                  Meet Founder Adero Tracy
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. FOUNDER PROFILE HIGHLIGHT */}
      <FounderProfile compact={true} />

      {/* 4. FEATURED PROGRAMS */}
      <section className="py-20 lg:py-28 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Strategic Focus Areas"
            title="Holistic Community Empowerment Programs"
            description="Our proposed programmatic framework is structured across six high-impact pillars addressing systemic community needs in Bugema and surrounding districts."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map((prog) => (
              <ProgramCard key={prog.id} program={prog} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/programs"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold btn-forest text-sm"
            >
              <span>Explore All 6 Program Pillars</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 5. IMPACT & TARGET MILESTONES */}
      <section className="py-20 lg:py-28 bg-forest-900 text-ivory relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_60%_at_50%_50%,rgba(25,122,88,0.3),rgba(18,61,50,0.95))]" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <SectionHeading
            badge="Roadmap & Projections"
            title="Target Metrics for Community Transformation"
            description="Our strategic projections represent programmatic targets for our multi-year rollout in Bugema and Luweero. Verified impact audits will be reported upon program launch."
            theme="dark"
          />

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

          <div className="mt-12 p-4 rounded-2xl bg-forest-950/60 border border-gold/20 text-center max-w-2xl mx-auto">
            <p className="text-xs text-ivory/70 italic">
              * {statisticsData.notice}
            </p>
          </div>
        </div>
      </section>

      {/* 6. FEATURED PROJECTS SHOWCASE */}
      <section className="py-20 lg:py-28 bg-ivory">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionHeading
            badge="Demonstration Initiatives"
            title="Pioneering Community Projects"
            description="Demonstration initiatives designed to model community engagement across digital literacy, environmental agroforestry, and rural women's value addition."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-14 text-center">
            <Link
              to="/projects"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl font-semibold btn-forest text-sm"
            >
              <span>View All Showcase Projects</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 7. UPCOMING EVENTS & LATEST NEWS */}
      <section className="py-20 lg:py-28 bg-white border-t border-forest-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
            
            {/* Left: Latest Articles (lg:col-span-7) */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center justify-between border-b border-forest-100 pb-4">
                <div>
                  <span className="text-xs uppercase font-semibold tracking-wider text-emerald-primary">
                    Insights & Stories
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mt-1">
                    Foundation Perspectives
                  </h3>
                </div>
                <Link
                  to="/news"
                  className="text-xs font-semibold text-emerald-primary hover:text-forest-900 inline-flex items-center gap-1"
                >
                  View All →
                </Link>
              </div>

              <div className="space-y-6">
                {latestArticles.map((article) => (
                  <article
                    key={article.id}
                    className="p-5 rounded-2xl glass-card border border-gold/20 hover:border-gold/50 transition-all hover:shadow-soft flex flex-col sm:flex-row gap-5 items-start group"
                  >
                    <div className="w-full sm:w-36 h-28 rounded-xl overflow-hidden bg-forest-900 flex-shrink-0">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-1.5">
                        <span className="font-semibold text-emerald-primary">
                          {article.category}
                        </span>
                        <span>•</span>
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>
                      <h4 className="font-serif text-base sm:text-lg font-bold text-forest-900 group-hover:text-emerald-primary transition-colors">
                        {article.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-charcoal-muted mt-2 line-clamp-2">
                        {article.summary}
                      </p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* Right: Upcoming Community Activities (lg:col-span-5) */}
            <div className="lg:col-span-5 space-y-6">
              <div className="border-b border-forest-100 pb-4">
                <span className="text-xs uppercase font-semibold tracking-wider text-emerald-primary">
                  Community Calendar
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mt-1">
                  Upcoming Activities
                </h3>
              </div>

              <div className="space-y-4">
                {upcomingEvents.map((evt) => (
                  <div
                    key={evt.id}
                    className="p-5 rounded-2xl bg-forest-50 border border-forest-200/70 hover:border-gold transition-colors space-y-3"
                  >
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-forest-800 text-ivory">
                        {evt.category}
                      </span>
                      <span className="text-xs text-forest-700 font-medium">
                        {evt.status}
                      </span>
                    </div>

                    <h4 className="font-serif text-base sm:text-lg font-bold text-forest-900">
                      {evt.title}
                    </h4>

                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      {evt.summary}
                    </p>

                    <div className="pt-2 border-t border-forest-200/60 flex items-center justify-between text-xs text-forest-800">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        {evt.date}
                      </span>
                      <Link
                        to="/get-involved"
                        className="font-semibold text-emerald-primary hover:text-forest-900 underline"
                      >
                        Register Interest →
                      </Link>
                    </div>
                  </div>
                ))}

                <div className="p-5 rounded-2xl bg-forest-900 text-ivory border border-gold/30">
                  <h4 className="font-serif text-lg font-bold text-gold-light mb-1">
                    Have an idea or activity?
                  </h4>
                  <p className="text-xs text-ivory/80 leading-relaxed mb-4">
                    BUCEF welcomes community members, students, and elders to suggest collaboration opportunities.
                  </p>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold btn-gold text-forest-950"
                  >
                    <span>Connect with our desk</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 8. CALL TO ACTION BANNER */}
      <section className="py-20 bg-forest-950 text-ivory relative overflow-hidden border-t border-gold/30">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-900 border border-gold/40 text-xs font-semibold text-gold-light uppercase tracking-wider">
            <HeartHandshake className="w-3.5 h-3.5 text-gold" />
            <span>Join Our Mission</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-ivory leading-tight">
            Be Part of Sustainable Change in Bugema
          </h2>

          <p className="text-base sm:text-lg text-ivory/80 max-w-2xl mx-auto leading-relaxed">
            Whether you are a Bugema University student eager to volunteer, a community elder with local wisdom, or an institutional partner seeking measurable impact, your involvement makes a tangible difference.
          </p>

          <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-involved"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold btn-gold text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <span>Become a Volunteer or Partner</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              to="/contact"
              className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold btn-outline-gold text-sm sm:text-base flex items-center justify-center gap-2"
            >
              <span>Contact Foundation Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};
