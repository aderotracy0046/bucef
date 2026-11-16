import React from 'react';
import { Link } from 'react-router-dom';
import {
  Heart,
  Mail,
  Phone,
  MapPin,
  ExternalLink,
  ShieldCheck,
  Sparkles,
  ArrowUpRight,
} from 'lucide-react';
import foundationData from '../data/foundation.json';

export const Footer: React.FC = () => {
  const { organization } = foundationData;

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About BUCEF', path: '/about' },
    { name: 'Meet Our Founder', path: '/founder' },
    { name: 'Our Programs', path: '/programs' },
    { name: 'Showcase Projects', path: '/projects' },
    { name: 'Impact Targets', path: '/impact' },
    { name: 'Leadership & Team', path: '/team' },
    { name: 'News & Events', path: '/news' },
    { name: 'Get Involved', path: '/get-involved' },
    { name: 'Contact Us', path: '/contact' },
  ];

  const programLinks = [
    { name: 'Youth Empowerment & Skills', path: '/programs' },
    { name: "Women's Economic Resilience", path: '/programs' },
    { name: 'Education & Learning Support', path: '/programs' },
    { name: 'Community Health Awareness', path: '/programs' },
    { name: 'Environmental Conservation', path: '/programs' },
    { name: 'Grassroots Innovation', path: '/programs' },
  ];

  return (
    <footer className="bg-forest-950 text-ivory border-t-2 border-gold/40 relative overflow-hidden">
      {/* Background Subtle Accent Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#C6A15B_1px,transparent_1px)] [background-size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 mb-14">
          {/* Col 1: Identity & Founder badge (lg:col-span-4) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="flex items-center gap-3">
              <Link to="/" className="inline-block">
                <img
                  src="./logo-white.svg"
                  alt="BUCEF - Bugema University Community Empowerment Foundation"
                  className="h-12 w-auto"
                />
              </Link>
              <div className="pl-3 border-l border-gold/30">
                <img
                  src="./images/bugema-university-logo.png"
                  alt="Bugema University"
                  className="h-10 w-10 rounded-full bg-white object-contain p-0.5 shadow-md border border-gold/30"
                  title="Associated with Bugema University · Excellence in Service"
                />
              </div>
            </div>
            <p className="text-sm text-ivory/80 leading-relaxed max-w-sm">
              {organization.subTagline}
            </p>

            {/* Founder Note Card */}
            <div className="p-3.5 rounded-xl bg-forest-900/80 border border-gold/30 backdrop-blur-sm max-w-sm">
              <div className="flex items-center gap-2 text-xs font-semibold text-gold-light uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-gold" />
                <span>Founder Leadership</span>
              </div>
              <p className="mt-1 text-sm font-serif font-bold text-ivory">
                {organization.founder.name}
              </p>
              <p className="text-xs text-ivory/70">
                Founder, Bugema University Community Empowerment Foundation
              </p>
              <p className="text-[11px] font-mono text-gold-light mt-0.5">
                ID: {organization.founder.studentId}
              </p>
            </div>
          </div>

          {/* Col 2: Quick Links (lg:col-span-3) */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-lg font-bold text-ivory border-b border-gold/30 pb-2 mb-4 flex items-center justify-between">
              <span>Quick Navigation</span>
              <span className="w-2 h-2 rounded-full bg-gold" />
            </h4>
            <ul className="grid grid-cols-2 gap-2 text-xs sm:text-sm">
              {quickLinks.map((item, idx) => (
                <li key={idx}>
                  <Link
                    to={item.path}
                    className="text-ivory/75 hover:text-gold-light hover:translate-x-1 inline-flex items-center gap-1 transition-all"
                  >
                    <span>{item.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 3: Focus Programs (lg:col-span-2) */}
          <div className="lg:col-span-2">
            <h4 className="font-serif text-lg font-bold text-ivory border-b border-gold/30 pb-2 mb-4 flex items-center justify-between">
              <span>Our Pillars</span>
              <span className="w-2 h-2 rounded-full bg-emerald-primary" />
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm">
              {programLinks.map((prog, idx) => (
                <li key={idx}>
                  <Link
                    to={prog.path}
                    className="text-ivory/75 hover:text-gold-light transition-colors block"
                  >
                    {prog.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Col 4: Contact & Location (lg:col-span-3) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-lg font-bold text-ivory border-b border-gold/30 pb-2 mb-4 flex items-center justify-between">
              <span>Contact & Presence</span>
              <span className="w-2 h-2 rounded-full bg-gold" />
            </h4>

            <div className="text-xs sm:text-sm space-y-3 text-ivory/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold mt-1 flex-shrink-0" />
                <span>
                  Bugema, Luweero District, Uganda
                  <span className="block text-[11px] text-ivory/60 mt-0.5">
                    Main Campus Vicinity
                  </span>
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                <span>contact@bucef.org</span>
              </div>

              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                <span>+256 (0) 700 000 000</span>
              </div>
            </div>

            <div className="pt-2">
              <Link
                to="/contact"
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-forest-900 border border-gold/40 text-gold-light hover:bg-gold hover:text-forest-950 transition-all"
              >
                <span>Direct Contact Desk</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>

        {/* Disclaimer / Transparency Note */}
        <div className="pt-6 pb-6 border-t border-forest-900 text-xs text-ivory/60 leading-relaxed text-center sm:text-left">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 text-ivory/80">
              <img
                src="./images/bugema-university-logo.png"
                alt="Bugema University"
                className="w-7 h-7 rounded-full bg-white object-contain p-0.5 shadow-sm border border-gold/30 flex-shrink-0"
              />
              <span>
                <strong>Institutional Affiliation:</strong> Associated with Bugema University, Uganda. BUCEF operates with the institutional ethos of <em>"Excellence in Service"</em>.
              </span>
            </div>
            <div className="text-[11px] text-gold-light font-mono">
              Bugema University · Est. 1948
            </div>
          </div>
        </div>

        {/* Bottom Bar: Copyright & Attribution */}
        <div className="pt-6 border-t border-gold/15 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/50">
          <p>
            © {new Date().getFullYear()} Bugema University Community Empowerment Foundation (BUCEF). All rights reserved.
          </p>
          <p className="flex items-center gap-1">
            <span>Built with commitment for community transformation in Uganda</span>
          </p>
        </div>
      </div>
    </footer>
  );
};
