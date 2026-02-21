"use client";

import { SkyTapGame } from '@/components/game/SkyTapGame';

export default function Home() {
  return (
    <main className="fixed inset-0 w-screen h-svh bg-background flex flex-col items-center justify-center overflow-hidden">
      <div className="relative w-full h-full max-w-2xl bg-white shadow-2xl overflow-hidden md:border-x-8 md:border-blue-900/10">
        <SkyTapGame />
      </div>
      
      {/* Desktop Helper */}
      <div className="hidden lg:block absolute left-8 top-1/2 -translate-y-1/2 max-w-xs space-y-4 opacity-30 select-none">
        <h2 className="text-4xl font-headline font-black text-primary">SKY TAP</h2>
        <p className="text-sm">Control the bird. Avoid the pipes. Master the skies.</p>
        <div className="flex items-center gap-2 text-xs font-mono">
          <span className="bg-foreground text-background px-2 py-1 rounded">SPACE</span>
          <span>TO FLY</span>
        </div>
      </div>
    </main>
  );
}