import React, { useState } from 'react';
import {
  HeartHandshake,
  Users,
  Building,
  GraduationCap,
  Sparkles,
  CheckCircle2,
  Send,
  ShieldCheck,
  Calendar,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { SectionHeading } from '../components/SectionHeading';

export const GetInvolved: React.FC = () => {
  const [formType, setFormType] = useState<'volunteer' | 'partner' | 'support' | 'participant'>('volunteer');
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    interest: 'Youth Skills Mentorship',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Trigger celebration confetti
    try {
      confetti({
        particleCount: 80,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#197A58', '#C6A15B', '#123D32', '#dfc285'],
      });
    } catch {
      // Fallback if canvas is not supported
    }
  };

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.25),transparent_50%)]" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <HeartHandshake className="w-3.5 h-3.5 text-gold" />
              <span>Get Involved</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Join Hands with BUCEF for Lasting Community Impact
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Every transformational journey thrives on collective action. Discover multiple pathways to contribute your expertise, time, or institutional support.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        {/* 4 Pillars of Involvement Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {/* 1. Volunteer */}
          <div
            onClick={() => setFormType('volunteer')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              formType === 'volunteer'
                ? 'bg-forest-900 text-ivory border-gold shadow-gold-glow scale-102'
                : 'bg-white text-forest-900 border-forest-100 hover:border-gold/50 shadow-soft'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-forest-950/30 flex items-center justify-center text-gold mb-4">
              <Users className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold mb-2">Become a Volunteer</h3>
            <p className={`text-xs leading-relaxed ${formType === 'volunteer' ? 'text-ivory/80' : 'text-charcoal-muted'}`}>
              Join student-led reading clinics, youth coding bootcamps, and tree-planting weekends.
            </p>
          </div>

          {/* 2. Partner */}
          <div
            onClick={() => setFormType('partner')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              formType === 'partner'
                ? 'bg-forest-900 text-ivory border-gold shadow-gold-glow scale-102'
                : 'bg-white text-forest-900 border-forest-100 hover:border-gold/50 shadow-soft'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-forest-950/30 flex items-center justify-center text-gold mb-4">
              <Building className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold mb-2">Become a Partner</h3>
            <p className={`text-xs leading-relaxed ${formType === 'partner' ? 'text-ivory/80' : 'text-charcoal-muted'}`}>
              Collaborate as an NGO, business, academic department, or community development agency.
            </p>
          </div>

          {/* 3. Support Programs */}
          <div
            onClick={() => setFormType('support')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              formType === 'support'
                ? 'bg-forest-900 text-ivory border-gold shadow-gold-glow scale-102'
                : 'bg-white text-forest-900 border-forest-100 hover:border-gold/50 shadow-soft'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-forest-950/30 flex items-center justify-center text-gold mb-4">
              <Sparkles className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold mb-2">Support Programs</h3>
            <p className={`text-xs leading-relaxed ${formType === 'support' ? 'text-ivory/80' : 'text-charcoal-muted'}`}>
              Provide educational materials, equipment donations, or pilot mentorship sponsorship.
            </p>
          </div>

          {/* 4. Participate */}
          <div
            onClick={() => setFormType('participant')}
            className={`p-6 rounded-2xl cursor-pointer transition-all duration-300 border-2 ${
              formType === 'participant'
                ? 'bg-forest-900 text-ivory border-gold shadow-gold-glow scale-102'
                : 'bg-white text-forest-900 border-forest-100 hover:border-gold/50 shadow-soft'
            }`}
          >
            <div className="w-12 h-12 rounded-xl bg-forest-950/30 flex items-center justify-center text-gold mb-4">
              <Calendar className="w-6 h-6" />
            </div>
            <h3 className="font-serif text-lg font-bold mb-2">Participate</h3>
            <p className={`text-xs leading-relaxed ${formType === 'participant' ? 'text-ivory/80' : 'text-charcoal-muted'}`}>
              Attend stakeholder roundtables, skills workshops, or environmental clean-ups.
            </p>
          </div>
        </div>

        {/* Form Container */}
        <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border-2 border-gold/30 shadow-elevated">
          <div className="text-center mb-8">
            <span className="text-xs uppercase font-bold tracking-wider text-emerald-primary">
              Registration & Expression of Interest
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mt-1 capitalize">
              {formType === 'volunteer' && 'Volunteer Registration'}
              {formType === 'partner' && 'Institutional Partnership Inquiry'}
              {formType === 'support' && 'Program Support & Sponsorship'}
              {formType === 'participant' && 'Community Activity Participation'}
            </h2>
            <p className="text-xs sm:text-sm text-charcoal-muted mt-2">
              Fill out your details below. Our community desk in Bugema will review and get in touch.
            </p>
          </div>

          {submitted ? (
            <div className="p-8 rounded-2xl bg-forest-50 border-2 border-gold/40 text-center space-y-4 animate-scale-up">
              <div className="w-14 h-14 rounded-full bg-forest-900 text-gold flex items-center justify-center mx-auto shadow-gold-glow">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h3 className="font-serif text-2xl font-bold text-forest-900">
                Thank You for Stepping Forward!
              </h3>
              <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
                Your expression of interest has been received. In this demonstration deployment, submissions are staged for the official foundation rollout in Bugema, Uganda.
              </p>
              <div className="pt-2">
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ fullName: '', email: '', phone: '', interest: 'Youth Skills Mentorship', message: '' });
                  }}
                  className="px-6 py-2.5 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800"
                >
                  Submit Another Inquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sarah Namubiru"
                    value={formData.fullName}
                    onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sarah@example.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Telephone Number (Uganda / International) *
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +256 700 000 000"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Area of Primary Interest *
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  >
                    <option value="Youth Skills Mentorship">Youth Skills & Tech Mentorship</option>
                    <option value="Women Economic Resilience">Women's Economic Empowerment</option>
                    <option value="Primary School Literacy">Primary Education & Literacy</option>
                    <option value="Tree Planting & Environment">Environmental Agroforestry</option>
                    <option value="Health Awareness Outreach">Community Health Outreach</option>
                    <option value="Institutional Partnership">Institutional / Academic Partnership</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                  Personal Message / Collaboration Summary
                </label>
                <textarea
                  rows={4}
                  required
                  placeholder="Tell us a little about your background, skills, or proposed institutional collaboration..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                />
              </div>

              <div className="p-3.5 rounded-xl bg-ivory-dark/40 border border-gold/20 flex items-center gap-2.5 text-xs text-charcoal/70">
                <ShieldCheck className="w-4 h-4 text-emerald-primary flex-shrink-0" />
                <span>We respect your privacy. Contact details are used strictly for BUCEF engagement communications.</span>
              </div>

              <button
                type="submit"
                className="w-full py-4 rounded-xl font-semibold btn-gold text-sm sm:text-base flex items-center justify-center gap-2 text-forest-950 shadow-md"
              >
                <Send className="w-4 h-4" />
                <span>Submit Expression of Interest</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
