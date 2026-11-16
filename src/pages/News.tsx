import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, MapPin, Tag, Search, ArrowRight, BookOpen, Share2 } from 'lucide-react';
import { SectionHeading } from '../components/SectionHeading';
import eventsData from '../data/events.json';
import { Link } from 'react-router-dom';

export const News: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'news' | 'events'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedArticle, setSelectedArticle] = useState<typeof eventsData.articles[0] | null>(null);

  const filteredArticles = eventsData.articles.filter((art) => {
    return (
      art.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      art.category.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  const filteredEvents = eventsData.upcomingEvents.filter((evt) => {
    return (
      evt.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
      evt.location.toLowerCase().includes(searchQuery.toLowerCase())
    );
  });

  return (
    <div className="bg-ivory min-h-screen py-12 md:py-20">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="rounded-3xl bg-forest-900 text-ivory p-8 sm:p-12 lg:p-16 border-2 border-gold/30 shadow-elevated relative overflow-hidden">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(198,161,91,0.2),transparent_50%)]" />

          <div className="relative z-10 max-w-3xl space-y-4">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-forest-950/70 text-gold-light border border-gold/30 text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-gold" />
              <span>Editorial Desk</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-5xl font-bold text-ivory leading-tight">
              News, Announcements & Events
            </h1>

            <p className="text-base sm:text-lg text-ivory/85 leading-relaxed">
              Stay connected with stories of community impact, organizational updates, and upcoming volunteer gatherings in Bugema.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Filter & Search Bar */}
        <div className="p-4 sm:p-6 rounded-2xl bg-white border border-forest-100 shadow-soft flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('all')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'all'
                  ? 'bg-forest-900 text-gold-light'
                  : 'bg-ivory text-charcoal/70 hover:bg-forest-50'
              }`}
            >
              All Updates
            </button>
            <button
              onClick={() => setActiveTab('news')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'news'
                  ? 'bg-forest-900 text-gold-light'
                  : 'bg-ivory text-charcoal/70 hover:bg-forest-50'
              }`}
            >
              Articles & Perspectives ({eventsData.articles.length})
            </button>
            <button
              onClick={() => setActiveTab('events')}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                activeTab === 'events'
                  ? 'bg-forest-900 text-gold-light'
                  : 'bg-ivory text-charcoal/70 hover:bg-forest-50'
              }`}
            >
              Community Events ({eventsData.upcomingEvents.length})
            </button>
          </div>

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-charcoal/40 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search news or events..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-200 text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-emerald-primary bg-ivory/50"
            />
          </div>
        </div>

        {/* 1. ARTICLES SECTION */}
        {(activeTab === 'all' || activeTab === 'news') && (
          <section className="space-y-6">
            <div className="border-b border-forest-100 pb-3 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-forest-900">
                Foundation Perspectives & Stories
              </h3>
              <span className="text-xs text-charcoal-muted font-medium">
                {filteredArticles.length} Stories Published
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {filteredArticles.map((article) => (
                <article
                  key={article.id}
                  className="rounded-2xl overflow-hidden glass-card border border-gold/20 hover:border-gold/50 transition-all hover:shadow-elevated flex flex-col justify-between group"
                >
                  <div>
                    <div className="relative h-48 w-full overflow-hidden bg-forest-900">
                      <img
                        src={article.image}
                        alt={article.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        loading="lazy"
                      />
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-forest-900/90 text-ivory border border-gold/30">
                          {article.category}
                        </span>
                      </div>
                    </div>

                    <div className="p-6">
                      <div className="flex items-center gap-2 text-xs text-charcoal/60 mb-2">
                        <span>{article.date}</span>
                        <span>•</span>
                        <span>{article.readTime}</span>
                      </div>

                      <h4 className="font-serif text-lg font-bold text-forest-900 group-hover:text-emerald-primary transition-colors">
                        {article.title}
                      </h4>

                      <p className="text-xs sm:text-sm text-charcoal-muted mt-2.5 leading-relaxed line-clamp-3">
                        {article.summary}
                      </p>
                    </div>
                  </div>

                  <div className="p-6 pt-0 border-t border-forest-100/60 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedArticle(article)}
                      className="text-xs font-semibold text-emerald-primary hover:text-forest-900 inline-flex items-center gap-1"
                    >
                      <span>Read Story</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] text-charcoal/50">{article.author}</span>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* 2. UPCOMING EVENTS SECTION */}
        {(activeTab === 'all' || activeTab === 'events') && (
          <section className="space-y-6 pt-6">
            <div className="border-b border-forest-100 pb-3 flex items-center justify-between">
              <h3 className="font-serif text-2xl font-bold text-forest-900">
                Upcoming Community Calendar
              </h3>
              <span className="text-xs text-charcoal-muted font-medium">
                {filteredEvents.length} Events Scheduled
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {filteredEvents.map((evt) => (
                <div
                  key={evt.id}
                  className="p-6 rounded-2xl bg-white border border-forest-100 shadow-soft hover:border-gold transition-all flex flex-col justify-between"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-forest-800 text-ivory">
                        {evt.category}
                      </span>
                      <span className="text-[11px] font-semibold text-gold-dark">
                        {evt.status}
                      </span>
                    </div>

                    <h4 className="font-serif text-lg font-bold text-forest-900">
                      {evt.title}
                    </h4>

                    <div className="space-y-1.5 text-xs text-charcoal/70 bg-forest-50 p-3 rounded-xl border border-forest-100">
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{evt.date}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Clock className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{evt.time}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-gold-dark" />
                        <span>{evt.location}</span>
                      </div>
                    </div>

                    <p className="text-xs text-charcoal-muted leading-relaxed">
                      {evt.summary}
                    </p>
                  </div>

                  <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between">
                    <Link
                      to="/get-involved"
                      className="px-4 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-emerald-primary transition-colors inline-flex items-center gap-1.5"
                    >
                      <span>Register Interest</span>
                    </Link>
                    <span className="text-[11px] text-charcoal/50">Free Admission</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

      </div>

      {/* Article Modal Reader */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-charcoal/80 backdrop-blur-sm animate-fade-in">
          <div className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-gold/40 overflow-hidden max-h-[90vh] flex flex-col animate-scale-up">
            <div className="relative h-56 w-full bg-forest-950">
              <img
                src={selectedArticle.image}
                alt={selectedArticle.title}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/40 to-transparent" />
              <button
                onClick={() => setSelectedArticle(null)}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-forest-900/80 text-ivory hover:text-gold flex items-center justify-center border border-gold/30 text-xs"
              >
                ✕
              </button>
              <div className="absolute bottom-4 left-6 right-6 text-ivory">
                <span className="px-2.5 py-0.5 rounded-full text-xs font-semibold bg-gold text-forest-950">
                  {selectedArticle.category}
                </span>
                <h3 className="font-serif text-xl sm:text-2xl font-bold mt-2">
                  {selectedArticle.title}
                </h3>
              </div>
            </div>

            <div className="p-6 md:p-8 overflow-y-auto space-y-4">
              <div className="flex items-center justify-between text-xs text-charcoal/60 border-b pb-3">
                <span>By {selectedArticle.author}</span>
                <span>{selectedArticle.date} • {selectedArticle.readTime}</span>
              </div>

              <div className="text-sm md:text-base text-charcoal leading-relaxed space-y-3 font-serif">
                <p className="font-sans font-medium text-forest-900">
                  {selectedArticle.summary}
                </p>
                <p className="text-charcoal-muted">
                  {selectedArticle.content}
                </p>
              </div>

              <div className="pt-4 border-t flex flex-wrap gap-1.5">
                {selectedArticle.tags.map((t, idx) => (
                  <span key={idx} className="text-xs bg-forest-50 text-forest-800 px-2.5 py-0.5 rounded-md border border-forest-100">
                    #{t}
                  </span>
                ))}
              </div>

              <div className="pt-2 text-right">
                <button
                  onClick={() => setSelectedArticle(null)}
                  className="px-5 py-2 rounded-xl bg-forest-900 text-ivory text-xs font-semibold hover:bg-forest-800"
                >
                  Close Article
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
