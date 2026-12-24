import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Target, Check, MessageSquare, ArrowRight, Sparkles, RotateCcw, Crosshair } from 'lucide-react';
import { PORTFOLIO_DATA, ServicePackage } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import { HawkeyeArcheryReticle } from './AvengerCharacterEffects';
import hawkeyeCutout from '../assets/images/hawkeye_cutout.png';

export const HawkeyeServicesSection: React.FC = () => {
  const heroData = PORTFOLIO_DATA.avengers.find((h) => h.id === 'hawkeye') || PORTFOLIO_DATA.avengers[5]; // Hawkeye
  const sectionRef = useRef<HTMLElement | null>(null);
  const hasPlayedRef = useRef<boolean>(false);

  // 3D Hawkeye Aim & Shot intro clip state: 'aiming' -> 'firing' -> 'done'
  const [introPhase, setIntroPhase] = useState<'idle' | 'aiming' | 'firing' | 'done'>('done');
  const [replaySeed, setReplaySeed] = useState<number>(0);

  const runHawkeyeIntroClip = () => {
    setIntroPhase('aiming');
    soundEffects.playArrowLock();

    const fireTimer = window.setTimeout(() => {
      setIntroPhase('firing');
      soundEffects.playWebThwip();
    }, 1050);

    const revealTimer = window.setTimeout(() => {
      setIntroPhase('done');
      soundEffects.playHudBeep();
    }, 2250);

    return () => {
      window.clearTimeout(fireTimer);
      window.clearTimeout(revealTimer);
    };
  };

  // Trigger the 3D aim & shot clip automatically the first time user scrolls into #services
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    let cleanupTimers: (() => void) | undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !hasPlayedRef.current) {
          hasPlayedRef.current = true;
          cleanupTimers = runHawkeyeIntroClip();
        }
      },
      { threshold: 0.22 }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (cleanupTimers) cleanupTimers();
    };
  }, []);

  const handleReplay = () => {
    setReplaySeed((s) => s + 1);
    runHawkeyeIntroClip();
  };

  const handleWhatsAppInquiry = (pkg: ServicePackage) => {
    soundEffects.playArrowLock();
    const encodedMsg = encodeURIComponent(pkg.whatsappMessage);
    window.open(`https://wa.me/917397732494?text=${encodedMsg}`, '_blank', 'noopener,noreferrer');
  };

  const showPackages = introPhase === 'done';

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-purple-950/25 to-[#090b10] border-t border-zinc-900 overflow-hidden"
    >
      {/* Subtle Hawkeye PNG Cutout Background */}
      <img
        src={hawkeyeCutout}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute -right-10 sm:right-0 top-12 w-[240px] sm:w-[420px] opacity-[0.16] mix-blend-screen object-contain"
      />

      {/* Static lightweight glow */}
      <div className="absolute top-1/2 right-10 w-[300px] sm:w-[480px] h-[300px] sm:h-[480px] bg-radial from-purple-600/14 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 gap-2 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-purple-950/50 border border-purple-600/40 text-[10px] sm:text-xs font-mono text-purple-300 mb-2 sm:mb-3">
              <Target className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-purple-400" />
              <span className="font-bold tracking-wider uppercase">06 // {heroData.name} Protocol</span>
              <span className="text-zinc-500 hidden sm:inline">·</span>
              <span className="text-purple-200 font-semibold hidden sm:inline">Packages &amp; Business Solutions</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Bullseye Business Service Packages
            </h2>
          </div>

          <div className="flex flex-col sm:items-end gap-2">
            <p className="text-sm sm:text-base text-zinc-400 max-w-sm">
              Clear packages built for visibility and direct WhatsApp leads.
            </p>
            <button
              type="button"
              onClick={handleReplay}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-950/70 hover:bg-purple-900/70 border border-purple-500/40 text-[11px] font-mono text-purple-200 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5 text-purple-300" />
              <span>Replay 3D Shot Intro</span>
            </button>
          </div>
        </div>

        {/* Famous Hawkeye Dialogue Popping Bubble */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <ComicDialogueBubble
            character="Clint Barton · Hawkeye"
            heroEmoji="🎯"
            primaryQuote="I PLAYED 18, SHOT 18. I NEVER MISS."
            subQuote="One shot, one target, zero wasted motion. Transparent packages with direct WhatsApp lead funnels."
            accentColor="#A855F7"
            bgGradient="from-purple-950/90 via-zinc-950 to-indigo-950"
            onAudioPlay={() => soundEffects.playArrowLock()}
          />
          <HawkeyeArcheryReticle />
        </div>

        {/* 3D HAWKEYE AIM & ARROW SHOT INTRO CLIP STAGE */}
        <AnimatePresence mode="wait">
          {!showPackages ? (
            <motion.div
              key={`hawkeye-3d-clip-${replaySeed}`}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.08, filter: 'blur(8px)' }}
              transition={{ duration: 0.4 }}
              style={{ perspective: '1200px' }}
              className="relative min-h-[260px] sm:min-h-[440px] rounded-2xl sm:rounded-3xl bg-zinc-950/90 border-2 border-purple-500/50 shadow-[0_0_60px_-15px_rgba(168,85,247,0.5)] overflow-hidden flex items-center justify-center"
            >
              {/* Atmospheric purple storm */}
              <div className="absolute inset-0 bg-gradient-to-r from-purple-950/90 via-zinc-950/60 to-fuchsia-950/80 pointer-events-none" />

              {/* 3D Perspective Hawkeye Aiming Cutout */}
              <motion.div
                className="relative z-10 flex items-center justify-between w-full px-4 sm:px-14"
                animate={{
                  rotateY: introPhase === 'aiming' ? [18, 4] : [-2, -12],
                  scale: introPhase === 'aiming' ? [0.95, 1.06] : [1.06, 1.15],
                }}
                transition={{ duration: 1.0, ease: [0.16, 1, 0.3, 1] }}
                style={{ transformStyle: 'preserve-3d' }}
              >
                <div className="relative w-32 sm:w-64 lg:w-72 h-[210px] sm:h-[360px] lg:h-[400px] shrink-0">
                  <img
                    src={hawkeyeCutout}
                    alt="Hawkeye aiming glowing purple arrow"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-contain"
                  />
                  {/* Charging bowstring energy node */}
                  <motion.div
                    className="absolute top-[42%] right-[12%] w-8 h-8 sm:w-10 sm:h-10 rounded-full bg-fuchsia-400/80 blur-md"
                    animate={{
                      scale: introPhase === 'aiming' ? [0.4, 2.0] : [2.2, 0.2],
                      opacity: introPhase === 'aiming' ? [0.3, 1] : [1, 0],
                    }}
                    transition={{ duration: 0.9 }}
                  />
                </div>

                {/* Right Bullseye Target locked in 3D depth */}
                <div className="relative flex flex-col items-center justify-center mr-2 sm:mr-10">
                  <motion.div
                    animate={
                      introPhase === 'firing'
                        ? { scale: [1, 1.28, 0.9, 1.15], rotate: [0, 8, -4, 0] }
                        : { scale: [1, 1.06, 1] }
                    }
                    transition={{ duration: 0.55 }}
                    className="relative w-32 h-32 sm:w-44 sm:h-44 rounded-full border-4 border-purple-400/80 flex items-center justify-center shadow-[0_0_45px_rgba(192,132,252,0.75)]"
                  >
                    <div className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-fuchsia-400/80 flex items-center justify-center">
                      <div className="w-12 h-12 sm:w-16 sm:h-16 rounded-full bg-purple-500/40 border-2 border-white flex items-center justify-center">
                        <Crosshair className="w-6 h-6 text-white animate-spin" />
                      </div>
                    </div>

                    {/* Shatter flash on arrow impact */}
                    {introPhase === 'firing' && (
                      <motion.div
                        initial={{ scale: 0.2, opacity: 1 }}
                        animate={{ scale: 2.5, opacity: 0 }}
                        transition={{ duration: 0.7, delay: 0.32 }}
                        className="absolute inset-0 rounded-full bg-fuchsia-400/60 blur-xl"
                      />
                    )}
                  </motion.div>

                  <span className="mt-4 text-xs sm:text-sm font-mono font-bold text-purple-200 tracking-widest uppercase">
                    {introPhase === 'aiming' ? 'LOCKING TARGET...' : 'BULLSEYE IMPACT! ⚡'}
                  </span>
                </div>
              </motion.div>

              {/* High-Speed Neon Arrow Streak flying from Bow to Bullseye! */}
              {introPhase === 'firing' && (
                <motion.div
                  initial={{ left: '22%', width: '40px', opacity: 1 }}
                  animate={{ left: '78%', width: '280px', opacity: [1, 1, 0] }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute top-[46%] -translate-y-1/2 z-30 h-1.5 rounded-full bg-gradient-to-r from-transparent via-fuchsia-400 to-white shadow-[0_0_24px_#e879f9]"
                >
                  <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rotate-45 bg-white shadow-[0_0_12px_#ffffff]" />
                </motion.div>
              )}

              {/* Bottom caption + instant skip */}
              <div className="absolute bottom-4 inset-x-6 flex items-center justify-between text-[11px] font-mono text-purple-200/90 z-30">
                <span>HAWKEYE 3D AIM &amp; SHOT INTRO</span>
                <button
                  type="button"
                  onClick={() => setIntroPhase('done')}
                  className="underline hover:text-white cursor-pointer"
                >
                  Skip to Packages →
                </button>
              </div>
            </motion.div>
          ) : (
            /* 3 Package Cards — 2 Columns Side-by-Side on Mobile, 3 Columns on Desktop! */
            <motion.div
              key="hawkeye-packages-grid"
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-8 items-stretch"
            >
              {PORTFOLIO_DATA.packages.map((pkg, idx) => {
                const isPopular = pkg.popular;
                const isThird = idx === 2;
                return (
                  <div
                    key={idx}
                    className={`rounded-xl sm:rounded-2xl p-3 sm:p-6 lg:p-8 flex flex-col justify-between transition-colors relative border backdrop-blur-md min-w-0 ${
                      isThird ? 'col-span-2 lg:col-span-1' : ''
                    } ${
                      isPopular
                        ? 'bg-zinc-950/92 border-purple-500 shadow-2xl shadow-purple-950/50 lg:-translate-y-2'
                        : 'bg-zinc-950/80 border-zinc-800 hover:border-purple-500/50'
                    }`}
                  >
                    {isPopular && (
                      <div className="absolute -top-2.5 sm:-top-3.5 left-1/2 -translate-x-1/2 px-2 sm:px-3.5 py-0.5 sm:py-1 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[8px] sm:text-[11px] font-mono font-bold tracking-wider uppercase shadow-md flex items-center gap-1 whitespace-nowrap">
                        <Sparkles className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-amber-300" />
                        <span className="sm:hidden">POPULAR</span>
                        <span className="hidden sm:inline">MOST POPULAR // HIGH IMPACT</span>
                      </div>
                    )}

                    <div>
                      <div className="text-[8px] sm:text-xs font-mono text-purple-400 font-bold tracking-wider uppercase mb-0.5 sm:mb-1 truncate">
                        {pkg.level}
                      </div>
                      <h3 className="text-sm sm:text-xl lg:text-2xl font-black text-white mb-1 sm:mb-2 leading-tight">
                        {pkg.title}
                      </h3>
                      <p className="text-[10px] sm:text-xs text-zinc-400 mb-2.5 sm:mb-4 font-medium leading-snug sm:leading-relaxed">
                        {pkg.tagline}
                      </p>

                      <div className="hidden sm:block p-3 rounded-xl bg-zinc-900/60 border border-zinc-800 mb-5">
                        <span className="text-[10px] font-mono text-zinc-400 block uppercase">
                          Target Audience:
                        </span>
                        <span className="text-xs text-zinc-200 font-semibold">
                          {pkg.targetAudience}
                        </span>
                      </div>

                      <div className={`space-y-1.5 sm:space-y-2.5 mb-4 sm:mb-8 ${isThird ? 'grid grid-cols-2 lg:grid-cols-1 gap-x-3 gap-y-1.5 space-y-0 lg:space-y-2.5' : ''}`}>
                        <div className={`text-[8px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-wider mb-1 ${isThird ? 'col-span-2 lg:col-span-1' : ''}`}>
                          Deliverables:
                        </div>
                        {pkg.deliverables.map((item, dIdx) => (
                          <div key={dIdx} className="flex items-start gap-1.5 sm:gap-2.5 text-[9px] sm:text-xs text-zinc-300 leading-tight sm:leading-normal">
                            <Check className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400 shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="pt-2.5 sm:pt-4 border-t border-zinc-800/80">
                      <div className="hidden sm:block mb-4">
                        <span className="text-xs font-mono text-zinc-400 block">
                          Custom Pricing:
                        </span>
                        <span className="text-sm font-bold text-white">
                          Transparent Milestone Quotes
                        </span>
                      </div>

                      <div className="flex flex-col gap-1.5 sm:gap-2">
                        <button
                          onClick={() => handleWhatsAppInquiry(pkg)}
                          className={`w-full py-2 sm:py-3 px-2 sm:px-4 rounded-lg sm:rounded-xl font-bold text-[10px] sm:text-xs flex items-center justify-center gap-1 sm:gap-2 transition-colors cursor-pointer ${
                            isPopular
                              ? 'bg-purple-600 hover:bg-purple-500 text-white shadow-lg shadow-purple-950/60'
                              : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700'
                          }`}
                        >
                          <MessageSquare className="w-3 h-3 sm:w-4 sm:h-4 text-emerald-400 shrink-0" />
                          <span className="sm:hidden">WhatsApp</span>
                          <span className="hidden sm:inline">Start on WhatsApp</span>
                        </button>

                        <a
                          href="#contact"
                          onClick={() => soundEffects.playHudBeep()}
                          className="text-center text-[9px] sm:text-xs text-zinc-400 hover:text-white py-0.5 font-medium transition-colors"
                        >
                          <span className="sm:hidden">Send Brief ↓</span>
                          <span className="hidden sm:inline">Or submit formal project brief ↓</span>
                        </a>
                      </div>
                    </div>
                  </div>
                );
              })}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Hawkeye Direct Consultation Callout */}
        <div className="mt-12 p-6 rounded-2xl bg-zinc-950/90 border border-purple-900/40 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-purple-900/40 border border-purple-700/50 flex items-center justify-center text-purple-400">
              <Target className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-sm font-bold text-white">
                Need a Bespoke Architecture?
              </h4>
              <p className="text-xs text-zinc-400">
                Need something custom? Let&apos;s plan a package around your goals.
              </p>
            </div>
          </div>

          <a
            href="https://wa.me/917397732494?text=Hi%20Cillian%20Murply!%20I%20have%20a%20custom%20business%20inquiry%20and%20would%20like%20to%20discuss%20a%20tailored%20solution."
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => soundEffects.playArrowLock()}
            className="px-5 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs transition-colors flex items-center gap-2 shrink-0 shadow-md shadow-purple-950"
          >
            <span>Direct WhatsApp Inquiry (+91 73977 32494)</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>
      </div>
    </section>
  );
};
