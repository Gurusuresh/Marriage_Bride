'use client';

import React, { useState } from 'react';
import ToranHeader from '@/components/ToranHeader';
import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import CoupleSection from '@/components/CoupleSection';
import ScheduleSection from '@/components/ScheduleSection';
import VenueSection from '@/components/VenueSection';
import CountdownSection from '@/components/CountdownSection';
import GallerySection from '@/components/GallerySection';
import Footer from '@/components/Footer';
import FloatingPetals from '@/components/FloatingPetals';
import BackgroundMusic from '@/components/BackgroundMusic';
import KolamPattern from '@/components/KolamPattern';
import { Language } from '@/lib/translations';

export default function Home() {
  const [lang, setLang] = useState<Language>('te'); // Default to Telugu language for traditional aesthetic!

  return (
    <div className="relative min-h-screen bg-wedding-maroon-dark text-wedding-cream flex flex-col font-sans overflow-x-hidden">
      
      {/* Decorative Top Toran Garland (Mango Leaves & Marigolds) */}
      <ToranHeader />

      {/* Main Navigation Bar */}
      <Header
        lang={lang}
        setLang={setLang}
      />

      {/* Main Content Area */}
      <main className="flex-grow relative">
        {/* Subtle Background Kolam Pattern */}
        <KolamPattern className="opacity-10" />

        {/* Hero Section */}
        <HeroSection lang={lang} />

        {/* Bride & Groom Couple Details */}
        <CoupleSection lang={lang} />

        {/* Live Countdown Timer */}
        <CountdownSection lang={lang} />

        {/* Multi-event Schedule */}
        <ScheduleSection lang={lang} />

        {/* Kalyana Mandapam & Interactive Map */}
        <VenueSection lang={lang} />

        {/* Pre-wedding Photo Gallery */}
        <GallerySection lang={lang} />
      </main>

      {/* Footer */}
      <Footer lang={lang} />

      {/* Interactive Overlay Elements */}
      <FloatingPetals />
      <BackgroundMusic />

    </div>
  );
}
