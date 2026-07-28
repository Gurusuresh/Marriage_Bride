'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Globe, Menu, X, ShieldCheck, Sparkles, Crown } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface HeaderProps {
  lang: Language;
  setLang: (l: Language) => void;
}

export default function Header({ lang, setLang }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = translations[lang].nav;

  const toggleLanguage = () => {
    setLang(lang === 'en' ? 'te' : 'en');
  };

  const navLinks = [
    { name: t.home, href: "#hero" },
    { name: t.couple, href: "#couple" },
    { name: t.schedule, href: "#schedule" },
    { name: t.venue, href: "#venue" },
    { name: t.gallery, href: "#gallery" },
  ];

  return (
    <header className="sticky top-0 z-40 bg-gradient-to-r from-[#3B070C] via-[#4A0A10] to-[#3B070C] backdrop-blur-lg border-b-2 border-wedding-gold/60 text-wedding-cream shadow-[0_10px_35px_rgba(0,0,0,0.7)]">

      {/* Decorative Gold Filigree Top Pattern Line */}
      <div className="h-1.5 w-full bg-gradient-to-r from-wedding-gold via-amber-200 to-wedding-gold shadow-gold-sm" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">

        {/* Brand Logo & Royal Pelli Couple Photo Crest */}
        <a href="#hero" className="flex items-center space-x-3 group">
          <div className="relative">
            {/* Outer Rotating Glowing Ring */}
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-wedding-gold via-amber-300 to-wedding-gold opacity-80 group-hover:opacity-100 blur-[2px] transition duration-300" />

            {/* Photo Container */}
            <div className="relative w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-to-tr from-wedding-gold via-amber-200 to-wedding-gold p-0.5 shadow-2xl flex-shrink-0">
              <div className="w-full h-full rounded-full overflow-hidden border-2 border-wedding-gold relative bg-[#2A0508]">
                <Image
                  src="/images/hero_couple.png"
                  alt="Suneel Kumar & Guru Jyothi Pelli Photo"
                  fill
                  className="object-cover object-top group-hover:scale-110 transition-transform duration-500"
                />
              </div>
            </div>

            {/* Small Crown / Sri Crest Overlay Badge */}
            <div className="absolute -top-2 -right-1 bg-wedding-gold text-wedding-maroon-dark rounded-full p-0.5 shadow-md">
              <Crown className="w-3.5 h-3.5 fill-wedding-maroon-dark" />
            </div>
          </div>

          <div className="flex flex-col justify-center">
            <div className="flex items-center space-x-1.5">
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-wedding-gold flex-shrink-0" />
              <span className="font-telugu font-extrabold text-sm sm:text-lg md:text-xl text-transparent bg-clip-text bg-gradient-to-r from-amber-200 via-wedding-gold to-amber-100 tracking-wide drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)] leading-tight">
                {lang === 'te' ? 'గురు జ్యోతి & సునీల్ కుమార్' : 'Guru Jyothi & Suneel Kumar'}
              </span>
            </div>
            <span className="font-telugu font-bold text-[10px] sm:text-xs text-amber-200/90 pl-5 tracking-wider leading-none mt-0.5">
              {lang === 'te' ? 'గార్ల వివాహ ఆహ్వానం' : 'Wedding Invitation'}
            </span>
          </div>
        </a>

        {/* Desktop Navigation with Pill Hover Style */}
        <nav className="hidden lg:flex items-center space-x-1 font-bold text-xs uppercase tracking-widest">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-wedding-cream/90 hover:text-wedding-gold font-extrabold px-3.5 py-2 rounded-full hover:bg-wedding-gold/15 hover:border border-wedding-gold/40 transition-all duration-300 font-sans tracking-widest hover:shadow-gold-sm"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Language Switcher */}
          <button
            onClick={toggleLanguage}
            className="flex items-center space-x-2 bg-gradient-to-r from-wedding-gold via-amber-300 to-wedding-gold hover:brightness-110 text-wedding-maroon-dark px-4 py-2 rounded-full text-xs font-extrabold tracking-wider transition-all duration-300 active:scale-95 shadow-gold font-sans uppercase border border-amber-200"
          >
            <Globe className="w-4 h-4 text-wedding-maroon-dark" />
            <span>{lang === 'en' ? 'తెలుగు' : 'English'}</span>
          </button>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2.5 text-wedding-gold bg-wedding-maroon/80 hover:bg-wedding-maroon rounded-xl border border-wedding-gold/50 shadow-md"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#3B070C] border-b-2 border-wedding-gold/50 px-6 pt-4 pb-6 space-y-2.5 shadow-2xl animate-fade-in">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block py-3 px-4 text-base text-wedding-cream hover:text-wedding-gold font-extrabold uppercase tracking-widest rounded-xl hover:bg-wedding-gold/10 border-b border-wedding-gold/20 transition-all"
            >
              {link.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
