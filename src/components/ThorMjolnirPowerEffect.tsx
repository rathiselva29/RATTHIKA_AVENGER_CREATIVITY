import React, { useState } from 'react';
import { Zap, Sparkles } from 'lucide-react';
import { soundEffects } from '../utils/audio';

export const ThorMjolnirPowerEffect: React.FC = () => {
  const [isStriking, setIsStriking] = useState<boolean>(false);

  const handleMjolnirStrike = () => {
    soundEffects.playShieldClink();
    soundEffects.playArcPulse();
    setIsStriking(true);
    setTimeout(() => setIsStriking(false), 1400);
  };

  return (
    <div
      onClick={handleMjolnirStrike}
      className="relative cursor-pointer group p-3.5 sm:p-4 rounded-2xl bg-zinc-950/90 border border-cyan-500/40 hover:border-cyan-400 transition-all shadow-xl flex items-center gap-3.5 select-none"
      title="Click to summon Thor's Mjolnir Thunder Strike!"
    >
      {/* Lightning Plasma Energy Aura */}
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-cyan-400 via-blue-500 to-amber-300 blur-md transition-opacity duration-300 ${
          isStriking ? 'opacity-90 scale-105' : 'opacity-25 group-hover:opacity-60'
        }`}
      />

      {/* Stylized Mjolnir Hammer Vector Artwork */}
      <div className="relative z-10 w-12 h-14 flex items-center justify-center">
        {/* Electric Sparks */}
        <div
          className={`absolute -inset-2 pointer-events-none transition-opacity ${
            isStriking ? 'opacity-100 animate-pulse' : 'opacity-0 group-hover:opacity-80'
          }`}
        >
          <Zap className="w-4 h-4 text-cyan-300 absolute -top-1 -right-1" />
          <Zap className="w-3.5 h-3.5 text-amber-300 absolute -bottom-1 -left-1" />
        </div>

        {/* Mjolnir Graphic */}
        <div
          className={`relative transition-transform duration-500 ${
            isStriking ? 'rotate-[-25deg] scale-125' : 'group-hover:rotate-[-8deg]'
          }`}
        >
          {/* Hammer Head with Norse Runes */}
          <div className="w-10 h-7 bg-gradient-to-r from-zinc-400 via-slate-300 to-zinc-500 rounded-sm border border-cyan-200 shadow-[0_0_12px_#38bdf8] flex items-center justify-center relative overflow-hidden">
            {/* Center Rune Circle */}
            <div className="w-4 h-4 rounded-full border border-cyan-700/80 flex items-center justify-center text-[7px] font-mono text-cyan-900 font-bold">
              ᚦ
            </div>
            {/* Side Bevels */}
            <div className="absolute left-0 top-0 bottom-0 w-1 bg-zinc-600" />
            <div className="absolute right-0 top-0 bottom-0 w-1 bg-zinc-600" />
          </div>

          {/* Hammer Handle */}
          <div className="w-1.5 h-6 bg-gradient-to-b from-amber-800 to-amber-950 mx-auto rounded-b border-x border-amber-900 relative">
            {/* Handle Straps */}
            <div className="w-full h-0.5 bg-amber-400/80 my-1" />
            <div className="w-full h-0.5 bg-amber-400/80 my-1" />
            {/* Wrist Strap Loop */}
            <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full border border-amber-800" />
          </div>
        </div>
      </div>

      {/* Status & Quote */}
      <div className="relative z-10 flex flex-col">
        <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 font-bold uppercase tracking-wider">
          <Zap className="w-3 h-3 text-cyan-300 animate-bounce" />
          <span>MJOLNIR // GOD OF THUNDER</span>
        </div>
        <span className="text-xs font-black text-white">
          "Whosoever holds this hammer..."
        </span>
        <span className="text-[10px] text-zinc-400">
          Tap for Cosmic Lightning Strike ⚡
        </span>
      </div>
    </div>
  );
};
