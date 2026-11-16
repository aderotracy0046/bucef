import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Sparkles,
  Quote,
  Shield,
  CheckCircle2,
  HeartHandshake,
  ArrowRight,
  BookOpen,
  Compass,
  FileCheck,
} from 'lucide-react';
import foundationData from '../data/foundation.json';

export const Founder: React.FC = () => {
  const { founder, location, name } = foundationData.organization;
  const [useFallback, setUseFallback] = useState(false);

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Top Breadcrumb / Navigation */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8">
        <nav className="flex items-center gap-2 text-xs text-charcoal/60">
          <Link to="/" className="hover:text-emerald-primary transition-colors">Home</Link>
          <span>/</span>
          <span className="text-forest-900 font-semibold">Founder Profile</span>
        </nav>
      </div>

      {/* Main Founder Showcase Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Hero Card */}
        <div className="rounded-3xl glass-card border-2 border-gold/30 p-8 sm:p-12 lg:p-16 shadow-elevated relative overflow-hidden">
          {/* Subtle Accent Glows */}
          <div className="absolute top-0 right-0 w-72 h-72 bg-gradient-to-bl from-gold/15 via-emerald-primary/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-72 h-72 bg-gradient-to-tr from-forest-900/10 via-forest-900/5 to-transparent rounded-tr-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            
            {/* Dedicated Founder Portrait Frame (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-full max-w-[360px]">
                {/* 3D Glow & Ambient Shadow */}
                <div className="absolute -inset-2 rounded-3xl bg-gradient-to-br from-gold/50 via-emerald-primary/30 to-forest-900/60 opacity-60 blur-lg group-hover:opacity-90 group-hover:blur-xl transition duration-500" />

                {/* Portrait Card */}
                <div className="relative rounded-2xl overflow-hidden bg-forest-950 border-2 border-gold/70 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                  {/* Photo with clean visibility */}
                  <div className="relative w-full h-[400px] sm:h-[450px] overflow-hidden bg-forest-900">
                    <img
                      src={useFallback ? './images/founder-placeholder.svg' : './images/founder-portrait.jpg'}
                      alt="Adero Tracy - Founder of Bugema University Community Empowerment Foundation"
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-103"
                      onError={() => {
                        // Try absolute path if relative fails
                        const img = new Image();
                        img.src = '/images/founder-portrait.jpg';
                        img.onload = () => setUseFallback(false);
                        img.onerror = () => setUseFallback(true);
                      }}
                    />
                    {/* Very subtle bottom-only vignette to blend cleanly with the nameplate */}
                    <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-forest-950/80 to-transparent pointer-events-none" />
                  </div>

                  {/* Elegant Nameplate Plaque at base of frame */}
                  <div className="p-4 bg-forest-950 text-center border-t border-gold/40">
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[11px] font-mono font-semibold bg-forest-900 text-gold-light border border-gold/40 shadow-sm">
                      ID: {founder.studentId}
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-bold text-ivory mt-1.5">
                      {founder.name}
                    </h3>
                    <p className="text-xs text-gold-light font-medium tracking-wide">
                      Founder, BUCEF
                    </p>
                  </div>
                </div>

                {/* Verified Credential Badge */}
                <div className="mt-3.5 flex items-center justify-center gap-2 text-xs bg-amber-50 text-gold-dark py-2 px-3.5 rounded-full border border-gold/30 font-semibold shadow-sm text-center">
                  <FileCheck className="w-3.5 h-3.5 flex-shrink-0" />
                  <span>Verified Founder · Bugema Univ. Empowerment Foundation</span>
                </div>
              </div>
            </div>

            {/* Leadership Text (lg:col-span-7) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-forest-100 text-forest-800 border border-forest-200 text-xs font-semibold uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Meet Our Founder</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-forest-900 leading-tight">
                  Adero Tracy
                </h1>

                <p className="mt-2 text-base font-semibold text-emerald-primary">
                  Founder, Bugema University Community Empowerment Foundation
                </p>

                <p className="text-xs font-mono text-gold-dark mt-1">
                  Identification: {founder.studentId}
                </p>
              </div>

              {/* Official Presentation Statement */}
              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed font-sans">
                Introducing the leadership behind Bugema University Community Empowerment Foundation, an initiative dedicated to advancing community empowerment and creating opportunities for sustainable transformation.
              </p>

              {/* Verified Institutional Statement */}
              <div className="p-4 sm:p-5 rounded-2xl bg-white border border-forest-200 shadow-sm flex items-start gap-4">
                <img
                  src="./images/bugema-university-logo.png"
                  alt="Bugema University Crest"
                  className="w-12 h-12 rounded-full bg-white object-contain p-0.5 shadow-md border border-gold/30 flex-shrink-0"
                />
                <div className="text-xs sm:text-sm text-charcoal-muted leading-relaxed">
                  <strong className="text-forest-900 block font-serif text-sm">Verified Organizational Affiliation</strong>
                  BUCEF is an organizational foundation initiative associated with Bugema University in Uganda. The founder's official identification is recorded as <strong>25/EDS/BU/R/0046</strong>.
                </div>
              </div>

              {/* Founder's Message Section */}
              <div className="p-6 rounded-2xl bg-forest-900 text-ivory border-2 border-gold/40 relative shadow-soft">
                <Quote className="w-8 h-8 text-gold/40 mb-2" />
                <h3 className="font-serif text-lg font-bold text-gold-light mb-2">
                  Founder's Message
                </h3>
                <p className="text-sm sm:text-base text-ivory/90 leading-relaxed italic">
                  "{founder.message}"
                </p>
                <div className="mt-4 pt-4 border-t border-forest-800 flex items-center justify-between text-xs text-ivory/60">
                  <span>— Adero Tracy</span>
                  <span>Bugema, Uganda</span>
                </div>
              </div>

              {/* Core Tenets */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-ivory-dark/50 border border-gold/20">
                  <div className="flex items-center gap-2 text-xs font-bold text-forest-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-primary" />
                    <span>Community Focus</span>
                  </div>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Grassroots engagement with youth, women, and local households in Luweero.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-ivory-dark/50 border border-gold/20">
                  <div className="flex items-center gap-2 text-xs font-bold text-forest-900">
                    <CheckCircle2 className="w-4 h-4 text-emerald-primary" />
                    <span>Sustainable Future</span>
                  </div>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Prioritizing education, ecological stewardship, and economic self-reliance.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Call to Connect Section */}
        <div className="p-8 sm:p-10 rounded-3xl bg-forest-950 text-ivory border-2 border-gold/30 text-center space-y-4">
          <h3 className="font-serif text-2xl sm:text-3xl font-bold text-ivory">
            Partner with the Foundation Leadership
          </h3>
          <p className="text-sm sm:text-base text-ivory/80 max-w-xl mx-auto leading-relaxed">
            We welcome collaboration with student leaders, academic mentors, community elders, and international partners.
          </p>
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              to="/get-involved"
              className="px-6 py-3 rounded-xl font-semibold btn-gold text-sm inline-flex items-center gap-2"
            >
              <HeartHandshake className="w-4 h-4" />
              <span>Get Involved with BUCEF</span>
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 rounded-xl font-semibold btn-outline-gold text-sm"
            >
              Contact Foundation Desk
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};
