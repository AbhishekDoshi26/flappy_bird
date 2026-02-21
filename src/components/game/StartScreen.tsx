"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { Play, MousePointer2, Trophy } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface StartScreenProps {
  onStart: () => void;
  highScore: number;
}

export function StartScreen({ onStart, highScore }: StartScreenProps) {
  return (
    <div className="absolute inset-0 flex items-center justify-center bg-background/40 backdrop-blur-sm z-50">
      <Card className="w-80 shadow-2xl border-4 border-primary">
        <CardHeader className="text-center">
          <CardTitle className="text-4xl font-headline tracking-tighter text-primary drop-shadow-md">
            SKY TAP
          </CardTitle>
          {highScore > 0 && (
            <div className="flex items-center justify-center gap-2 text-muted-foreground mt-2">
              <Trophy size={16} className="text-yellow-600" />
              <span className="text-sm font-semibold uppercase">High Score: {highScore}</span>
            </div>
          )}
        </CardHeader>
        <CardContent className="flex flex-col gap-6 items-center">
          <div className="flex flex-col items-center gap-2 text-center text-sm text-muted-foreground">
            <MousePointer2 className="animate-bounce" />
            <p>Tap or press Space to fly</p>
          </div>
          <Button 
            size="lg" 
            className="w-full font-bold text-lg h-14 bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg group"
            onClick={onStart}
          >
            <Play className="mr-2 fill-current group-hover:scale-110 transition-transform" /> START GAME
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}