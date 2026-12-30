import React, { useState, useEffect } from 'react';
import { SuperheroNavbar } from './components/SuperheroNavbar';
import { ParallaxBackground } from './components/ParallaxBackground';
import { IronManHeroSection } from './components/IronManHeroSection';
import { CaptainAmericaAboutSection } from './components/CaptainAmericaAboutSection';
import { BlackWidowMarketingSection } from './components/BlackWidowMarketingSection';
import { HulkSkillsSection } from './components/HulkSkillsSection';
import { HawkeyeServicesSection } from './components/HawkeyeServicesSection';
import { SpiderManProjectsSection } from './components/SpiderManProjectsSection';
import { ShieldContactSection } from './components/ShieldContactSection';
import { AvengersFooter } from './components/AvengersFooter';
import { SpiderManScrollWeb } from './components/SpiderManScrollWeb';
import { CinematicPortfolioIntro } from './components/CinematicPortfolioIntro';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [activeHero, setActiveHero] = useState<string>('iron-man');
  const [showTemplateIntro, setShowTemplateIntro] = useState<boolean>(true);

  // Sync active superhero based on current scroll viewport section (handles tall sticky orbit sections accurately)
  useEffect(() => {
    const sectionToHero: Record<string, string> = {
      hero: 'iron-man',
      about: 'captain-america',
      projects: 'spider-man',
      marketing: 'thor',
      skills: 'hulk',
      services: 'hawkeye',
      contact: 'loki'
    };

    const sectionIds = ['hero', 'about', 'projects', 'marketing', 'skills', 'services', 'contact'];
    let ticking = false;

    const updateActiveHero = () => {
      const targetY = window.innerHeight * 0.42;
      let matchedHero: string | null = null;

      for (const id of sectionIds) {
        const elem = document.getElementById(id);
        if (!elem) continue;
        const rect = elem.getBoundingClientRect();
        if (rect.top <= targetY && rect.bottom >= targetY) {
          matchedHero = sectionToHero[id];
          break;
        }
      }

      if (matchedHero) {
        setActiveHero((prev) => (prev === matchedHero ? prev : matchedHero!));
      }
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(updateActiveHero);
        ticking = true;
      }
    };

    updateActiveHero();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const currentHeroData = PORTFOLIO_DATA.avengers.find((h) => h.id === activeHero) || PORTFOLIO_DATA.avengers[0];

  const handleSelectHero = (heroId: string) => {
    setActiveHero(heroId);
    window.dispatchEvent(new Event('spidey-web-zip'));
    const hero = PORTFOLIO_DATA.avengers.find((h) => h.id === heroId);
    if (hero) {
      const elem = document.getElementById(hero.sectionId);
      elem?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleExploreProjects = () => {
    window.dispatchEvent(new Event('spidey-web-zip'));
    const elem = document.getElementById('projects');
    elem?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleTemplateIntroComplete = (targetSectionId?: string) => {
    setShowTemplateIntro(false);
    if (targetSectionId && targetSectionId !== 'hero') {
      window.setTimeout(() => {
        document.getElementById(targetSectionId)?.scrollIntoView({ behavior: 'smooth' });
      }, 120);
    }
  };

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 flex flex-col relative selection:bg-red-600 selection:text-white overflow-x-clip">
      {/* Smooth Parallax Multi-Depth Canvas Background with Marvel Video */}
      <ParallaxBackground
        activeHeroColor={currentHeroData.color}
        onOpenCinemaVideo={() => setShowTemplateIntro(true)}
      />

      {/* Superhero Top Bar Navigation Contract */}
      <SuperheroNavbar
        activeHero={activeHero}
        onSelectHero={handleSelectHero}
        onOpenIntroVideo={() => setShowTemplateIntro(true)}
      />

      {/* Global Spider-Man Web-Swing Scrolling Effect */}
      <SpiderManScrollWeb />

      {/* Main Content Flow — Section by Section Avenger Representation */}
      <main className="flex-1 relative z-10">
        {/* 01. Iron Man: Home & Command Deck */}
        <IronManHeroSection
          onOpenIntroVideo={() => setShowTemplateIntro(true)}
          onExploreProjects={handleExploreProjects}
        />

        {/* 02. Captain America: About Me & Academic Foundation */}
        <CaptainAmericaAboutSection />

        {/* 03. Spider-Man: Web-Verse Flagship Projects Orbit */}
        <SpiderManProjectsSection />

        {/* 04. Thor: Digital Marketing & Modern Web Development */}
        <BlackWidowMarketingSection />

        {/* 05. The Incredible Hulk: Skills & Glass Widget Stack */}
        <HulkSkillsSection />

        {/* 06. Hawkeye: Bullseye Service Packages */}
        <HawkeyeServicesSection />

        {/* 07. Loki: Timeline Convergence Hub & Contact */}
        <ShieldContactSection />
      </main>

      {/* Unified Footer */}
      <AvengersFooter />

      {/* New Marvel-Style Cinematic Opening Template (Portal -> 3D Corridor -> 3D Letters -> Red Hero Reveal) */}
      <CinematicPortfolioIntro
        isOpen={showTemplateIntro}
        onComplete={handleTemplateIntroComplete}
      />
    </div>
  );
}
