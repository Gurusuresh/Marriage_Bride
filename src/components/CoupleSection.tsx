'use client';

import React from 'react';
import Image from 'next/image';
import { Heart, Sparkles, Briefcase, Users } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface CoupleProps {
  lang: Language;
}

export default function CoupleSection({ lang }: CoupleProps) {
  const t = translations[lang].couple;

  return (
    <section id="couple" className="py-16 md:py-24 bg-wedding-cream text-wedding-maroon-dark relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center justify-center space-x-2 text-wedding-gold-dark mb-2">
            <Sparkles className="w-5 h-5 text-wedding-gold-dark" />
            <span className="font-telugu font-semibold uppercase tracking-widest text-sm">
              {t.sectionTitle}
            </span>
            <Sparkles className="w-5 h-5 text-wedding-gold-dark" />
          </div>
          <h2 className="text-3xl sm:text-5xl font-heading font-extrabold text-wedding-maroon drop-shadow-sm">
            {t.sectionTitle}
          </h2>
          <p className="mt-3 font-telugu text-base sm:text-lg text-gray-700 max-w-xl mx-auto">
            {t.subtitle}
          </p>
          <div className="w-24 h-1 bg-wedding-gold mx-auto mt-4 rounded-full" />
        </div>

        {/* Bride & Groom Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-8 items-stretch relative">
          
          {/* Bride Card */}
          <div className="bg-wedding-cream-card rounded-3xl p-6 sm:p-8 border-2 border-wedding-gold/40 shadow-xl flex flex-col items-center text-center relative overflow-hidden group hover:border-wedding-gold transition-all duration-300">
            {/* Corner Gold Accent */}
            <div className="absolute top-0 left-0 w-16 h-16 bg-wedding-gold/10 rounded-br-full pointer-events-none" />

            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 bg-gradient-to-tr from-wedding-gold via-amber-400 to-wedding-gold shadow-gold mb-6 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-wedding-cream">
                <Image
                  src="/images/bride.png"
                  alt={`Bride ${translations[lang].hero.brideFull}`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <span className="inline-block bg-wedding-maroon text-wedding-gold px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 font-telugu">
              {t.brideRole}
            </span>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-wedding-maroon-dark">
              {translations[lang].hero.brideFull}
            </h3>
            {lang === 'en' && (
              <p className="font-telugu text-lg text-amber-900 font-medium mt-1">
                {translations['te'].hero.brideFull}
              </p>
            )}

            <div className="mt-4 pt-4 border-t border-wedding-gold/30 w-full space-y-3 text-sm sm:text-base text-gray-700">
              <div className="flex items-center justify-center space-x-2 text-wedding-maroon font-medium font-telugu">
                <Users className="w-4 h-4 text-wedding-gold-dark flex-shrink-0" />
                <span>{t.brideParents}</span>
              </div>
              <div className="flex items-start justify-center space-x-2 font-sans text-gray-600 text-xs sm:text-sm">
                <Briefcase className="w-4 h-4 text-wedding-gold-dark flex-shrink-0 mt-0.5" />
                <span>{t.brideBio}</span>
              </div>
            </div>
          </div>

          {/* Groom Card */}
          <div className="bg-wedding-cream-card rounded-3xl p-6 sm:p-8 border-2 border-wedding-gold/40 shadow-xl flex flex-col items-center text-center relative overflow-hidden group hover:border-wedding-gold transition-all duration-300">
            {/* Corner Gold Accent */}
            <div className="absolute top-0 right-0 w-16 h-16 bg-wedding-gold/10 rounded-bl-full pointer-events-none" />

            <div className="relative w-44 h-44 sm:w-52 sm:h-52 rounded-full p-2 bg-gradient-to-tr from-wedding-gold via-amber-400 to-wedding-gold shadow-gold mb-6 group-hover:scale-105 transition-transform duration-300">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-wedding-cream">
                <Image
                  src="/images/groom.png"
                  alt={`Groom ${translations[lang].hero.groomFull}`}
                  width={300}
                  height={300}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <span className="inline-block bg-wedding-maroon text-wedding-gold px-4 py-1 rounded-full text-xs font-semibold uppercase tracking-wider mb-2 font-telugu">
              {t.groomRole}
            </span>

            <h3 className="text-2xl sm:text-3xl font-heading font-bold text-wedding-maroon-dark">
              {translations[lang].hero.groomFull}
            </h3>
            {lang === 'en' && (
              <p className="font-telugu text-lg text-amber-900 font-medium mt-1">
                {translations['te'].hero.groomFull}
              </p>
            )}

            <div className="mt-4 pt-4 border-t border-wedding-gold/30 w-full space-y-3 text-sm sm:text-base text-gray-700">
              <div className="flex items-center justify-center space-x-2 text-wedding-maroon font-medium font-telugu">
                <Users className="w-4 h-4 text-wedding-gold-dark flex-shrink-0" />
                <span>{t.groomParents}</span>
              </div>
              <div className="flex items-start justify-center space-x-2 font-sans text-gray-600 text-xs sm:text-sm">
                <Briefcase className="w-4 h-4 text-wedding-gold-dark flex-shrink-0 mt-0.5" />
                <span>{t.groomBio}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Center Sacred Mangalsutra Connection Divider */}
        <div className="mt-12 text-center bg-wedding-maroon-dark text-wedding-cream p-6 rounded-2xl border border-wedding-gold/40 shadow-maroon max-w-xl mx-auto flex flex-col items-center">
          <div className="w-12 h-12 rounded-full bg-wedding-gold/20 flex items-center justify-center border border-wedding-gold text-wedding-gold mb-2 animate-pulse">
            <Heart className="w-6 h-6 fill-current text-wedding-gold" />
          </div>
          <h4 className="font-telugu font-bold text-lg text-wedding-gold">
            {t.knotTitle}
          </h4>
          <p className="text-xs sm:text-sm text-wedding-cream/90 font-sans mt-1">
            {t.knotDesc}
          </p>
        </div>

      </div>
    </section>
  );
}
