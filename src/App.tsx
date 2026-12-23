import React, { useState, useEffect } from 'react';
import { SuperheroNavbar } from './components/SuperheroNavbar';
import { ParallaxBackground } from './components/ParallaxBackground';
import { AvengersIntroVideo } from './components/AvengersIntroVideo';
import { IronManHeroSection } from './components/IronManHeroSection';
import { CaptainAmericaAboutSection } from './components/CaptainAmericaAboutSection';
import { BlackWidowMarketingSection } from './components/BlackWidowMarketingSection';
import { HulkSkillsSection } from './components/HulkSkillsSection';
import { HawkeyeServicesSection } from './components/HawkeyeServicesSection';
import { SpiderManProjectsSection } from './components/SpiderManProjectsSection';
import { ShieldContactSection } from './components/ShieldContactSection';
import { AvengersFooter } from './components/AvengersFooter';
import { SpiderManScrollWeb } from './components/SpiderManScrollWeb';
import { PORTFOLIO_DATA } from './data/portfolioData';

export default function App() {
  const [activeHero, setActiveHero] = useState<string>('iron-man');
  const [introVideoOpen, setIntroVideoOpen] = useState<boolean>(false);

  // Sync active superhero based on current scroll viewport section (handles tall sticky orbit sections accurately)
  useEffect(() => {
    const sectionToHero: Record<string, string> = {
      hero: 'iron-man',
      about: 'captain-america',
      marketing: 'thor',
      skills: 'hulk',
      services: 'hawkeye',
      projects: 'spider-man',
      contact: 'loki'
    };

    const sectionIds = ['hero', 'about', 'marketing', 'skills', 'services', 'projects', 'contact'];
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

  return (
    <div className="min-h-screen bg-[#090b10] text-slate-100 flex flex-col relative selection:bg-red-600 selection:text-white">
      {/* Smooth Parallax Multi-Depth Canvas Background with Marvel Video */}
      <ParallaxBackground
        activeHeroColor={currentHeroData.color}
        onOpenCinemaVideo={() => setIntroVideoOpen(true)}
      />

      {/* Superhero Top Bar Navigation Contract */}
      <SuperheroNavbar
        activeHero={activeHero}
        onSelectHero={handleSelectHero}
        onOpenIntroVideo={() => setIntroVideoOpen(true)}
      />

      {/* Global Spider-Man Web-Swing Scrolling Effect (latches onto UI elements & swings section to section) */}
      <SpiderManScrollWeb />

      {/* Main Content Flow — Section by Section Avenger Representation */}
      <main className="flex-1 relative z-10">
        {/* 01. Iron Man: Superhero Command Deck & High-Performance Web Systems */}
        <IronManHeroSection
          onOpenIntroVideo={() => setIntroVideoOpen(true)}
          onExploreProjects={handleExploreProjects}
        />

        {/* 02. Captain America: Academic Foundation, Identity & Leadership */}
        <CaptainAmericaAboutSection />

        {/* 03. Black Widow: Digital Marketing & Modern Web Development */}
        <BlackWidowMarketingSection />

        {/* 04. The Incredible Hulk: Heavy Gamma Compute, Python ML & Skills Arsenal */}
        <HulkSkillsSection />

        {/* 05. Hawkeye: Bullseye Targeting & Service Packages */}
        <HawkeyeServicesSection />

        {/* 06. Spider-Man: Friendly Neighborhood Web Apps & Artika Creations */}
        <SpiderManProjectsSection />

        {/* 07. S.H.I.E.L.D. Secure Comms Hub: Direct Contact & Inquiry Dispatch */}
        <ShieldContactSection />
      </main>

      {/* Unified Footer */}
      <AvengersFooter />

      {/* Cinematic Avengers Assemble Intro Video Modal */}
      <AvengersIntroVideo
        isOpen={introVideoOpen}
        onClose={() => setIntroVideoOpen(false)}
        onSelectHero={handleSelectHero}
      />
    </div>
  );
}
