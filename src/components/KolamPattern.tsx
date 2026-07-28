'use client';

import React from 'react';

export default function KolamPattern({ className = "opacity-5" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 pointer-events-none z-0 ${className}`}>
      <svg className="w-full h-full" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="kolam-grid" width="80" height="80" patternUnits="userSpaceOnUse">
            {/* Traditional Lotus & Geometric Kolam Dot Grid */}
            <circle cx="40" cy="40" r="3" fill="#D4AF37" />
            <circle cx="0" cy="0" r="2" fill="#D4AF37" />
            <circle cx="80" cy="0" r="2" fill="#D4AF37" />
            <circle cx="0" cy="80" r="2" fill="#D4AF37" />
            <circle cx="80" cy="80" r="2" fill="#D4AF37" />
            {/* Lotus Petal Curve Lines */}
            <path d="M 40 10 Q 55 25 40 40 Q 25 25 40 10 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
            <path d="M 40 70 Q 55 55 40 40 Q 25 55 40 70 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
            <path d="M 10 40 Q 25 55 40 40 Q 25 25 10 40 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
            <path d="M 70 40 Q 55 55 40 40 Q 55 25 70 40 Z" fill="none" stroke="#D4AF37" strokeWidth="1" />
            {/* Corner Decorative Curves */}
            <path d="M 0 40 Q 15 15 40 0" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
            <path d="M 80 40 Q 65 15 40 0" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
            <path d="M 0 40 Q 15 65 40 80" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
            <path d="M 80 40 Q 65 65 40 80" fill="none" stroke="#D4AF37" strokeWidth="0.8" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#kolam-grid)" />
      </svg>
    </div>
  );
}
