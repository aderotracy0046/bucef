import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, HeartHandshake, Sparkles, MapPin, ShieldCheck, Users } from 'lucide-react';
import { ThreeDScene } from './ThreeDScene';

export const Hero: React.FC = () => {
  return (
    <section className="relative min-h-[92vh] flex items-center justify-center bg-forest-900 text-ivory overflow-hidden pt-8 pb-16 lg:py-20">
      {/* Background Decorative Gradients & Radial Glows */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(25,122,88,0.35),rgba(18,61,50,0.98))]" />
      
      {/* Subtle Gold Dust Glow on the right */}
      <div className="absolute top-1/4 right-5 w-96 h-96 bg-gold/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-5 w-80 h-80 bg-emerald-primary/15 rounded-full blur-3xl pointer-events-none" />

      {/* Grid Mesh Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:40px_40px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content (lg:col-span-7) */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Institution Badge */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-forest-950/80 border border-gold/40 backdrop-blur-md text-xs sm:text-sm font-medium text-gold-light shadow-md">
              <img
                src="./images/bugema-university-logo.png"
                alt="Bugema University"
                className="w-5 h-5 rounded-full bg-white object-contain shadow-sm flex-shrink-0"
              />
              <span>Bugema, Uganda</span>
              <span className="text-ivory/40">•</span>
              <span className="text-ivory/90">Associated with Bugema University</span>
            </div>

            {/* Main Headline */}
            <h1 className="font-serif text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-ivory leading-[1.15]">
              Empowering Communities.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold-light via-gold to-emerald-300">
                Transforming Lives.
              </span>{' '}
              Building Sustainable Futures.
            </h1>

            {/* Supporting Description */}
            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-sans">
              Bugema University Community Empowerment Foundation is committed to inspiring positive change through education, community engagement, empowerment, innovation and sustainable development.
            </p>

            {/* CTAs */}
            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                to="/about"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold btn-gold flex items-center justify-center gap-2 group text-sm sm:text-base"
              >
                <span>Explore Our Mission</span>
                <ArrowRight className="w-4 h-4 transform group-hover:translate-x-1 transition-transform" />
              </Link>

              <Link
                to="/get-involved"
                className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-semibold btn-outline-gold flex items-center justify-center gap-2 text-sm sm:text-base backdrop-blur-sm"
              >
                <HeartHandshake className="w-4 h-4 text-gold" />
                <span>Get Involved</span>
              </Link>
            </div>

            {/* Quick Hero Highlights Bar */}
            <div className="pt-8 border-t border-forest-800/80 grid grid-cols-3 gap-4 max-w-lg mx-auto lg:mx-0">
              <div className="text-left">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  6
                </span>
                <span className="text-xs text-ivory/70">Pillar Programs</span>
              </div>
              <div className="text-left">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  100%
                </span>
                <span className="text-xs text-ivory/70">Community Driven</span>
              </div>
              <div className="text-left">
                <span className="block font-serif text-2xl sm:text-3xl font-bold text-gold-light">
                  Bugema
                </span>
                <span className="text-xs text-ivory/70">Uganda Localized</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3D Interactive Centerpiece (lg:col-span-5) */}
          <div className="lg:col-span-5 flex items-center justify-center relative">
            {/* Centerpiece Container with Aspect Ratio */}
            <div className="relative w-full max-w-md aspect-square flex items-center justify-center">
              {/* Outer decorative ring */}
              <div className="absolute inset-0 rounded-full border border-gold/20 animate-spin-slow pointer-events-none" />
              <div className="absolute inset-4 rounded-full border border-emerald-primary/30 pointer-events-none" />

              {/* The 3D Scene */}
              <ThreeDScene className="w-full h-full" interactive={true} />

              {/* Floating Badge 1: Founder Tag */}
              <div className="absolute top-4 -left-2 sm:-left-6 p-3 rounded-2xl bg-forest-950/85 backdrop-blur-md border border-gold/30 shadow-elevated flex items-center gap-3 animate-bounce-slow">
                <div className="w-9 h-9 rounded-xl bg-forest-900 border border-gold/40 flex items-center justify-center text-gold">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-gold font-semibold uppercase tracking-wider block">
                    Leadership
                  </span>
                  <span className="text-xs font-serif font-bold text-ivory block">
                    Adero Tracy
                  </span>
                  <span className="text-[9px] font-mono text-ivory/60 block">
                    Founder • 25/EDS/BU/R/0046
                  </span>
                </div>
              </div>

              {/* Floating Badge 2: Community Focus */}
              <div className="absolute -bottom-2 -right-2 sm:-right-4 p-3 rounded-2xl bg-forest-950/85 backdrop-blur-md border border-gold/30 shadow-elevated flex items-center gap-3">
                <div className="w-9 h-9 rounded-xl bg-emerald-primary/30 border border-emerald-400/40 flex items-center justify-center text-emerald-300">
                  <Users className="w-4 h-4" />
                </div>
                <div className="text-left">
                  <span className="text-[10px] text-emerald-300 font-semibold uppercase tracking-wider block">
                    Impact Target
                  </span>
                  <span className="text-xs font-serif font-bold text-ivory block">
                    Youth & Women
                  </span>
                  <span className="text-[9px] text-ivory/70 block">
                    Grassroots Uplifting
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
