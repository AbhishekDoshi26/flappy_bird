"use client";

import React, { useEffect, useState } from 'react';
import { Cloud } from 'lucide-react';

export function Clouds() {
  const [clouds, setClouds] = useState<{ id: number; top: number; duration: number; delay: number; size: number }[]>([]);

  useEffect(() => {
    const newClouds = Array.from({ length: 6 }).map((_, i) => ({
      id: i,
      top: Math.random() * 60,
      duration: 20 + Math.random() * 40,
      delay: Math.random() * -60,
      size: 40 + Math.random() * 60
    }));
    setClouds(newClouds);
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {clouds.map((c) => (
        <div
          key={c.id}
          className="cloud"
          style={{
            top: `${c.top}%`,
            animationDuration: `${c.duration}s`,
            animationDelay: `${c.delay}s`,
          }}
        >
          <Cloud size={c.size} fill="currentColor" />
        </div>
      ))}
    </div>
  );
}