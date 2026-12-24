import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Film, ChevronRight, Menu, X, Zap } from 'lucide-react';
import { soundEffects } from '../utils/audio';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { ThorBannerThunder } from './ThorBannerThunder';

interface SuperheroNavbarProps {
  activeHero: string;
  onSelectHero: (heroId: string) => void;
  onOpenIntroVideo: () => void;
}

export const SuperheroNavbar: React.FC<SuperheroNavbarProps> = ({
  activeHero,
  onSelectHero,
  onOpenIntroVideo
}) => {
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [thunderStrike, setThunderStrike] = useState<number>(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 30;
      setIsScrolled((prev) => (prev === scrolled ? prev : scrolled));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  // Reordered: Projects & Cases is now 3rd section!
  const navItems = [
    { label: 'Home', fullLabel: 'Home', heroName: 'Iron Man', href: '#hero', heroId: 'iron-man', icon: '⚡', color: '#B91C1C' },
    { label: 'About', fullLabel: 'About Me', heroName: 'Captain America', href: '#about', heroId: 'captain-america', icon: '🛡️', color: '#1D4ED8' },
    { label: 'Projects', fullLabel: 'Projects & Cases', heroName: 'Spider-Man', href: '#projects', heroId: 'spider-man', icon: '🕸️', color: '#DC2626' },
    { label: 'Marketing', fullLabel: 'Digital Marketing', heroName: 'Thor', href: '#marketing', heroId: 'thor', icon: '⚡', color: '#F59E0B' },
    { label: 'Skills', fullLabel: 'Skills & Tech', heroName: 'The Hulk', href: '#skills', heroId: 'hulk', icon: '🧪', color: '#10B981' },
    { label: 'Services', fullLabel: 'Packages & Services', heroName: 'Hawkeye', href: '#services', heroId: 'hawkeye', icon: '🎯', color: '#7C3AED' },
  ];

  return (
    <>
      {/* Top Bar — Fits strictly inside frame across desktop, tablet, and mobile */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-200 ${
          isScrolled
            ? 'bg-[#090b10]/95 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/40 py-2'
            : 'bg-[#090b10]/65 backdrop-blur-sm py-2.5 sm:py-3 border-b border-white/5'
        }`}
      >
        <ThorBannerThunder variant="header" strikeSeed={thunderStrike} />

        <div className="relative z-10 w-full max-w-7xl mx-auto px-2.5 sm:px-4 lg:px-6 flex items-center justify-between gap-2 sm:gap-3 lg:gap-4">
          {/* Zone 1: Compact Brand Wordmark */}
          <a
            href="#hero"
            onClick={() => soundEffects.playArcPulse()}
            className="flex items-center gap-1.5 sm:gap-2 group whitespace-nowrap shrink-0 min-w-0"
          >
            <span className="w-7 h-7 sm:w-8 sm:h-8 rounded-lg bg-gradient-to-br from-red-600 to-amber-500 text-white font-black text-xs sm:text-sm flex items-center justify-center shadow-md shadow-red-900/50 group-hover:scale-105 transition-transform font-mono shrink-0">
              C
            </span>
            <span className="text-[12px] sm:text-sm lg:text-[15px] font-black tracking-tight text-white group-hover:text-red-400 transition-colors truncate max-w-[115px] sm:max-w-none">
              CILLIAN MURPLY
            </span>
          </a>

          {/* Zone 2: Desktop Nav (concise labels so all 6 fit cleanly inside 1024px+ frame!) */}
          <nav className="hidden lg:flex items-center gap-2 xl:gap-4 text-[10px] xl:text-xs font-semibold tracking-wide uppercase text-zinc-300 shrink min-w-0">
            {navItems.map((item) => {
              const isActive = activeHero === item.heroId;
              return (
                <a
                  key={item.heroId}
                  href={item.href}
                  onClick={() => {
                    onSelectHero(item.heroId);
                    soundEffects.playHudBeep();
                  }}
                  className={`relative py-1 px-1.5 rounded-md whitespace-nowrap shrink-0 transition-colors flex items-center gap-1 ${
                    isActive ? 'text-white font-bold' : 'text-zinc-400 hover:text-white'
                  }`}
                  style={{ color: isActive ? item.color : undefined }}
                  title={`${item.heroName} Theme: ${item.fullLabel}`}
                >
                  <span className="text-xs xl:text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-1 right-1 h-0.5 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Tightly-fitted Utility Controls & CTA (zero overflow on mobile!) */}
          <div className="flex items-center gap-1 sm:gap-1.5 lg:gap-2 shrink-0">
            {/* Intro Video Reel Trigger */}
            <button
              onClick={() => {
                soundEffects.playAssembleFanfare();
                onOpenIntroVideo();
              }}
              className="flex items-center gap-1 px-1.5 sm:px-2.5 py-1.5 text-[10px] sm:text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/70 transition-colors cursor-pointer shrink-0"
              title="Watch Cinematic Superhero Intro Video"
            >
              <Film className="w-3.5 h-3.5 text-red-500 shrink-0" />
              <span className="hidden xl:inline whitespace-nowrap">Intro</span>
            </button>

            {/* Thor Thunder Strike Button */}
            <button
              onClick={() => {
                soundEffects.playArcPulse();
                setThunderStrike((s) => s + 1);
              }}
              className="p-1.5 text-cyan-300 hover:text-white hover:bg-cyan-950/60 rounded-lg transition-colors border border-cyan-500/30 hover:border-cyan-400 cursor-pointer shrink-0"
              title="Summon Thor Hammer & Thunder"
            >
              <Zap className="w-3.5 h-3.5" />
            </button>

            {/* Audio SFX toggle */}
            <button
              onClick={handleSoundToggle}
              className="hidden sm:inline-flex p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors border border-transparent hover:border-zinc-700 cursor-pointer shrink-0"
              title={isMuted ? 'Unmute Audio SFX' : 'Mute Audio SFX'}
            >
              {isMuted ? (
                <VolumeX className="w-3.5 h-3.5 text-zinc-500" />
              ) : (
                <Volume2 className="w-3.5 h-3.5 text-red-400" />
              )}
            </button>

            {/* Primary Action Button */}
            <a
              href="#contact"
              onClick={() => soundEffects.playHudBeep()}
              className="px-2 sm:px-3 py-1.5 text-[10px] sm:text-xs font-bold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg transition-colors shadow-md shadow-red-950 whitespace-nowrap shrink-0"
            >
              <span className="sm:hidden">Contact</span>
              <span className="hidden sm:inline">Assemble</span>
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-1.5 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors shrink-0 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4 sm:w-5 sm:h-5" /> : <Menu className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950/98 border-b border-zinc-800 px-3 py-3 space-y-1.5 mt-2">
            <div className="text-[10px] font-mono uppercase text-zinc-400 tracking-wider mb-1.5">
              Select Avenger Protocol:
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {navItems.map((item) => (
                <a
                  key={item.heroId}
                  href={item.href}
                  onClick={() => {
                    onSelectHero(item.heroId);
                    soundEffects.playHudBeep();
                    setMobileMenuOpen(false);
                  }}
                  className={`flex items-center justify-between px-2.5 py-2 rounded-lg text-xs font-medium transition-colors ${
                    activeHero === item.heroId
                      ? 'bg-red-900/30 text-white border border-red-500/50'
                      : 'text-zinc-300 bg-zinc-900/50 hover:bg-zinc-900 border border-zinc-800/70'
                  }`}
                >
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className="text-sm shrink-0">{item.icon}</span>
                    <div className="min-w-0">
                      <span className="block font-bold text-white truncate">{item.label}</span>
                      <span className="text-[9px] font-mono text-zinc-400 block truncate">{item.heroName}</span>
                    </div>
                  </div>
                  <ChevronRight className="w-3.5 h-3.5 text-zinc-500 shrink-0" />
                </a>
              ))}
            </div>
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between gap-2">
              <button
                onClick={handleSoundToggle}
                className="flex items-center gap-1.5 text-[11px] text-zinc-300 font-semibold"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5 text-red-400" />}
                <span>{isMuted ? 'Sound Off' : 'Sound On'}</span>
              </button>
              <button
                onClick={() => {
                  onOpenIntroVideo();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-1.5 text-[11px] text-red-400 font-semibold"
              >
                <Film className="w-3.5 h-3.5" /> Watch Intro
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Hero quick switch strip floating on lower right (desktop xl+) */}
      <div className="fixed bottom-6 right-5 z-30 hidden xl:flex flex-col gap-1 p-2 bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded-2xl shadow-xl shadow-black/60">
        <div className="px-2 py-1 text-[10px] font-mono text-zinc-400 tracking-wider uppercase border-b border-zinc-800">
          Avenger HUD
        </div>
        {PORTFOLIO_DATA.avengers.map((hero) => {
          const isActive = activeHero === hero.id;
          return (
            <button
              key={hero.id}
              onClick={() => {
                onSelectHero(hero.id);
                const elem = document.getElementById(hero.sectionId);
                elem?.scrollIntoView({ behavior: 'smooth' });
                soundEffects.playHudBeep();
              }}
              className={`flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[11px] font-mono transition-colors text-left cursor-pointer ${
                isActive
                  ? 'bg-red-600 text-white font-bold shadow-md shadow-red-900/40'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
              title={`Switch to ${hero.name} theme & jump to section`}
            >
              <span className="w-2 h-2 rounded-full shrink-0" style={{ backgroundColor: hero.color }} />
              <span className="whitespace-nowrap">{hero.name}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
