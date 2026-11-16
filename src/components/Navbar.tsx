import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, HeartHandshake, Phone, Mail, MapPin } from 'lucide-react';

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Founder', path: '/founder' },
    { name: 'Programs', path: '/programs' },
    { name: 'Projects', path: '/projects' },
    { name: 'Impact', path: '/impact' },
    { name: 'Team', path: '/team' },
    { name: 'News & Events', path: '/news' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <>
      {/* Top Banner Accent */}
      <div className="bg-forest-950 text-ivory/80 text-xs py-2 px-4 border-b border-gold/20 hidden md:block">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 text-gold-light">
              <MapPin className="w-3.5 h-3.5 text-gold" />
              Bugema, Luweero District, Uganda
            </span>
            <span className="flex items-center gap-2 text-ivory/80">
              <img
                src="./images/bugema-university-logo.png"
                alt="Bugema University"
                className="w-4 h-4 rounded-full bg-white object-contain shadow-sm"
              />
              Associated with Bugema University
            </span>
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-gold" />
              contact@bucef.org
            </span>
            <Link
              to="/get-involved"
              className="text-gold-light hover:text-white font-medium transition-colors"
            >
              Volunteer & Partner With Us →
            </Link>
          </div>
        </div>
      </div>

      {/* Main Sticky Navbar */}
      <header
        className={`sticky top-0 z-40 w-full transition-all duration-300 ${
          isScrolled
            ? 'bg-forest-900/95 backdrop-blur-md shadow-elevated border-b border-gold/30 py-3'
            : 'bg-forest-900 border-b border-gold/20 py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            {/* Logos: BUCEF and Bugema University */}
            <div className="flex items-center gap-3">
              <Link to="/" className="flex items-center gap-3 group focus:outline-none focus:ring-2 focus:ring-gold rounded-lg p-1">
                <img
                  src="./logo-white.svg"
                  alt="Bugema University Community Empowerment Foundation"
                  className="h-10 sm:h-12 w-auto transition-transform duration-300 group-hover:scale-102"
                />
              </Link>
              <div className="hidden sm:flex items-center pl-3 border-l border-gold/30">
                <img
                  src="./images/bugema-university-logo.png"
                  alt="Bugema University"
                  className="h-9 w-9 rounded-full bg-white object-contain p-0.5 shadow-md border border-gold/30"
                  title="Associated with Bugema University · Excellence in Service (Est. 1948)"
                />
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center space-x-1 xl:space-x-2">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`px-3 py-1.5 rounded-lg text-xs xl:text-sm font-medium transition-all duration-200 relative ${
                      isActive
                        ? 'text-gold-light font-semibold bg-forest-800/80 shadow-sm'
                        : 'text-ivory/85 hover:text-white hover:bg-forest-800/40'
                    }`}
                  >
                    {link.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-3 right-3 h-[2px] bg-gold rounded-full" />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Action CTA & Mobile Trigger */}
            <div className="flex items-center gap-3">
              <Link
                to="/get-involved"
                className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl text-xs xl:text-sm font-semibold btn-gold"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Get Involved</span>
              </Link>

              {/* Mobile Menu Toggle Button */}
              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 rounded-xl text-ivory hover:text-gold hover:bg-forest-800 border border-gold/20 transition-colors focus:outline-none focus:ring-2 focus:ring-gold"
                aria-expanded={isOpen}
                aria-label="Toggle navigation menu"
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        {isOpen && (
          <div className="lg:hidden bg-forest-950 border-b border-gold/30 px-4 pt-3 pb-6 animate-fade-in shadow-2xl">
            <div className="space-y-1">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                    className={`block px-4 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                      isActive
                        ? 'bg-forest-800 text-gold-light font-bold border-l-4 border-gold'
                        : 'text-ivory/80 hover:text-white hover:bg-forest-900'
                    }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>

            <div className="mt-5 pt-4 border-t border-forest-800 space-y-3">
              <Link
                to="/get-involved"
                className="w-full flex items-center justify-center gap-2 px-5 py-3 rounded-xl font-semibold btn-gold text-sm shadow-md"
              >
                <HeartHandshake className="w-4 h-4" />
                <span>Get Involved / Volunteer</span>
              </Link>

              <div className="px-2 pt-2 text-xs text-ivory/70 space-y-2">
                <div className="flex items-center gap-2">
                  <img
                    src="./images/bugema-university-logo.png"
                    alt="Bugema University"
                    className="w-5 h-5 rounded-full bg-white object-contain shadow-sm"
                  />
                  <span>Associated with Bugema University</span>
                </div>
                <p>📍 Bugema, Luweero District, Uganda</p>
                <p>✉️ contact@bucef.org</p>
              </div>
            </div>
          </div>
        )}
      </header>
    </>
  );
};
