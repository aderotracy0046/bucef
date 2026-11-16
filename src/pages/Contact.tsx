import React, { useState } from 'react';
import {
  MapPin,
  Mail,
  Phone,
  Clock,
  Send,
  ShieldCheck,
  CheckCircle2,
  ExternalLink,
  MessageSquare,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import foundationData from '../data/foundation.json';

export const Contact: React.FC = () => {
  const { organization } = foundationData;
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    try {
      confetti({
        particleCount: 70,
        spread: 50,
        origin: { y: 0.6 },
        colors: ['#197A58', '#C6A15B', '#123D32'],
      });
    } catch {
      // Confetti fallback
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
              <MessageSquare className="w-3.5 h-3.5 text-gold" />
              <span>Contact Desk</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              Get in Touch with BUCEF
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              We welcome inquiries from community members, students, university mentors, development partners, and researchers.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Details Left (lg:col-span-5) */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white p-8 rounded-3xl border border-forest-100 shadow-soft space-y-6">
              <h3 className="font-serif text-2xl font-bold text-forest-900 border-b border-forest-100 pb-4">
                Foundation Inquiries Desk
              </h3>

              <div className="space-y-6">
                {/* Physical Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-200 flex items-center justify-center text-emerald-primary flex-shrink-0 mt-1">
                    <MapPin className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      Physical Vicinity
                    </h4>
                    <p className="text-sm text-charcoal mt-1">
                      Bugema University Main Campus Vicinity
                    </p>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Bugema, Luweero District, Uganda
                    </p>
                  </div>
                </div>

                {/* Email Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-200 flex items-center justify-center text-emerald-primary flex-shrink-0 mt-1">
                    <Mail className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      Official Email
                    </h4>
                    <p className="text-sm font-semibold text-charcoal mt-1">
                      {foundationData.organization.contact.email}
                    </p>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      {foundationData.organization.contact.emailNote}
                    </p>
                  </div>
                </div>

                {/* Telephone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-200 flex items-center justify-center text-emerald-primary flex-shrink-0 mt-1">
                    <Phone className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      Telephone Helpline
                    </h4>
                    <p className="text-sm font-semibold text-charcoal mt-1">
                      {foundationData.organization.contact.phone}
                    </p>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      {foundationData.organization.contact.phoneNote}
                    </p>
                  </div>
                </div>

                {/* Operating Hours */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-forest-50 border border-forest-200 flex items-center justify-center text-emerald-primary flex-shrink-0 mt-1">
                    <Clock className="w-5 h-5 text-gold-dark" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-forest-900">
                      Community Desk Hours
                    </h4>
                    <p className="text-sm text-charcoal mt-1">
                      Monday – Friday: 8:30 AM – 5:00 PM EAT
                    </p>
                    <p className="text-xs text-charcoal-muted mt-0.5">
                      Saturday: Volunteer activities by appointment
                    </p>
                  </div>
                </div>
              </div>

              {/* Founder Reference Card */}
              <div className="p-4 rounded-2xl bg-forest-900 text-ivory border border-gold/30 flex items-center justify-between gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold text-gold-light tracking-wider block">
                    Founder Leadership
                  </span>
                  <p className="font-serif text-lg font-bold text-ivory mt-0.5">
                    Adero Tracy
                  </p>
                  <p className="text-xs text-ivory/70">
                    Founder, Bugema University Community Empowerment Foundation
                  </p>
                  <p className="text-[11px] font-mono text-gold-light mt-1">
                    ID: 25/EDS/BU/R/0046
                  </p>
                </div>
                <img
                  src="./images/bugema-university-logo.png"
                  alt="Bugema University Seal"
                  className="w-12 h-12 rounded-full bg-white object-contain p-0.5 shadow-md border border-gold/40 flex-shrink-0"
                  title="Associated with Bugema University"
                />
              </div>
            </div>

            {/* Interactive Uganda Map Frame */}
            <div className="rounded-3xl overflow-hidden border-2 border-gold/30 shadow-soft bg-white p-6">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-emerald-primary" />
                  <h4 className="font-serif font-bold text-forest-900 text-sm">
                    Bugema, Uganda Geospatial Location
                  </h4>
                </div>
                <span className="text-[11px] font-mono text-charcoal-muted">
                  0.5694° N, 32.6456° E
                </span>
              </div>

              <div className="relative w-full h-56 rounded-2xl overflow-hidden bg-forest-950 flex flex-col items-center justify-center p-6 text-center text-ivory">
                <div className="w-12 h-12 rounded-full bg-forest-900 border-2 border-gold flex items-center justify-center text-gold mb-3 shadow-gold-glow animate-pulse">
                  <MapPin className="w-6 h-6" />
                </div>
                <h5 className="font-serif text-base font-bold text-ivory">
                  Bugema, Luweero District
                </h5>
                <p className="text-xs text-ivory/70 mt-1 max-w-xs">
                  Approx. 32 kilometers north of Kampala via the Gayaza-Ziroobwe Highway, Uganda.
                </p>
                <a
                  href="https://maps.google.com/?q=Bugema+University+Uganda"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs text-gold-light font-semibold hover:underline"
                >
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          {/* Contact Message Form (lg:col-span-7) */}
          <div className="lg:col-span-7 bg-white p-8 sm:p-12 rounded-3xl border-2 border-gold/30 shadow-elevated">
            <div className="mb-8">
              <span className="text-xs uppercase font-bold tracking-wider text-emerald-primary">
                Send a Direct Message
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-forest-900 mt-1">
                We'd Love to Hear From You
              </h2>
              <p className="text-xs sm:text-sm text-charcoal-muted mt-2">
                Have a question about our programs or wish to share feedback? Leave your message below.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-forest-50 border-2 border-gold/40 text-center space-y-4 animate-scale-up">
                <div className="w-14 h-14 rounded-full bg-forest-900 text-gold flex items-center justify-center mx-auto shadow-gold-glow">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-serif text-2xl font-bold text-forest-900">
                  Message Transmitted!
                </h3>
                <p className="text-sm text-charcoal-muted max-w-md mx-auto leading-relaxed">
                  Thank you for reaching out. In this demonstration deployment, submissions are captured for review by the BUCEF communications team in Bugema.
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => {
                      setSubmitted(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800"
                  >
                    Send Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                      Your Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. John Bosco"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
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
                      placeholder="e.g. john@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Subject / Topic *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Inquiry regarding Youth Digital Skills Program"
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-charcoal mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Please write your detailed inquiry or feedback here..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/40"
                  />
                </div>

                <div className="p-3.5 rounded-xl bg-ivory-dark/40 border border-gold/20 flex items-center gap-2.5 text-xs text-charcoal/70">
                  <ShieldCheck className="w-4 h-4 text-emerald-primary flex-shrink-0" />
                  <span>Your information will never be shared with unverified external parties.</span>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl font-semibold btn-gold text-sm sm:text-base flex items-center justify-center gap-2 text-forest-950 shadow-md"
                >
                  <Send className="w-4 h-4" />
                  <span>Transmit Message</span>
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};
