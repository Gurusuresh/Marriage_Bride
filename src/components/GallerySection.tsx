'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, X, ZoomIn, Heart } from 'lucide-react';
import { Language, translations } from '@/lib/translations';

interface GalleryProps {
  lang: Language;
}

export default function GallerySection({ lang }: GalleryProps) {
  const t = translations[lang].gallery;
  const [activeImage, setActiveImage] = useState<string | null>(null);

  const galleryItems = [
    { 
      src: '/images/hero_couple.png', 
      caption: lang === 'te' ? 'సునీల్ కుమార్ & గురు జ్యోతి గార్ల కల్యాణ జంట' : 'Suneel Kumar & Guru Jyothi',
      subtitle: lang === 'te' ? 'పెద్దల ఆశీస్సులతో ఒకటవుతున్న పవిత్ర బంధం' : 'A Blessed Union of Two Souls',
      badge: lang === 'te' ? 'వధూవరులు' : 'The Couple',
      aspectRatio: 'aspect-[3/4]',
      colSpan: 'md:col-span-2 lg:col-span-2',
      featured: true
    },
    { 
      src: '/images/groom.png', 
      caption: lang === 'te' ? 'వరుడు — డా. సునీల్ కుమార్' : 'Groom — Dr. Suneel Kumar',
      subtitle: lang === 'te' ? 'D. Pharmacy Doctor at Santhiram' : 'D. Pharmacy Doctor at Santhiram',
      badge: lang === 'te' ? 'వరుడు' : 'Groom',
      fitClass: 'object-cover object-top'
    },
    { 
      src: '/images/bride.png', 
      caption: lang === 'te' ? 'వధువు — గురు జ్యోతి' : 'Bride — Guru Jyothi',
      subtitle: lang === 'te' ? 'B.Sc (Computer Science)' : 'B.Sc (Computer Science)',
      badge: lang === 'te' ? 'వధువు' : 'Bride',
      fitClass: 'object-cover object-top'
    },
    { 
      src: '/images/gallery_rings.png', 
      caption: lang === 'te' ? 'నిశ్చితార్థం & ఉంగరాల మార్పిడి' : 'Rings Exchange Ceremony',
      subtitle: lang === 'te' ? 'మంగళకరమైన నిశ్చితార్థ వేడుక' : 'Auspicious Ring Ceremony',
      badge: lang === 'te' ? 'ఉంగరాల మార్పిడి' : 'Rings Exchange',
      fitClass: 'object-cover object-center'
    },
    { 
      src: '/images/gallery_family.png', 
      caption: lang === 'te' ? 'కుటుంబ ఛాయాచిత్రం' : 'Family Photo',
      subtitle: lang === 'te' ? 'జింకల & అంబటి కుటుంబాల సంబరం' : 'Jinkala & Ambati Families',
      badge: lang === 'te' ? 'కుటుంబం' : 'Family Photo',
      fitClass: 'object-contain object-center bg-black/40 p-1'
    },
  ];

  return (
    <section id="gallery" className="py-16 md:py-24 bg-gradient-to-b from-wedding-cream via-amber-50/50 to-wedding-cream text-wedding-maroon-dark relative">
      <div className="max-w-6xl mx-auto px-4">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 sm:mb-16">
          <div className="inline-flex items-center space-x-2 text-wedding-gold-dark mb-2">
            <Sparkles className="w-5 h-5" />
            <span className="font-telugu font-semibold uppercase tracking-widest text-sm text-wedding-gold-dark">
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
          <div className="w-24 h-1 bg-gradient-to-r from-amber-300 via-wedding-gold to-amber-300 mx-auto mt-4 rounded-full" />
        </div>

        {/* Natural Aspect Ratio Masonry Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto items-stretch">
          
          {/* Main Couple Card - Natural 3:4 Portrait Ratio */}
          <div
            onClick={() => setActiveImage(galleryItems[0].src)}
            className="lg:col-span-2 lg:row-span-2 group relative rounded-3xl overflow-hidden border-2 border-wedding-gold shadow-gold-lg cursor-pointer transform hover:-translate-y-1 transition-all duration-500 bg-wedding-maroon-dark flex flex-col justify-end min-h-[340px] sm:min-h-[480px]"
          >
            {/* Natural image rendering using img tag with object-cover object-center */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={galleryItems[0].src}
              alt={galleryItems[0].caption}
              className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 absolute inset-0"
            />
            
            {/* Badge Top Left */}
            <div className="absolute top-4 left-4 z-20">
              <span className="bg-wedding-maroon/90 text-wedding-gold border border-wedding-gold/60 font-telugu font-bold text-xs sm:text-sm px-4 py-2 rounded-full shadow-lg backdrop-blur-md flex items-center space-x-2">
                <Heart className="w-4 h-4 text-wedding-gold fill-wedding-gold animate-pulse" />
                <span>{galleryItems[0].badge}</span>
              </span>
            </div>

            {/* Zoom Icon Top Right */}
            <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <span className="bg-black/60 text-wedding-gold p-2.5 rounded-full border border-wedding-gold/40 flex items-center justify-center">
                <ZoomIn className="w-5 h-5" />
              </span>
            </div>

            {/* Bottom Gradient Label */}
            <div className="relative z-10 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-6 pt-16 text-left text-wedding-gold space-y-1">
              <h3 className="font-telugu font-extrabold text-xl sm:text-2xl text-wedding-cream group-hover:text-wedding-gold transition-colors">
                {galleryItems[0].caption}
              </h3>
              <p className="font-telugu text-sm text-amber-200/90 font-medium">
                {galleryItems[0].subtitle}
              </p>
            </div>
          </div>

          {/* 4 Surrounding Cards */}
          {galleryItems.slice(1).map((item, idx) => (
            <div
              key={idx}
              onClick={() => setActiveImage(item.src)}
              className="group relative rounded-2xl overflow-hidden border-2 border-wedding-gold/50 shadow-xl cursor-pointer transform hover:-translate-y-1.5 transition-all duration-400 bg-wedding-maroon-dark flex flex-col justify-end min-h-[260px] sm:min-h-[280px]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={item.src}
                alt={item.caption}
                className={`w-full h-full ${item.fitClass} group-hover:scale-105 transition-transform duration-700 absolute inset-0`}
              />

              {/* Badge */}
              <div className="absolute top-3 left-3 z-20">
                <span className="bg-wedding-maroon/90 text-wedding-gold border border-wedding-gold/40 font-telugu font-bold text-xs px-2.5 py-1 rounded-full shadow-md backdrop-blur-md">
                  {item.badge}
                </span>
              </div>

              {/* Zoom Icon */}
              <div className="absolute top-3 right-3 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <span className="bg-black/60 text-wedding-gold p-1.5 rounded-full border border-wedding-gold/40 flex items-center justify-center">
                  <ZoomIn className="w-4 h-4" />
                </span>
              </div>

              {/* Permanent Bottom Overlay */}
              <div className="relative z-10 bg-gradient-to-t from-black/95 via-black/75 to-transparent p-4 pt-10 text-left text-wedding-gold space-y-0.5">
                <h4 className="font-telugu font-bold text-sm text-wedding-cream group-hover:text-wedding-gold transition-colors">
                  {item.caption}
                </h4>
                <p className="font-telugu text-xs text-amber-200/80 font-medium">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}

        </div>

        {/* Lightbox Modal */}
        {activeImage && (
          <div 
            onClick={() => setActiveImage(null)}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
          >
            <button
              onClick={() => setActiveImage(null)}
              className="absolute top-6 right-6 p-3.5 rounded-full bg-wedding-maroon text-wedding-gold border border-wedding-gold hover:bg-wedding-gold hover:text-wedding-maroon transition-all shadow-xl z-50"
            >
              <X className="w-6 h-6" />
            </button>
            <div 
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full max-h-[85vh] h-[550px] sm:h-[650px] rounded-3xl overflow-hidden border-2 border-wedding-gold shadow-gold-lg flex items-center justify-center bg-black"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={activeImage}
                alt="Enlarged view"
                className="max-w-full max-h-full object-contain"
              />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
