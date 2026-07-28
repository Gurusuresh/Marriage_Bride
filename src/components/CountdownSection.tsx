'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Clock } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface CountdownProps {
  lang: Language;
}

export default function CountdownSection({ lang }: CountdownProps) {
  const t = translations[lang].countdown;
  // Target wedding date: August 26, 2026, 09:15 AM IST
  const targetDate = new Date('2026-08-26T09:15:00+05:30').getTime();

  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isPassed: false,
  });

  useEffect(() => {
    const calculateTime = () => {
      const now = new Date().getTime();
      const difference = targetDate - now;

      if (difference <= 0) {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true });
        return;
      }

      const days = Math.floor(difference / (1000 * 60 * 60 * 24));
      const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((difference % (1000 * 60)) / 1000);

      setTimeLeft({ days, hours, minutes, seconds, isPassed: false });
    };

    calculateTime();
    const interval = setInterval(calculateTime, 1000);
    return () => clearInterval(interval);
  }, [targetDate]);

  return (
    <section className="py-14 bg-gradient-to-r from-wedding-maroon-dark via-wedding-maroon-deep to-wedding-maroon-dark text-wedding-cream border-y border-wedding-gold/40 shadow-inner relative z-10">
      <div className="max-w-5xl mx-auto px-4 text-center">
        
        <div className="inline-flex items-center space-x-2 text-wedding-gold mb-3">
          <Clock className="w-5 h-5 text-wedding-gold animate-spin-slow" />
          <h3 className="font-telugu font-bold text-xl sm:text-2xl text-wedding-gold tracking-wide">
            {t.title}
          </h3>
          <Sparkles className="w-5 h-5 text-wedding-gold" />
        </div>

        <p className="text-xs sm:text-sm font-sans text-amber-200/80 mb-8 max-w-md mx-auto">
          {t.subtitle}
        </p>

        {timeLeft.isPassed ? (
          <div className="bg-wedding-maroon/90 border border-wedding-gold p-6 rounded-2xl max-w-lg mx-auto text-wedding-gold font-telugu text-xl font-bold">
            🎉 {t.passed} 🎉
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 max-w-3xl mx-auto">
            
            {/* Days */}
            <div className="bg-wedding-maroon-dark/90 border-2 border-wedding-gold/60 p-4 sm:p-6 rounded-2xl shadow-gold-lg flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <span className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient">
                {String(timeLeft.days).padStart(2, '0')}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-telugu font-semibold text-wedding-gold uppercase tracking-wider">
                {t.days}
              </span>
            </div>

            {/* Hours */}
            <div className="bg-wedding-maroon-dark/90 border-2 border-wedding-gold/60 p-4 sm:p-6 rounded-2xl shadow-gold-lg flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <span className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient">
                {String(timeLeft.hours).padStart(2, '0')}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-telugu font-semibold text-wedding-gold uppercase tracking-wider">
                {t.hours}
              </span>
            </div>

            {/* Minutes */}
            <div className="bg-wedding-maroon-dark/90 border-2 border-wedding-gold/60 p-4 sm:p-6 rounded-2xl shadow-gold-lg flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <span className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient">
                {String(timeLeft.minutes).padStart(2, '0')}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-telugu font-semibold text-wedding-gold uppercase tracking-wider">
                {t.minutes}
              </span>
            </div>

            {/* Seconds */}
            <div className="bg-wedding-maroon-dark/90 border-2 border-wedding-gold/60 p-4 sm:p-6 rounded-2xl shadow-gold-lg flex flex-col items-center justify-center transform hover:scale-105 transition-transform duration-300">
              <span className="text-3xl sm:text-5xl font-heading font-extrabold text-transparent bg-clip-text bg-gold-gradient">
                {String(timeLeft.seconds).padStart(2, '0')}
              </span>
              <span className="mt-2 text-xs sm:text-sm font-telugu font-semibold text-wedding-gold uppercase tracking-wider">
                {t.seconds}
              </span>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
