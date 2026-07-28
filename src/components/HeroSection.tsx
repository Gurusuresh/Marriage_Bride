'use client';

import React from 'react';
import Image from 'next/image';
import { Calendar, MapPin, Sparkles, Heart } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface HeroProps {
  lang: Language;
}

export default function HeroSection({ lang }: HeroProps) {
  const t = translations[lang].hero;

  return (
    <section id="hero" className="relative pt-8 pb-16 md:py-20 bg-gradient-to-b from-wedding-maroon-dark via-wedding-maroon to-wedding-maroon-deep text-wedding-cream overflow-hidden">
      
      {/* Background Ornate Frame Accents */}
      <div className="max-w-6xl mx-auto px-4 relative z-10 text-center">
        
        {/* Sacred Subhamastu Header Badge */}
        <div className="inline-flex items-center space-x-2 bg-wedding-maroon-dark/80 border border-wedding-gold/60 px-6 py-2 rounded-full shadow-gold mb-6 animate-pulse-glow">
          <Sparkles className="w-4 h-4 text-wedding-gold" />
          <span className="font-telugu text-sm sm:text-base font-semibold text-wedding-gold tracking-wide">
            {t.subhamastu}
          </span>
          <Sparkles className="w-4 h-4 text-wedding-gold" />
        </div>

        {/* Header Title */}
        <div className="mb-6 space-y-2">
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient tracking-tight py-2 drop-shadow-md leading-tight font-telugu">
            {t.manaPelli}
          </h1>
          <div className="font-telugu text-amber-200 text-sm sm:text-lg md:text-xl font-medium flex flex-col sm:flex-row items-center justify-center gap-1 sm:gap-2 leading-relaxed px-2">
            <span>{t.brideFull}</span>
            <span className="hidden sm:inline text-wedding-gold font-bold">•</span>
            <span>{t.groomFull}</span>
          </div>
        </div>

        {/* Hero Artwork Image Frame */}
        <div className="relative my-8 max-w-2xl mx-auto">
          {/* Gold Decorative Arch Outer Ring */}
          <div className="p-3 sm:p-4 rounded-3xl bg-gradient-to-b from-wedding-gold via-amber-600 to-wedding-gold shadow-maroon">
            <div className="relative rounded-2xl overflow-hidden border-2 border-wedding-gold/80 shadow-2xl group">
              <Image
                src="/images/hero_couple.png"
                alt={`${t.brideName} & ${t.groomName} Wedding Illustration`}
                width={800}
                height={500}
                priority
                className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
              {/* Inner Gradient Vignette Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-wedding-maroon-dark/80 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Kalash & Flower Badges */}
          <div className="absolute -bottom-5 left-1/2 transform -translate-x-1/2 bg-wedding-maroon-dark border-2 border-wedding-gold px-4 sm:px-6 py-2 rounded-full shadow-gold-lg flex items-center space-x-2 max-w-[92%]">
            <Heart className="w-4 h-4 sm:w-5 sm:h-5 text-red-500 fill-current animate-bounce flex-shrink-0" />
            <span className="font-telugu font-semibold text-wedding-gold text-xs sm:text-base truncate">
              {t.muhurtham}
            </span>
          </div>
        </div>

        {/* Date & Venue Bar */}
        <div className="max-w-xl mx-auto mt-8 flex flex-col sm:flex-row items-center justify-center gap-4 bg-wedding-maroon-dark/60 border border-wedding-gold/40 p-4 rounded-2xl shadow-inner backdrop-blur-sm">
          <div className="flex items-center space-x-2 text-wedding-gold font-sans font-medium">
            <Calendar className="w-5 h-5 text-wedding-gold flex-shrink-0" />
            <span className="text-sm sm:text-base text-wedding-cream">{t.date}</span>
          </div>
          <div className="hidden sm:block w-px h-6 bg-wedding-gold/40" />
          <div className="flex items-center space-x-2 text-wedding-gold font-sans font-medium">
            <MapPin className="w-5 h-5 text-wedding-gold flex-shrink-0" />
            <span className="text-sm sm:text-base text-wedding-cream">{t.venueSummary}</span>
          </div>
        </div>

        {/* Call to Action Buttons */}
        <div className="mt-8 flex justify-center">
          <a
            href="#venue"
            className="w-full sm:w-auto bg-gold-gradient hover:opacity-95 text-wedding-maroon-dark font-bold font-sans text-base px-10 py-3.5 rounded-full shadow-gold-lg transform hover:-translate-y-0.5 transition-all duration-200 flex items-center justify-center space-x-2"
          >
            <MapPin className="w-5 h-5 text-wedding-maroon-dark" />
            <span>{t.viewVenueBtn}</span>
          </a>
        </div>

        <p className="mt-6 text-xs sm:text-sm italic font-telugu text-amber-200/90 max-w-lg mx-auto">
          "{t.blessing}"
        </p>

      </div>
    </section>
  );
}
