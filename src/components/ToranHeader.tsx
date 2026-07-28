'use client';

import React from 'react';

export default function ToranHeader() {
  return (
    <div className="w-full overflow-hidden bg-wedding-maroon-dark py-1 relative z-30 shadow-md">
      <div className="flex justify-between items-center max-w-7xl mx-auto px-2">
        {/* Repeating Mango Leaf & Marigold Toran Garland */}
        <div className="w-full flex justify-around items-center opacity-90 select-none">
          {[...Array(12)].map((_, i) => (
            <div key={i} className="flex items-center space-x-1 sm:space-x-3">
              {/* Marigold flower */}
              <div className="w-3 h-3 sm:w-4 sm:h-4 rounded-full bg-gradient-to-r from-amber-400 to-orange-500 shadow-sm border border-yellow-200 animate-pulse" />
              {/* Mango leaf */}
              <svg className="w-5 h-8 sm:w-8 sm:h-12 text-emerald-700 fill-current drop-shadow" viewBox="0 0 24 36">
                <path d="M12 0 C6 12 2 24 12 36 C22 24 18 12 12 0 Z" />
                <path d="M12 0 L12 36" stroke="#047857" strokeWidth="0.8" />
              </svg>
              {/* Sacred Gold Bead */}
              <div className="w-2 h-2 rounded-full bg-wedding-gold border border-amber-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
