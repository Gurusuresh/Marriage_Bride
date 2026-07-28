'use client';

import React from 'react';
import { Calendar, Clock, MapPin, Sparkles, Music, Sun, HeartHandshake, Utensils, ExternalLink } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface ScheduleProps {
  lang: Language;
}

export default function ScheduleSection({ lang }: ScheduleProps) {
  const t = translations[lang].schedule;

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'Sparkles': return <Sparkles className="w-6 h-6 text-wedding-gold" />;
      case 'Music': return <Music className="w-6 h-6 text-wedding-gold" />;
      case 'Sun': return <Sun className="w-6 h-6 text-wedding-gold" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-wedding-gold" />;
      case 'Utensils': return <Utensils className="w-6 h-6 text-wedding-gold" />;
      default: return <Sparkles className="w-6 h-6 text-wedding-gold" />;
    }
  };

  const handleAddToCalendar = (eventTitle: string, dateStr: string, venue: string) => {
    const title = encodeURIComponent(`Wedding Event: ${eventTitle}`);
    const details = encodeURIComponent(`You are invited to ${eventTitle} for Suneel & Guru Jyothi's Wedding.`);
    const location = encodeURIComponent(venue);
    const googleCalendarUrl = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${title}&details=${details}&location=${location}`;
    window.open(googleCalendarUrl, '_blank');
  };

  return (
    <section id="schedule" className="py-16 md:py-24 bg-gradient-to-b from-wedding-maroon-dark via-wedding-maroon to-wedding-maroon-dark text-wedding-cream relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-2 text-wedding-gold mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="font-telugu font-semibold uppercase tracking-widest text-sm">
              {t.sectionTitle}
            </span>
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient">
            {t.sectionTitle}
          </h2>
          <p className="mt-3 font-telugu text-amber-200 text-base sm:text-lg">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-wedding-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Timeline Cards Grid */}
        <div className="space-y-8 max-w-4xl mx-auto">
          {t.events.map((evt, idx) => (
            <div
              key={evt.id}
              className={`rounded-3xl p-6 sm:p-8 border-2 transition-all duration-300 relative overflow-hidden ${
                evt.featured
                  ? 'bg-gradient-to-r from-wedding-maroon-dark to-wedding-maroon border-wedding-gold shadow-gold-lg scale-102 ring-2 ring-wedding-gold/50'
                  : 'bg-wedding-maroon-dark/70 border-wedding-gold/40 shadow-maroon hover:border-wedding-gold'
              }`}
            >
              {/* Featured Ribbon Badge for Sumuhurtham */}
              {evt.featured && (
                <div className="absolute top-0 right-0 bg-gold-gradient text-wedding-maroon-dark font-bold font-sans text-xs px-4 py-1.5 rounded-bl-2xl uppercase tracking-wider shadow-md">
                  ✨ Auspicious Sumuhurtham
                </div>
              )}

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                
                {/* Event Info Left Column */}
                <div className="space-y-3 flex-1">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 rounded-2xl bg-wedding-maroon border border-wedding-gold/50 shadow-inner">
                      {getIcon(evt.icon)}
                    </div>
                    <div>
                      <h3 className="text-2xl font-heading font-bold text-wedding-gold">
                        {evt.title}
                      </h3>
                      <p className="font-telugu text-amber-200 text-sm font-semibold">
                        {evt.teluguTitle}
                      </p>
                    </div>
                  </div>

                  <p className="text-wedding-cream/90 text-sm font-sans leading-relaxed pt-1">
                    {evt.desc}
                  </p>

                  <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm pt-2 text-amber-100">
                    <div className="flex items-center space-x-1.5 bg-wedding-maroon/80 px-3 py-1.5 rounded-full border border-wedding-gold/30">
                      <Calendar className="w-4 h-4 text-wedding-gold" />
                      <span>{evt.date}</span>
                    </div>
                    <div className="flex items-center space-x-1.5 bg-wedding-maroon/80 px-3 py-1.5 rounded-full border border-wedding-gold/30">
                      <Clock className="w-4 h-4 text-wedding-gold" />
                      <span>{evt.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start space-x-1.5 text-xs sm:text-sm text-wedding-cream/80 pt-1">
                    <MapPin className="w-4 h-4 text-wedding-gold flex-shrink-0 mt-0.5" />
                    <span>{evt.venue}</span>
                  </div>
                </div>

                {/* Event Action Right Column */}
                <div className="flex flex-row md:flex-col gap-3 justify-end items-stretch pt-4 md:pt-0 border-t md:border-t-0 md:border-l border-wedding-gold/30 md:pl-6">
                  <button
                    onClick={() => handleAddToCalendar(evt.title, evt.date, evt.venue)}
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-wedding-maroon border border-wedding-gold text-wedding-gold hover:bg-wedding-gold hover:text-wedding-maroon-dark px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{t.addToCalendar}</span>
                  </button>
                  <a
                    href={evt.mapUrl || "#venue"}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 md:flex-none flex items-center justify-center space-x-2 bg-wedding-gold/15 border border-wedding-gold/40 text-wedding-cream hover:bg-wedding-gold/30 px-4 py-2.5 rounded-xl text-xs font-semibold transition-all duration-200"
                  >
                    <ExternalLink className="w-4 h-4 text-wedding-gold" />
                    <span>{t.getDirections}</span>
                  </a>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
