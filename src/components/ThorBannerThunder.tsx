import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ThorBannerThunderProps {
  variant: 'header' | 'footer';
  strikeSeed?: number;
}

export const ThorBannerThunder: React.FC<ThorBannerThunderProps> = ({ variant, strikeSeed = 0 }) => {
  const [burstKey, setBurstKey] = useState<number>(0);

  // Automatic cinematic fly-by loop like a live movie effect
  useEffect(() => {
    const delay = variant === 'header' ? 1600 : 3800;
    const intervalMs = variant === 'header' ? 8500 : 9500;

    const initial = window.setTimeout(() => setBurstKey((k) => k + 1), delay);
    const loop = window.setInterval(() => setBurstKey((k) => k + 1), intervalMs);

    return () => {
      window.clearTimeout(initial);
      window.clearInterval(loop);
    };
  }, [variant]);

  // Manual trigger from clicking the hammer badge
  useEffect(() => {
    if (strikeSeed > 0) setBurstKey((k) => k + 1);
  }, [strikeSeed]);

  const isHeader = variant === 'header';

  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 overflow-hidden pointer-events-none select-none z-0"
    >
      {/* Subtle constant electric rim line along edge */}
      <div
        className={`absolute inset-x-0 h-[1.5px] bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent ${
          isHeader ? 'bottom-0' : 'top-0'
        }`}
      />

      <AnimatePresence>
        {burstKey > 0 && (
          <motion.div
            key={burstKey}
            className="absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: [0, 1, 1, 0] }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.9, times: [0, 0.08, 0.85, 1] }}
          >
            {/* Electric Storm Sky Flash */}
            <motion.div
              className="absolute inset-0 bg-gradient-to-r from-cyan-500/0 via-cyan-400/20 to-blue-500/0"
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 0.9, 0.15, 0.75, 0.1, 0] }}
              transition={{ duration: 1.4, times: [0, 0.15, 0.3, 0.55, 0.75, 1] }}
            />

            {/* Crackling SVG Lightning Bolts across the bar */}
            <svg
              viewBox="0 0 1200 100"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full"
            >
              <defs>
                <filter id={`thorBoltGlow-${variant}`} x="-10%" y="-40%" width="120%" height="180%">
                  <feGaussianBlur stdDeviation="3.5" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Main high-voltage bolt path */}
              <motion.path
                d={
                  isHeader
                    ? 'M 0 68 L 120 42 L 195 72 L 320 26 L 445 64 L 580 18 L 710 66 L 860 28 L 990 70 L 1110 36 L 1200 58'
                    : 'M 1200 32 L 1060 66 L 940 24 L 790 72 L 660 20 L 520 68 L 370 28 L 235 64 L 100 30 L 0 54'
                }
                fill="none"
                stroke="#38BDF8"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                filter={`url(#thorBoltGlow-${variant})`}
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{
                  pathLength: [0, 1, 1],
                  opacity: [0, 1, 0.25, 0.95, 0],
                }}
                transition={{ duration: 1.55, times: [0, 0.45, 0.62, 0.78, 1], ease: 'easeOut' }}
              />

              {/* Crisp white inner core bolt */}
              <motion.path
                d={
                  isHeader
                    ? 'M 0 68 L 120 42 L 195 72 L 320 26 L 445 64 L 580 18 L 710 66 L 860 28 L 990 70 L 1110 36 L 1200 58'
                    : 'M 1200 32 L 1060 66 L 940 24 L 790 72 L 660 20 L 520 68 L 370 28 L 235 64 L 100 30 L 0 54'
                }
                fill="none"
                stroke="#FFFFFF"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.45, times: [0, 0.5, 1] }}
              />

              {/* Secondary fork bolt */}
              <motion.path
                d={
                  isHeader
                    ? 'M 320 26 L 375 8 L 430 34 M 710 66 L 765 92 L 820 74'
                    : 'M 790 72 L 735 94 L 680 78 M 370 28 L 315 8 L 265 24'
                }
                fill="none"
                stroke="#7DD3FC"
                strokeWidth="1.8"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.2, delay: 0.25 }}
              />
            </svg>

            {/* Flying Mjolnir Hammer + Electric Plasma Comet Trail */}
            <motion.div
              className="absolute top-1/2 -translate-y-1/2 flex items-center"
              initial={{
                left: isHeader ? '-14%' : '112%',
                rotate: isHeader ? 82 : -82,
              }}
              animate={{
                left: isHeader ? '112%' : '-14%',
                rotate: isHeader ? [82, 92, 85, 88] : [-82, -92, -85, -88],
              }}
              transition={{ duration: 1.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {/* Luminous Electric Plasma Trail behind the hammer */}
              <div
                className={`absolute top-1/2 -translate-y-1/2 w-36 sm:w-56 h-2.5 rounded-full blur-[3px] ${
                  isHeader
                    ? 'right-6 bg-gradient-to-l from-white via-cyan-300 to-transparent'
                    : 'left-6 bg-gradient-to-r from-white via-cyan-300 to-transparent'
                }`}
              />

              {/* Crisp Mjolnir Hammer Vector */}
              <div className="relative flex flex-col items-center drop-shadow-[0_0_16px_rgba(56,189,248,0.95)]">
                {/* Hammer Head */}
                <div className="w-11 h-7 rounded-[3px] bg-gradient-to-b from-slate-100 via-zinc-300 to-slate-500 border border-cyan-200 flex items-center justify-center relative shadow-[0_0_18px_#38bdf8]">
                  <span className="text-[9px] font-mono font-black text-cyan-900">ᚦ</span>
                  <div className="absolute left-0 inset-y-0 w-1 bg-zinc-600/80" />
                  <div className="absolute right-0 inset-y-0 w-1 bg-zinc-600/80" />
                  {/* Live electric spark corona */}
                  <div className="absolute -inset-1 rounded bg-cyan-300/30 animate-pulse" />
                </div>
                {/* Leather Wrapped Handle */}
                <div className="w-2 h-6 bg-gradient-to-b from-amber-700 to-amber-950 rounded-b-sm border-x border-amber-900 relative">
                  <div className="w-full h-0.5 bg-amber-300/80 my-1" />
                  <div className="w-full h-0.5 bg-amber-300/80 my-1" />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
