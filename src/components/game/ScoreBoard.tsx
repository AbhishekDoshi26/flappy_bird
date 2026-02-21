"use client";

import React from 'react';

interface ScoreBoardProps {
  score: number;
}

export function ScoreBoard({ score }: ScoreBoardProps) {
  return (
    <div className="absolute top-12 left-0 right-0 flex justify-center pointer-events-none z-10">
      <div className="bg-white/30 backdrop-blur-md px-8 py-2 rounded-full border-2 border-white/50 shadow-xl">
        <span className="text-5xl font-black text-white drop-shadow-[0_2px_2px_rgba(0,0,0,0.5)]">
          {score}
        </span>
      </div>
    </div>
  );
}