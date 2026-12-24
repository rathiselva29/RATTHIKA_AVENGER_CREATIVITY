import React, { useState, useRef } from 'react';
import { ArrowRight, Play, Eye, Layers } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import { IronManHelmetHudSide } from './AvengerCharacterEffects';
import { ThorMjolnirPowerEffect } from './ThorMjolnirPowerEffect';
import ironmanCutout from '../assets/images/ironman_cutout.png';
import cillianPortrait from '../assets/images/cillian_profile_portrait_1798011154401.jpg';

const NATASHA_PORTRAIT_PRIMARY = '/assets/aistudio/1106548570982711812_9da37aa2.jpeg';
const NATASHA_PORTRAIT_FALLBACK = '/public/assets/aistudio/1106548570982711812_9da37aa2.jpeg';

interface IronManHeroSectionProps {
  onOpenIntroVideo: () => void;
  onExploreProjects: () => void;
}

export const IronManHeroSection: React.FC<IronManHeroSectionProps> = ({
  onOpenIntroVideo,
  onExploreProjects
}) => {
  const [isHoveringPortrait, setIsHoveringPortrait] = useState<boolean>(false);
  const [fullRevealMode, setFullRevealMode] = useState<boolean>(false);
  const [natashaImgSrc, setNatashaImgSrc] = useState<string>(NATASHA_PORTRAIT_PRIMARY);

  const portraitCardRef = useRef<HTMLDivElement | null>(null);
  const maskLayerRef = useRef<HTMLImageElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);

  const heroData = PORTFOLIO_DATA.avengers[0]; // Iron Man

  const applyRevealCoordinates = (xPercent: number, yPercent: number, radiusPx: number) => {
    const maskVal = `radial-gradient(circle ${radiusPx}px at ${xPercent}% ${yPercent}%, transparent 0%, transparent 62%, rgba(0,0,0,0.45) 84%, black 100%)`;
    if (maskLayerRef.current) {
      maskLayerRef.current.style.maskImage = maskVal;
      maskLayerRef.current.style.webkitMaskImage = maskVal;
    }
    if (reticleRef.current) {
      reticleRef.current.style.left = `${xPercent}%`;
      reticleRef.current.style.top = `${yPercent}%`;
      reticleRef.current.style.width = `${radiusPx * 1.85}px`;
      reticleRef.current.style.height = `${radiusPx * 1.85}px`;
    }
  };

  const handlePointerMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (fullRevealMode || !portraitCardRef.current) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setIsHoveringPortrait(true);
    applyRevealCoordinates(x, y, 175);
  };

  const handlePointerLeave = () => {
    setIsHoveringPortrait(false);
    if (!fullRevealMode) {
      applyRevealCoordinates(50, 42, 0);
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (fullRevealMode || !portraitCardRef.current || e.touches.length === 0) return;
    const rect = portraitCardRef.current.getBoundingClientRect();
    const touch = e.touches[0];
    const x = Math.max(0, Math.min(100, ((touch.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((touch.clientY - rect.top) / rect.height) * 100));
    setIsHoveringPortrait(true);
    applyRevealCoordinates(x, y, 175);
  };

  const handleToggleFullIdentity = () => {
    soundEffects.playHudBeep();
    const next = !fullRevealMode;
    setFullRevealMode(next);
    if (next) {
      applyRevealCoordinates(50, 42, 950);
    } else {
      applyRevealCoordinates(50, 42, 0);
    }
  };

  return (
    <section id="hero" className="relative pt-20 pb-10 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20 overflow-hidden">
      {/* Subtle Iron Man PNG Cutout Backdrop */}
      <img
        src={ironmanCutout}
        alt=""
        aria-hidden="true"
        decoding="async"
        className="pointer-events-none select-none hidden md:block absolute -left-16 lg:-left-6 top-16 w-[300px] lg:w-[370px] opacity-[0.18] object-contain"
      />
      {/* Static soft ambient gradient glows (no heavy blur-3xl animation repaint cost) */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] sm:w-[700px] h-[360px] sm:h-[500px] bg-radial from-red-600/15 to-transparent rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[260px] sm:w-[350px] h-[260px] sm:h-[350px] bg-radial from-amber-500/12 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Avenger Persona Kicker */}
        <div className="flex items-center gap-2 mb-3 sm:mb-6">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-red-950/45 border border-red-700/50 text-[9px] sm:text-xs font-mono text-red-300 max-w-full">
            <span className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-red-500 animate-pulse shrink-0" />
            <span className="font-bold tracking-wider uppercase whitespace-nowrap">01 // {heroData.name}</span>
            <span className="text-zinc-500 hidden sm:inline">·</span>
            <span className="text-amber-400 font-semibold truncate">{heroData.roleMapping}</span>
          </div>
        </div>

        {/* Side-by-side 2-Column Split on BOTH Mobile and Desktop */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-6 lg:gap-10 items-start">
          {/* Left Column: Hero Typography & CTAs */}
          <div className="col-span-7 flex flex-col justify-start min-w-0">
            <div className="text-[9px] sm:text-xs font-mono font-bold tracking-wider sm:tracking-widest text-amber-400 uppercase mb-1 sm:mb-2 truncate">
              Co-Founder · SoRa Innovative
            </div>

            <h1 className="text-lg sm:text-4xl lg:text-6xl font-black tracking-tight text-white leading-[1.08] text-balance">
              Building Web Systems with{' '}
              <span className="bg-gradient-to-r from-red-500 via-amber-400 to-red-400 bg-clip-text text-transparent">
                Superhero Precision
              </span>{' '}
              &amp; Growth Logic.
            </h1>

            <p className="mt-2 sm:mt-4 text-[11px] sm:text-base lg:text-lg text-zinc-300 leading-snug sm:leading-relaxed max-w-lg">
              I&apos;m <strong className="text-white font-semibold">{PORTFOLIO_DATA.profile.name}</strong> — digital marketer &amp; web developer building fast sites and high-ROI ad funnels. <span className="text-emerald-400 font-semibold">Open to roles.</span>
            </p>

            {/* Tony Stark Iconic Famous Popping Dialogue */}
            <div className="hidden sm:block">
              <ComicDialogueBubble
                character="Tony Stark · Iron Man"
                heroEmoji="⚡"
                primaryQuote="I AM IRON MAN."
                subQuote="Sometimes you gotta run before you can walk. I don't follow trends; I engineer the future."
                accentColor="#F59E0B"
                bgGradient="from-red-950 via-zinc-950 to-amber-950/60"
                onAudioPlay={() => soundEffects.playArcPulse()}
              />
            </div>

            {/* Superhero Tactical Gadgets (desktop/tablet) */}
            <div className="hidden md:flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 mb-4">
              <IronManHelmetHudSide />
              <ThorMjolnirPowerEffect />
            </div>

            {/* Primary Action Buttons */}
            <div className="mt-3 sm:mt-6 lg:mt-8 flex flex-wrap items-center gap-1.5 sm:gap-3 lg:gap-4">
              <button
                onClick={() => {
                  soundEffects.playWebThwip();
                  onExploreProjects();
                }}
                className="flex items-center gap-1 sm:gap-2 px-2.5 sm:px-6 py-1.5 sm:py-3 rounded-lg sm:rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-[10px] sm:text-sm transition-colors shadow-lg shadow-red-950/60 cursor-pointer"
              >
                <span>Projects</span>
                <ArrowRight className="w-3 h-3 sm:w-4 sm:h-4" />
              </button>

              <button
                onClick={() => {
                  soundEffects.playAssembleFanfare();
                  onOpenIntroVideo();
                }}
                className="flex items-center gap-1 sm:gap-2 px-2 sm:px-5 py-1.5 sm:py-3 rounded-lg sm:rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/80 font-semibold text-[10px] sm:text-sm transition-colors cursor-pointer"
              >
                <Play className="w-3 h-3 sm:w-4 sm:h-4 text-red-500 fill-red-500" />
                <span className="sm:hidden">Reel</span>
                <span className="hidden sm:inline">Play Intro Reel</span>
              </button>

              <a
                href="#about"
                onClick={() => soundEffects.playShieldClink()}
                className="hidden sm:flex items-center gap-1.5 px-3 py-2 rounded-xl text-zinc-400 hover:text-white font-medium text-xs transition-colors"
              >
                <span>About</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Compact Natasha/Cillian Portrait Side-by-Side even on Mobile */}
          <div className="col-span-5 flex items-start justify-center">
            <div
              ref={portraitCardRef}
              onPointerMove={handlePointerMove}
              onPointerLeave={handlePointerLeave}
              onTouchMove={handleTouchMove}
              onTouchEnd={handlePointerLeave}
              className="w-full max-w-[160px] sm:max-w-[280px] lg:max-w-[330px] h-[205px] sm:h-[340px] lg:h-[400px] rounded-xl sm:rounded-2xl bg-zinc-950 border border-rose-500/35 shadow-2xl shadow-rose-950/30 relative overflow-hidden group cursor-crosshair select-none"
            >
              {/* Layer 2 (Behind): Cillian Profile Portrait */}
              <img
                src={cillianPortrait}
                alt="Cillian Murply - Profile Portrait"
                decoding="async"
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-top select-none"
              />

              {/* Layer 1 (Top Cover): Natasha Romanoff Portrait with Cursor Spotlight Mask */}
              <img
                ref={maskLayerRef}
                src={natashaImgSrc}
                alt="Natasha Romanoff - Black Widow"
                decoding="async"
                referrerPolicy="no-referrer"
                onError={() => {
                  if (natashaImgSrc !== NATASHA_PORTRAIT_FALLBACK) {
                    setNatashaImgSrc(NATASHA_PORTRAIT_FALLBACK);
                  }
                }}
                className="absolute inset-0 w-full h-full object-cover object-top select-none"
                style={{
                  maskImage: 'radial-gradient(circle 0px at 50% 42%, transparent 0%, black 100%)',
                  WebkitMaskImage: 'radial-gradient(circle 0px at 50% 42%, transparent 0%, black 100%)',
                }}
              />

              {/* Dynamic Tactical Scanner Ring */}
              <div
                ref={reticleRef}
                className={`absolute pointer-events-none -translate-x-1/2 -translate-y-1/2 rounded-full border border-rose-400/80 transition-opacity duration-200 ${
                  isHoveringPortrait && !fullRevealMode ? 'opacity-100' : 'opacity-0'
                }`}
                style={{ left: '50%', top: '42%', width: '324px', height: '324px' }}
              >
                <div className="absolute inset-2 rounded-full border border-dashed border-cyan-300/40 animate-shield-spin-slow" />
              </div>

              {/* Top Identity Controls */}
              <div className="relative z-10 flex items-center justify-between gap-1 p-1.5 sm:p-3.5 pointer-events-none">
                <span className="hidden sm:inline px-2.5 py-0.5 rounded-full bg-black/65 backdrop-blur-sm border border-white/15 text-[10px] font-mono text-rose-300 font-semibold truncate">
                  {fullRevealMode ? 'Original' : isHoveringPortrait ? 'Scanning...' : 'Natasha'}
                </span>

                <button
                  type="button"
                  onClick={handleToggleFullIdentity}
                  className="pointer-events-auto ml-auto flex items-center gap-1 px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full bg-black/75 hover:bg-zinc-900 border border-white/15 text-[8px] sm:text-[10px] font-mono text-zinc-200 transition-colors cursor-pointer"
                  title="Switch between Natasha portrait and your original portrait"
                >
                  <Layers className="w-2.5 h-2.5 sm:w-3 sm:h-3 text-rose-400" />
                  <span>{fullRevealMode ? 'Natasha' : 'Reveal'}</span>
                </button>
              </div>

              {/* Bottom Scrim & Compact Caption */}
              <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/95 via-black/60 to-transparent p-2 sm:p-4 pt-8 sm:pt-14 pointer-events-none">
                <div className="text-[8px] sm:text-xs font-mono text-rose-300 font-semibold truncate">
                  Cillian Murply
                </div>
                <div className="text-[10px] sm:text-base lg:text-lg font-black text-white tracking-tight leading-tight">
                  Digital Marketer &amp; Dev
                </div>
                <div className="hidden sm:flex text-[11px] text-zinc-300 mt-1 items-center gap-1.5">
                  <Eye className="w-3.5 h-3.5 text-cyan-400 shrink-0" />
                  <span>Move cursor to reveal</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Compact Mobile Tony Stark Dialogue */}
        <div className="sm:hidden mt-3">
          <ComicDialogueBubble
            character="Tony Stark · Iron Man"
            heroEmoji="⚡"
            primaryQuote="I AM IRON MAN."
            subQuote="Sometimes you gotta run before you can walk."
            accentColor="#F59E0B"
            bgGradient="from-red-950 via-zinc-950 to-amber-950/60"
            className="!my-1 w-full"
            onAudioPlay={() => soundEffects.playArcPulse()}
          />
        </div>

        {/* 4-Column Proof Row side-by-side on Mobile & Desktop */}
        <div className="mt-5 sm:mt-10 grid grid-cols-4 gap-1.5 sm:gap-4 pt-4 sm:pt-8 border-t border-zinc-800">
          {PORTFOLIO_DATA.profile.metrics.map((metric, idx) => (
            <div key={idx} className="p-2 sm:p-4 rounded-lg sm:rounded-xl bg-zinc-950/70 border border-zinc-800/80 min-w-0">
              <div className="text-xs sm:text-2xl lg:text-3xl font-black text-white font-mono tabular-nums truncate">
                {metric.value}
              </div>
              <div className="text-[9px] sm:text-xs font-semibold text-zinc-300 mt-0.5 truncate">
                {metric.label}
              </div>
              <div className="hidden sm:block text-[11px] text-zinc-500 mt-0.5 truncate">
                {metric.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
