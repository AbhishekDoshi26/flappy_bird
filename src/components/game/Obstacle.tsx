"use client";

import React from 'react';
import { OBSTACLE_WIDTH } from '@/lib/game-constants';

interface ObstacleProps {
  x: number;
  gapTop: number;
  gapHeight: number;
  screenHeight: number;
}

export function Obstacle({ x, gapTop, gapHeight, screenHeight }: ObstacleProps) {
  return (
    <>
      {/* Top Pipe */}
      <div
        className="absolute bg-accent border-l-4 border-r-4 border-b-8 border-green-700 rounded-b-xl shadow-lg"
        style={{
          left: x,
          top: 0,
          width: OBSTACLE_WIDTH,
          height: gapTop,
          transition: 'none',
        }}
      />
      {/* Bottom Pipe */}
      <div
        className="absolute bg-accent border-l-4 border-r-4 border-t-8 border-green-700 rounded-t-xl shadow-lg"
        style={{
          left: x,
          top: gapTop + gapHeight,
          width: OBSTACLE_WIDTH,
          height: screenHeight - (gapTop + gapHeight),
          transition: 'none',
        }}
      />
    </>
  );
}