import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Activity, RefreshCw, Zap } from 'lucide-react';
import { soundEffects } from '../utils/audio';
import bruceCutout from '../assets/images/bruce_cutout.png';
import hulkCutout from '../assets/images/hulk_cutout.png';

export const BruceToHulkTransformation: React.FC = () => {
  const [isHulk, setIsHulk] = useState<boolean>(false);
  const [isTouching, setIsTouching] = useState<boolean>(false);
  const [heartRate, setHeartRate] = useState<number>(72);
  const [isTransforming, setIsTransforming] = useState<boolean>(false);

  const hulkActive = isHulk || isTouching;

  const handleTransformToggle = () => {
    soundEffects.playArcPulse();
    setIsTransforming(true);

    if (!isHulk) {
      setHeartRate(210);
      setTimeout(() => {
        setIsHulk(true);
        setIsTransforming(false);
        soundEffects.playHudBeep();
      }, 280);
    } else {
      setHeartRate(72);
      setTimeout(() => {
        setIsHulk(false);
        setIsTransforming(false);
        soundEffects.playShieldClink();
      }, 280);
    }
  };

  return (
    <motion.div
      onMouseEnter={() => {
        setIsTouching(true);
        if (!isHulk) setHeartRate(198);
      }}
      onMouseLeave={() => {
        setIsTouching(false);
        if (!isHulk) setHeartRate(72);
      }}
      onTouchStart={() => {
        setIsTouching(true);
        if (!isHulk) setHeartRate(198);
      }}
      animate={
        hulkActive
          ? { x: [0, -3, 3, -2, 2, 0] }
          : { x: 0 }
      }
      transition={{ duration: 0.35 }}
      className={`relative w-full rounded-3xl backdrop-blur-2xl border p-5 sm:p-6 shadow-[0_16px_48px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-visible mb-10 group transition-colors duration-500 ${
        hulkActive
          ? 'bg-emerald-950/35 border-lime-400/60 shadow-[0_0_55px_-8px_rgba(132,204,22,0.45)]'
          : 'bg-white/[0.045] border-white/15'
      }`}
    >
      {/* Gamma Radiation Burst Background */}
      <div
        className={`absolute inset-0 rounded-3xl transition-opacity duration-500 pointer-events-none ${
          hulkActive
            ? 'bg-gradient-to-r from-lime-500/25 via-emerald-500/15 to-lime-400/20 opacity-100'
            : 'bg-gradient-to-r from-white/[0.02] via-transparent to-emerald-500/[0.05] opacity-70'
        }`}
      />
      <div className="absolute inset-0 rounded-3xl hud-grid opacity-20 pointer-events-none" />

      <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Left: Real Bruce Banner -> Pop-Out Hulk Cutout Stage */}
        <div className="flex flex-col sm:flex-row items-center gap-5 sm:gap-6">
          <div
            onClick={handleTransformToggle}
            className="relative w-32 h-36 sm:w-36 sm:h-40 flex items-end justify-center cursor-pointer select-none overflow-visible"
            title="Touch, hover, or click to make Hulk pop out!"
          >
            {/* Glowing Gamma Shockwave Ring bursting out on touch/Hulk */}
            <AnimatePresence>
              {hulkActive && (
                <>
                  <motion.div
                    initial={{ scale: 0.4, opacity: 0.9 }}
                    animate={{ scale: 1.55, opacity: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.75, repeat: Infinity, ease: 'easeOut' }}
                    className="absolute inset-2 rounded-full border-2 border-lime-400 pointer-events-none"
                  />
                  <motion.div
                    initial={{ scale: 0.5, opacity: 0.7 }}
                    animate={{ scale: 1.35, opacity: 0.15 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5 }}
                    className="absolute -inset-4 rounded-full bg-lime-400/25 blur-2xl pointer-events-none"
                  />
                </>
              )}
            </AnimatePresence>

            {/* Pedestal Glass Base */}
            <div
              className={`absolute inset-x-0 bottom-0 h-28 rounded-3xl border backdrop-blur-xl transition-all duration-300 ${
                hulkActive
                  ? 'bg-emerald-950/60 border-lime-400/70 shadow-[0_0_28px_rgba(132,204,22,0.55)]'
                  : 'bg-white/[0.06] border-white/15'
              }`}
            />

            {/* Bruce Banner PNG (7th attached image) */}
            <motion.img
              src={bruceCutout}
              alt="Bruce Banner"
              animate={{
                opacity: hulkActive ? 0 : 1,
                scale: hulkActive ? 0.85 : 1,
                y: hulkActive ? 8 : 0,
              }}
              transition={{ duration: 0.28 }}
              className="relative z-10 w-32 h-36 sm:w-36 sm:h-40 object-contain drop-shadow-[0_12px_20px_rgba(0,0,0,0.75)] pointer-events-none"
            />

            {/* Hulk PNG (1st attached image) — Pops OUT above frame on touch/transform! */}
            <motion.img
              src={hulkCutout}
              alt="The Incredible Hulk"
              animate={{
                opacity: hulkActive ? 1 : 0,
                scale: hulkActive ? 1.36 : 0.7,
                y: hulkActive ? -22 : 24,
                rotate: hulkActive ? [-2, 1, 0] : 0,
              }}
              transition={{
                type: 'spring',
                stiffness: 280,
                damping: 16,
                rotate: { type: 'tween', duration: 0.45, ease: 'easeOut' },
              }}
              className="absolute bottom-0 z-20 w-36 h-44 sm:w-40 sm:h-48 object-contain drop-shadow-[0_18px_36px_rgba(132,204,22,0.65)] pointer-events-none"
            />

            {/* Pop badge */}
            <span
              className={`absolute -bottom-2.5 z-30 px-2.5 py-0.5 rounded-full text-[9px] font-mono font-bold border whitespace-nowrap shadow ${
                hulkActive
                  ? 'bg-lime-400 text-zinc-950 border-lime-200'
                  : 'bg-zinc-950/90 text-emerald-300 border-emerald-500/50'
              }`}
            >
              {hulkActive ? 'HULK UNLEASHED!' : 'TOUCH TO TRANSFORM'}
            </span>
          </div>

          {/* Bio-telemetry stats */}
          <div className="text-center sm:text-left">
            <div className="flex items-center justify-center sm:justify-start gap-2 text-xs font-mono font-bold tracking-wider">
              <Activity className={`w-4 h-4 ${hulkActive ? 'text-lime-400 animate-ping' : 'text-emerald-400'}`} />
              <span className={hulkActive ? 'text-lime-300' : 'text-emerald-400'}>
                {hulkActive ? 'GAMMA PROTOCOL: UNCHAINED' : 'DR. BRUCE BANNER: CALM'}
              </span>
            </div>

            <div className="mt-1 flex items-baseline justify-center sm:justify-start gap-2">
              <span className="text-3xl font-black font-mono text-white tabular-nums">
                {heartRate}
              </span>
              <span className="text-xs font-mono text-zinc-400">BPM</span>
            </div>

            <p className="text-xs text-zinc-300 max-w-sm mt-1">
              {hulkActive
                ? 'Hulk Smash Compute — full power on code, AI workflows, and scaling.'
                : 'Touch or hover to switch Bruce Banner into Hulk mode.'}
            </p>
          </div>
        </div>

        {/* Right: Transform Toggle Button */}
        <button
          onClick={handleTransformToggle}
          className={`px-5 py-2.5 rounded-xl text-xs font-mono font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-lg select-none cursor-pointer ${
            hulkActive
              ? 'bg-lime-400 hover:bg-lime-300 text-zinc-950 shadow-lime-950/60'
              : 'bg-emerald-600 hover:bg-emerald-500 text-white shadow-emerald-950/60'
          }`}
        >
          {hulkActive ? <Zap className="w-3.5 h-3.5" /> : <RefreshCw className={`w-3.5 h-3.5 ${isTransforming ? 'animate-spin' : ''}`} />}
          <span>{isHulk ? 'Revert to Bruce Banner' : 'Pop Out Hulk'}</span>
        </button>
      </div>
    </motion.div>
  );
};
