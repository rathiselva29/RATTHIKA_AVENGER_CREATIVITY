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
      setIsScrolled(window.scrollY > 30);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSoundToggle = () => {
    const muted = soundEffects.toggleMute();
    setIsMuted(muted);
  };

  const navItems = [
    { label: "Home", heroName: "Iron Man", href: "#hero", heroId: "iron-man", icon: "⚡", color: "#B91C1C", accent: "#F59E0B" },
    { label: "About Me", heroName: "Captain America", href: "#about", heroId: "captain-america", icon: "🛡️", color: "#1D4ED8", accent: "#E2E8F0" },
    { label: "Digital Marketing", heroName: "Thor", href: "#marketing", heroId: "thor", icon: "⚡", color: "#F59E0B", accent: "#38BDF8" },
    { label: "Skills & Tech", heroName: "The Hulk", href: "#skills", heroId: "hulk", icon: "🧪", color: "#10B981", accent: "#84CC16" },
    { label: "Packages & Services", heroName: "Hawkeye", href: "#services", heroId: "hawkeye", icon: "🎯", color: "#7C3AED", accent: "#FBBF24" },
    { label: "Projects & Cases", heroName: "Spider-Man", href: "#projects", heroId: "spider-man", icon: "🕸️", color: "#DC2626", accent: "#2563EB" },
  ];

  return (
    <>
      {/* Top Bar following Top Bar Contract (1 row, 3 zones) */}
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? 'bg-[#090b10]/95 backdrop-blur-md border-b border-zinc-800/80 shadow-lg shadow-black/40 py-3'
            : 'bg-transparent py-4 border-b border-white/5'
        }`}
      >
        <ThorBannerThunder variant="header" strikeSeed={thunderStrike} />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-8">
          {/* Zone 1: Single text element brand wordmark */}
          <a
            href="#hero"
            onClick={() => soundEffects.playArcPulse()}
            className="flex items-center gap-2 group whitespace-nowrap shrink-0"
          >
            <span className="w-8 h-8 rounded-lg bg-gradient-to-br from-red-600 to-amber-500 text-white font-black text-sm flex items-center justify-center shadow-md shadow-red-900/50 group-hover:scale-105 transition-transform font-mono">
              C
            </span>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black tracking-tight text-white group-hover:text-red-400 transition-colors">
                CILLIAN MURPLY
              </span>
            </div>
          </a>

          {/* Zone 2: Exact Section Names with Avenger Color Themes */}
          <nav className="hidden lg:flex items-center gap-5 text-xs font-semibold tracking-wider uppercase text-zinc-300">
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
                  className={`relative py-1 px-1.5 rounded-md whitespace-nowrap shrink-0 transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'text-white font-bold'
                      : 'text-zinc-400 hover:text-white'
                  }`}
                  style={{
                    color: isActive ? item.color : undefined
                  }}
                  title={`${item.heroName} Theme: ${item.label}`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      className="absolute bottom-0 left-1 right-1 h-0.5 rounded-full animate-pulse"
                      style={{ backgroundColor: item.color }}
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action + utility buttons */}
          <div className="flex items-center gap-3 shrink-0">
            {/* Intro Video Reel Trigger */}
            <button
              onClick={() => {
                soundEffects.playAssembleFanfare();
                onOpenIntroVideo();
              }}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700/70 transition-all hover:border-red-500/50 shadow-sm"
              title="Watch Cinematic Superhero Intro Video"
            >
              <Film className="w-3.5 h-3.5 text-red-500" />
              <span className="hidden sm:inline">Intro Video</span>
            </button>

            {/* Thor Thunder Strike Button */}
            <button
              onClick={() => {
                soundEffects.playArcPulse();
                setThunderStrike((s) => s + 1);
              }}
              className="p-1.5 text-cyan-300 hover:text-white hover:bg-cyan-950/60 rounded-lg transition-colors border border-cyan-500/30 hover:border-cyan-400 cursor-pointer"
              title="Summon Thor Hammer & Thunder"
            >
              <Zap className="w-4 h-4" />
            </button>

            {/* Audio SFX toggle */}
            <button
              onClick={handleSoundToggle}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors border border-transparent hover:border-zinc-700"
              title={isMuted ? "Unmute Audio SFX" : "Mute Audio SFX"}
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-zinc-500" />
              ) : (
                <Volume2 className="w-4 h-4 text-red-400" />
              )}
            </button>

            {/* Primary Action Button */}
            <a
              href="#contact"
              onClick={() => soundEffects.playHudBeep()}
              className="px-4 py-2 text-xs font-bold text-white bg-gradient-to-r from-red-600 to-red-700 hover:from-red-500 hover:to-red-600 rounded-lg transition-all shadow-md shadow-red-950 whitespace-nowrap shrink-0 hover:scale-[1.02] active:scale-[0.98]"
            >
              Assemble Project
            </a>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 text-zinc-300 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile dropdown menu */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-zinc-950/98 border-b border-zinc-800 px-4 py-4 space-y-2 mt-2">
            <div className="text-[11px] font-mono uppercase text-zinc-400 tracking-wider mb-2">
              Select Avenger Protocol:
            </div>
            {navItems.map((item) => (
              <a
                key={item.heroId}
                href={item.href}
                onClick={() => {
                  onSelectHero(item.heroId);
                  soundEffects.playHudBeep();
                  setMobileMenuOpen(false);
                }}
                className={`flex items-center justify-between px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeHero === item.heroId
                    ? 'bg-red-900/30 text-white border border-red-500/50'
                    : 'text-zinc-300 hover:bg-zinc-900'
                }`}
              >
                <div className="flex items-center gap-2.5">
                  <span className="text-base">{item.icon}</span>
                  <div>
                    <span className="block font-bold text-white">{item.label}</span>
                    <span className="text-[10px] font-mono text-zinc-400">{item.heroName} Theme</span>
                  </div>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-400" />
              </a>
            ))}
            <div className="pt-2 border-t border-zinc-800 flex items-center justify-between">
              <button
                onClick={() => {
                  onOpenIntroVideo();
                  setMobileMenuOpen(false);
                }}
                className="flex items-center gap-2 text-xs text-red-400 font-semibold"
              >
                <Film className="w-4 h-4" /> Watch Intro Reel
              </button>
              <a
                href="#contact"
                onClick={() => setMobileMenuOpen(false)}
                className="text-xs bg-red-600 text-white px-3 py-1.5 rounded-lg font-bold"
              >
                Get In Touch
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Hero quick switch strip floating on lower right (desktop) */}
      <div className="fixed bottom-6 right-6 z-30 hidden xl:flex flex-col gap-1.5 p-2 bg-zinc-950/90 backdrop-blur-md border border-zinc-800/80 rounded-2xl shadow-xl shadow-black/60">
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
              className={`flex items-center gap-2.5 px-3 py-1.5 rounded-lg text-xs font-mono transition-all text-left ${
                isActive
                  ? 'bg-red-600 text-white font-bold shadow-md shadow-red-900/40'
                  : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-900'
              }`}
              title={`Switch to ${hero.name} theme & jump to section`}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: hero.color }} />
              <span className="whitespace-nowrap">{hero.name}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
