import React, { useState } from 'react';
import { Shield, Zap, Target, Sliders, Crosshair, ArrowRight, Sparkles } from 'lucide-react';
import { soundEffects } from '../utils/audio';

export const IronManHelmetHudSide: React.FC = () => {
  const [isFiring, setIsFiring] = useState<boolean>(false);

  const handleRepulsorBlast = () => {
    soundEffects.playArcPulse();
    setIsFiring(true);
    setTimeout(() => setIsFiring(false), 900);
  };

  return (
    <div
      onClick={handleRepulsorBlast}
      className="relative cursor-pointer group flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/80 border border-amber-500/40 hover:border-amber-400 transition-all shadow-xl"
      title="Click to fire Iron Man Repulsor Beam!"
    >
      {/* Repulsor Glow Aura */}
      <div
        className={`absolute -inset-1 rounded-2xl bg-gradient-to-r from-red-600 via-amber-500 to-cyan-400 blur-md transition-opacity ${
          isFiring ? 'opacity-90' : 'opacity-20 group-hover:opacity-50'
        }`}
      />

      {/* Stylized Iron Man Helmet Vector */}
      <div className="relative z-10 w-12 h-14 bg-gradient-to-b from-red-600 via-amber-500 to-red-800 rounded-t-2xl rounded-b-lg border-2 border-amber-400 shadow-md flex flex-col items-center justify-between p-1">
        <div className="w-8 h-2 bg-amber-400 rounded-sm mt-1" />
        {/* Slanted Eyes */}
        <div className="flex gap-2 my-1">
          <div className={`w-3 h-1 bg-cyan-200 shadow-[0_0_6px_#38bdf8] transform -rotate-12 ${isFiring ? 'animate-ping' : ''}`} />
          <div className={`w-3 h-1 bg-cyan-200 shadow-[0_0_6px_#38bdf8] transform rotate-12 ${isFiring ? 'animate-ping' : ''}`} />
        </div>
        <div className="w-6 h-1 bg-zinc-900 rounded-full mb-1" />
      </div>

      <div className="relative z-10 flex flex-col">
        <span className="text-[10px] font-mono text-amber-400 font-bold uppercase tracking-wider">
          JARVIS HUD // REPULSOR READY
        </span>
        <span className="text-xs font-black text-white">
          "I am Iron Man."
        </span>
        <span className="text-[10px] text-zinc-400">
          Tap for Repulsor Discharge ⚡
        </span>
      </div>
    </div>
  );
};

export const CaptainAmericaShieldRicochet: React.FC = () => {
  const [isSpinning, setIsSpinning] = useState<boolean>(false);

  const handleShieldSpin = () => {
    soundEffects.playShieldClink();
    setIsSpinning(true);
    setTimeout(() => setIsSpinning(false), 1200);
  };

  return (
    <div
      onClick={handleShieldSpin}
      className="relative cursor-pointer group flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/80 border border-blue-500/40 hover:border-blue-400 transition-all shadow-xl"
      title="Click to spin Steve Rogers' Vibranium Shield!"
    >
      {/* Shield Glow */}
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-blue-600 via-zinc-400 to-red-600 blur-md opacity-25 group-hover:opacity-60 transition-opacity" />

      {/* Circular Vibranium Shield Vector */}
      <div
        className={`relative z-10 w-12 h-12 rounded-full border-2 border-red-600 bg-red-600 shadow-lg flex items-center justify-center transition-transform duration-700 ${
          isSpinning ? 'rotate-[720deg] scale-110' : 'group-hover:rotate-45'
        }`}
      >
        {/* Outer Silver Ring */}
        <div className="w-10 h-10 rounded-full border-2 border-slate-200 bg-slate-200 flex items-center justify-center">
          {/* Inner Red Ring */}
          <div className="w-8 h-8 rounded-full border-2 border-red-600 bg-red-600 flex items-center justify-center">
            {/* Blue Center with Star */}
            <div className="w-5 h-5 rounded-full bg-blue-700 flex items-center justify-center text-white text-[9px] font-bold">
              ★
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col">
        <span className="text-[10px] font-mono text-blue-400 font-bold uppercase tracking-wider">
          VIBRANIUM ALLOY // 100% RESILIENCE
        </span>
        <span className="text-xs font-black text-white">
          "I can do this all day."
        </span>
        <span className="text-[10px] text-zinc-400">
          Tap for Shield Ricochet 🛡️
        </span>
      </div>
    </div>
  );
};

export const HulkGammaFissure: React.FC = () => {
  const [isSmashed, setIsSmashed] = useState<boolean>(false);

  const handleSmash = () => {
    soundEffects.playHudBeep();
    setIsSmashed(true);
    setTimeout(() => setIsSmashed(false), 1000);
  };

  return (
    <div
      onClick={handleSmash}
      className="relative cursor-pointer group flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/80 border border-emerald-500/40 hover:border-emerald-400 transition-all shadow-xl"
      title="Click for Hulk Gamma Smash!"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-emerald-600 via-lime-400 to-emerald-800 blur-md opacity-25 group-hover:opacity-60 transition-opacity" />

      {/* Hulk Gamma Core Fist Graphic */}
      <div className={`relative z-10 w-12 h-12 rounded-xl bg-emerald-950 border-2 border-emerald-400 flex items-center justify-center text-emerald-400 shadow-[0_0_12px_#10b981] ${
        isSmashed ? 'animate-ping' : ''
      }`}>
        <span className="text-xl">💥</span>
      </div>

      <div className="relative z-10 flex flex-col">
        <span className="text-[10px] font-mono text-emerald-400 font-bold uppercase tracking-wider">
          GAMMA OUTPUT // COMPUTE UNCHAINED
        </span>
        <span className="text-xs font-black text-white">
          "That's my secret: I'm always building."
        </span>
        <span className="text-[10px] text-zinc-400">
          Tap for Gamma Shockwave 🧪
        </span>
      </div>
    </div>
  );
};

export const HawkeyeArcheryReticle: React.FC = () => {
  const [isLocked, setIsLocked] = useState<boolean>(false);

  const handleLock = () => {
    soundEffects.playArrowLock();
    setIsLocked(true);
    setTimeout(() => setIsLocked(false), 900);
  };

  return (
    <div
      onClick={handleLock}
      className="relative cursor-pointer group flex items-center gap-3 p-3 rounded-2xl bg-zinc-950/80 border border-purple-500/40 hover:border-purple-400 transition-all shadow-xl"
      title="Click for Hawkeye Bullseye Arrow Lock!"
    >
      <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-purple-600 via-indigo-500 to-amber-400 blur-md opacity-25 group-hover:opacity-60 transition-opacity" />

      {/* Target Reticle */}
      <div className={`relative z-10 w-12 h-12 rounded-full border-2 border-dashed border-purple-400 bg-purple-950/80 flex items-center justify-center text-purple-300 shadow-[0_0_12px_#7c3aed] ${
        isLocked ? 'scale-125 border-solid' : 'group-hover:rotate-90 transition-transform'
      }`}>
        <Target className="w-6 h-6 text-amber-300" />
      </div>

      <div className="relative z-10 flex flex-col">
        <span className="text-[10px] font-mono text-purple-400 font-bold uppercase tracking-wider">
          HAWKEYE RETICLE // BULLSEYE ROI
        </span>
        <span className="text-xs font-black text-white">
          "I played 18, shot 18. I never miss."
        </span>
        <span className="text-[10px] text-zinc-400">
          Tap for Arrow Flight 🎯
        </span>
      </div>
    </div>
  );
};
