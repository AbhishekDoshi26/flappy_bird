"use client";

import React from 'react';
import { Button } from '@/components/ui/button';
import { RotateCcw, Award } from 'lucide-react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

interface GameOverOverlayProps {
  score: number;
  highScore: number;
  onRestart: () => void;
}

export function GameOverOverlay({ score, highScore, onRestart }: GameOverOverlayProps) {
  const isNewHighScore = score >= highScore && score > 0;

  return (
    <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-md z-50">
      <Card className="w-80 border-4 border-destructive shadow-2xl overflow-hidden animate-in zoom-in duration-300">
        <CardHeader className="bg-destructive text-destructive-foreground text-center py-6">
          <CardTitle className="text-3xl font-headline italic tracking-widest">GAME OVER</CardTitle>
        </CardHeader>
        <CardContent className="p-8 text-center space-y-6">
          <div className="space-y-1">
            <p className="text-muted-foreground text-xs uppercase font-bold tracking-widest">Current Score</p>
            <p className="text-5xl font-black text-secondary drop-shadow-md">{score}</p>
          </div>
          
          <div className="pt-4 border-t">
             <div className="flex items-center justify-center gap-2">
                <Award className={isNewHighScore ? "text-primary animate-pulse" : "text-muted-foreground"} />
                <div>
                   <p className="text-muted-foreground text-xs uppercase font-bold">Best Attempt</p>
                   <p className="text-xl font-bold">{highScore}</p>
                </div>
             </div>
             {isNewHighScore && (
               <p className="text-primary font-bold text-xs mt-2 uppercase animate-bounce">New Record!</p>
             )}
          </div>
        </CardContent>
        <CardFooter className="bg-muted p-4">
          <Button 
            variant="default" 
            size="lg" 
            className="w-full h-12 text-md font-bold bg-primary hover:bg-primary/90 text-primary-foreground"
            onClick={onRestart}
          >
            <RotateCcw className="mr-2" /> RESTART
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}
