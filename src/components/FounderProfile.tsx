import React, { useState } from 'react';
import { Sparkles, Quote, Shield, Award } from 'lucide-react';
import foundationData from '../data/foundation.json';

export const FounderProfile: React.FC<{ compact?: boolean }> = ({ compact = false }) => {
  const { founder } = foundationData.organization;
  const [imageLoaded, setImageLoaded] = useState(false);
  const [useFallback, setUseFallback] = useState(false);

  return (
    <div className={`relative ${compact ? 'py-8' : 'py-16 md:py-24'} overflow-hidden`}>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl glass-card border-2 border-gold/30 p-8 sm:p-12 lg:p-16 shadow-elevated relative overflow-hidden">
          {/* Decorative Corner Accents */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-gold/20 via-gold/5 to-transparent rounded-bl-full pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-gradient-to-tr from-forest-800/10 via-forest-800/5 to-transparent rounded-tr-full pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Founder Portrait Frame (lg:col-span-5) */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative group w-full max-w-[360px]">
                {/* Outer Glow Halo */}
                <div className="absolute -inset-2.5 rounded-3xl bg-gradient-to-br from-gold via-emerald-primary to-forest-900 opacity-60 blur-lg group-hover:opacity-90 group-hover:blur-xl transition duration-500" />

                {/* Portrait Card */}
                <div className="relative rounded-2xl overflow-hidden bg-forest-950 border-2 border-gold/70 shadow-2xl transition-transform duration-500 group-hover:-translate-y-1">
                  {/* Photo Container */}
                  <div className="relative w-full h-[380px] sm:h-[430px] overflow-hidden bg-forest-900">
                    <img
                      src={useFallback ? './images/founder-placeholder.svg' : './images/founder-portrait.jpg'}
                      alt="Adero Tracy - Founder of BUCEF"
                      className={`w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-103 ${imageLoaded ? 'opacity-100' : 'opacity-0'}`}
                      onError={() => {
                        const img = new Image();
                        img.src = '/images/founder-portrait.jpg';
                        img.onload = () => { setUseFallback(false); setImageLoaded(true); };
                        img.onerror = () => setUseFallback(true);
                      }}
                      onLoad={() => setImageLoaded(true)}
                    />

                    {/* Loading shimmer shown until image loads */}
                    {!imageLoaded && !useFallback && (
                      <div className="absolute inset-0 bg-gradient-to-br from-forest-900 via-emerald-primary/30 to-forest-950 animate-pulse" />
                    )}

                    {/* Subtle bottom vignette */}
                    <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-forest-950/80 to-transparent pointer-events-none" />
                  </div>

                  {/* Identification Nameplate below photo */}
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

                {/* Founder verified credential badge */}
                <div className="mt-3.5 flex items-center justify-center gap-1.5 text-xs text-gold-dark bg-amber-50 py-1.5 px-4 rounded-full border border-gold/30 font-semibold shadow-sm">
                  <Award className="w-3.5 h-3.5 text-gold-dark" />
                  <span>Verified Founder · BUCEF</span>
                </div>
              </div>
            </div>

            {/* Founder Message & Credentials (lg:col-span-7) */}
            <div className="lg:col-span-7 space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-forest-100 text-forest-800 border border-forest-200 uppercase tracking-wider mb-3">
                  <Sparkles className="w-3.5 h-3.5 text-gold" />
                  <span>Meet Our Founder</span>
                </div>

                <h2 className="font-serif text-3xl sm:text-4xl font-bold text-forest-900 leading-tight">
                  Adero Tracy
                </h2>
                
                <p className="mt-1 text-sm font-semibold text-emerald-primary uppercase tracking-wide">
                  Founder, Bugema University Community Empowerment Foundation
                </p>

                <p className="text-xs font-mono text-gold-dark mt-0.5">
                  Official Identification: {founder.studentId}
                </p>
              </div>

              {/* Verified Association Note */}
              <div className="p-4 rounded-xl bg-ivory-dark/60 border-l-4 border-gold text-xs sm:text-sm text-charcoal leading-relaxed flex items-start gap-3.5">
                <img
                  src="./images/bugema-university-logo.png"
                  alt="Bugema University Seal"
                  className="w-10 h-10 rounded-full bg-white object-contain p-0.5 shadow-sm border border-gold/30 flex-shrink-0 mt-0.5"
                />
                <div>
                  <p className="font-semibold text-forest-900 flex items-center gap-2 mb-1">
                    <Shield className="w-4 h-4 text-gold-dark" />
                    <span>Institutional Affiliation & Foundation Identity</span>
                  </p>
                  <p className="text-charcoal-muted">
                    Bugema University Community Empowerment Foundation is an initiative rooted in Bugema, Uganda, dedicated to inspiring community transformation through education, youth engagement, and sustainable development.
                  </p>
                </div>
              </div>

              {/* Founder's Message */}
              <div className="relative pl-6 sm:pl-8 border-l-2 border-gold/40">
                <Quote className="w-8 h-8 text-gold/30 absolute -left-4 -top-2 bg-white rounded-full p-1 border border-gold/20" />
                <h4 className="text-sm font-bold text-forest-900 uppercase tracking-wider mb-2">
                  Founder's Message
                </h4>
                <p className="text-sm sm:text-base text-charcoal-muted leading-relaxed italic">
                  "{founder.message}"
                </p>
              </div>

              {/* Core Commitment Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <div className="p-3.5 rounded-xl bg-white border border-forest-100 shadow-sm">
                  <span className="text-xs font-bold text-forest-900 uppercase tracking-wider block">
                    Leadership Philosophy
                  </span>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Grassroots participation, youth mobilization, and verifiable community empowerment.
                  </p>
                </div>
                <div className="p-3.5 rounded-xl bg-white border border-forest-100 shadow-sm">
                  <span className="text-xs font-bold text-forest-900 uppercase tracking-wider block">
                    Institutional Spirit
                  </span>
                  <p className="text-xs text-charcoal-muted mt-1">
                    Channeling academic knowledge and student energy into tangible community uplifting.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
