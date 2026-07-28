'use client';

import React from 'react';
import { Phone, Heart, Sparkles } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface FooterProps {
  lang: Language;
}

export default function Footer({ lang }: FooterProps) {
  const t = translations[lang].footer;

  return (
    <footer className="bg-wedding-maroon-dark text-wedding-cream border-t-2 border-wedding-gold/40 py-12 relative overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 text-center space-y-8 relative z-10">

        {/* Sacred Quote */}
        <div className="max-w-xl mx-auto space-y-3">
          <div className="text-wedding-gold font-telugu text-2xl sm:text-3xl font-bold tracking-wide">
            {t.blessingQuote}
          </div>
          <p className="text-amber-200/80 text-xs sm:text-sm font-sans italic">
            {t.blessingTrans}
          </p>
          <div className="pt-2">
            <div className="inline-flex items-center space-x-2 bg-wedding-maroon/90 border border-wedding-gold/60 px-5 py-2 rounded-full shadow-gold">
              <Sparkles className="w-4 h-4 text-wedding-gold" />
              <span className="font-telugu text-sm sm:text-base font-bold text-wedding-gold">
                {t.personalInvite}
              </span>
              <Sparkles className="w-4 h-4 text-wedding-gold" />
            </div>
          </div>
        </div>

        <div className="w-24 h-0.5 bg-wedding-gold/40 mx-auto rounded-full" />

        {/* Families Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto text-center md:text-left">

          {/* Groom Family */}
          <div className="bg-wedding-maroon/60 p-6 rounded-2xl border border-wedding-gold/30 space-y-2">
            <h4 className="font-telugu text-wedding-gold font-bold text-base uppercase tracking-wider">
              {t.groomFamily}
            </h4>
            <p className="text-xs sm:text-sm text-wedding-cream/80 font-sans">
              {translations[lang].couple.groomParents}
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-amber-200 pt-2 font-sans">
              <Phone className="w-3.5 h-3.5 text-wedding-gold" />
              <span>{t.groomContact}</span>
            </div>
          </div>

          {/* Bride Family */}
          <div className="bg-wedding-maroon/60 p-6 rounded-2xl border border-wedding-gold/30 space-y-2">
            <h4 className="font-telugu text-wedding-gold font-bold text-base uppercase tracking-wider">
              {t.brideFamily}
            </h4>
            <p className="text-xs sm:text-sm text-wedding-cream/80 font-sans">
              {translations[lang].couple.brideParents}
            </p>
            <div className="flex items-center justify-center md:justify-start space-x-2 text-xs text-amber-200 pt-2 font-sans">
              <Phone className="w-3.5 h-3.5 text-wedding-gold" />
              <span>{t.brideContact}</span>
            </div>
          </div>

        </div>

        {/* Monogram Footer Badge */}
        <div className="pt-6 border-t border-wedding-gold/20 flex flex-col items-center justify-center space-y-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-wedding-gold" />
            <span className="font-heading text-lg font-bold text-wedding-gold">
              {translations[lang].hero.groomName} & {translations[lang].hero.brideName}
            </span>
            <Sparkles className="w-4 h-4 text-wedding-gold" />
          </div>
          <p className="text-xs sm:text-sm font-bold text-wedding-gold font-sans tracking-wide">
            {t.copyright}
          </p>
        </div>

      </div>
    </footer>
  );
}
