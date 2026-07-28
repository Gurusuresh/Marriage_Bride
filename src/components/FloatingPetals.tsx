'use client';

import React, { useEffect, useState } from 'react';

interface Petal {
  id: number;
  left: number;
  size: number;
  duration: number;
  delay: number;
  color: string;
}

export default function FloatingPetals() {
  const [petals, setPetals] = useState<Petal[]>([]);
  const [enabled, setEnabled] = useState(true);

  useEffect(() => {
    const generatedPetals: Petal[] = Array.from({ length: 22 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      size: Math.random() * 14 + 10,
      duration: Math.random() * 8 + 8,
      delay: Math.random() * 5,
      color: i % 2 === 0 ? '#E63946' : '#FFB703', // Rose Red & Marigold Gold
    }));
    setPetals(generatedPetals);
  }, []);

  if (!enabled) return null;

  return (
    <div className="fixed inset-0 pointer-events-none z-20 overflow-hidden">
      {petals.map((petal) => (
        <div
          key={petal.id}
          className="absolute top-[-20px] rounded-full opacity-70 animate-petal-fall"
          style={{
            left: `${petal.left}%`,
            width: `${petal.size}px`,
            height: `${petal.size * 1.4}px`,
            backgroundColor: petal.color,
            borderRadius: '50% 0% 50% 50%',
            transform: `rotate(${Math.random() * 360}deg)`,
            animation: `petalFall ${petal.duration}s linear ${petal.delay}s infinite`,
            boxShadow: `0 2px 5px ${petal.color}55`,
          }}
        />
      ))}
      <style jsx global>{`
        @keyframes petalFall {
          0% {
            transform: translateY(-20px) rotate(0deg) translateX(0);
            opacity: 0.8;
          }
          50% {
            transform: translateY(50vh) rotate(180deg) translateX(30px);
          }
          100% {
            transform: translateY(105vh) rotate(360deg) translateX(-20px);
            opacity: 0;
          }
        }
      `}</style>
    </div>
  );
}
