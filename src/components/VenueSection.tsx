'use client';

import React from 'react';
import { MapPin, Navigation, Car, Shield, PhoneCall, Sparkles } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface VenueProps {
  lang: Language;
}

export default function VenueSection({ lang }: VenueProps) {
  const t = translations[lang].venue;

  return (
    <section id="venue" className="py-16 md:py-24 bg-wedding-cream text-wedding-maroon-dark relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center space-x-2 text-wedding-gold-dark mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="font-telugu font-semibold uppercase tracking-widest text-sm">
              {t.sectionTitle}
            </span>
            <Sparkles className="w-5 h-5" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-wedding-maroon drop-shadow-sm">
            {t.sectionTitle}
          </h2>
          <p className="mt-3 font-telugu text-base sm:text-lg text-gray-700">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-wedding-gold mx-auto mt-4 rounded-full" />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Details Panel */}
          <div className="lg:col-span-5 bg-wedding-cream-card rounded-3xl p-6 sm:p-8 border-2 border-wedding-gold/40 shadow-xl flex flex-col justify-between space-y-6">
            
            <div>
              <div className="flex items-center space-x-2 text-wedding-gold-dark font-telugu font-bold text-sm uppercase tracking-wider mb-2">
                <MapPin className="w-5 h-5 text-wedding-maroon" />
                <span>Kalyana Mandapam</span>
              </div>
              <h3 className="text-2xl font-heading font-bold text-wedding-maroon-dark leading-snug">
                {t.name}
              </h3>
              <p className="mt-2 text-sm sm:text-base text-gray-700 font-sans flex items-start space-x-2">
                <span className="font-semibold text-wedding-maroon">Address:</span>
                <span>{t.address}</span>
              </p>
            </div>

            {/* Venue Highlights */}
            <div className="space-y-4 pt-4 border-t border-wedding-gold/30">
              <h4 className="font-telugu font-bold text-base text-wedding-maroon">
                {t.landmarksTitle}
              </h4>
              <div className="space-y-3 text-xs sm:text-sm text-gray-700">
                <div className="flex items-center space-x-3 bg-wedding-cream p-3 rounded-xl border border-wedding-gold/30">
                  <Car className="w-5 h-5 text-wedding-gold-dark flex-shrink-0" />
                  <span>{t.valet}</span>
                </div>
                <div className="flex items-center space-x-3 bg-wedding-cream p-3 rounded-xl border border-wedding-gold/30">
                  <Shield className="w-5 h-5 text-wedding-gold-dark flex-shrink-0" />
                  <span>{t.acHall}</span>
                </div>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3 pt-2">
              <a
                href="https://maps.google.com/?q=Dhana+Lakshmi+AC+Function+Hall+Banaganapalle"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full bg-wedding-maroon hover:bg-wedding-maroon-dark text-wedding-gold font-bold font-sans text-sm px-6 py-3.5 rounded-xl shadow-md transition-colors duration-200 flex items-center justify-center space-x-2"
              >
                <Navigation className="w-4 h-4" />
                <span>{t.getDirectionsBtn}</span>
              </a>
            </div>

          </div>

          {/* Right Embedded Google Map */}
          <div className="lg:col-span-7 rounded-3xl overflow-hidden border-2 border-wedding-gold shadow-2xl min-h-[350px] lg:min-h-[450px] relative">
            <iframe
              title="Wedding Venue Location Map"
              src="https://maps.google.com/maps?q=Dhana+Lakshmi+AC+Function+Hall+Banaganapalle&t=&z=15&ie=UTF8&iwloc=&output=embed"
              width="100%"
              height="100%"
              style={{ border: 0, minHeight: '380px' }}
              allowFullScreen={false}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="w-full h-full"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
