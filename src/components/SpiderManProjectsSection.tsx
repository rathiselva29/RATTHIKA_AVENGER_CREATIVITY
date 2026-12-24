import React, { useState } from 'react';
import { ExternalLink, X, Check, Palette, Globe } from 'lucide-react';
import { PORTFOLIO_DATA, ProjectItem } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

import { SpiderManCornerWeb, SpiderManFacePeeking, SpiderManLaptopAnimation, SpiderManFullWidthSwinger } from './SpiderManEffects';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import { ProjectsOrbitSlideshow } from './ProjectsOrbitSlideshow';

export const SpiderManProjectsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [activeModalProject, setActiveModalProject] = useState<ProjectItem | null>(null);
  const heroData = PORTFOLIO_DATA.avengers.find((h) => h.id === 'spider-man') || PORTFOLIO_DATA.avengers[2]; // Spider-Man

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'business', label: 'B2B Wholesale' },
    { id: 'pwa', label: 'PWAs & Mobile APK' },
    { id: 'art', label: 'Creative & Artika' },
    { id: 'iot', label: 'Hardware IoT' }
  ];

  const filteredProjects = selectedCategory === 'all'
    ? PORTFOLIO_DATA.projects
    : PORTFOLIO_DATA.projects.filter(p => p.category === selectedCategory);

  const handleOpenModal = (project: ProjectItem) => {
    soundEffects.playWebThwip();
    setActiveModalProject(project);
  };

  const handleCloseModal = () => {
    soundEffects.playHudBeep();
    setActiveModalProject(null);
  };

  return (
    <section id="projects" className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-red-950/20 to-[#090b10] border-t border-zinc-900 overflow-x-clip">
      {/* Spider-Man Corner Web Overlay */}
      <SpiderManCornerWeb />

      {/* Spider-Man Face Peeking in from the top corner */}
      <SpiderManFacePeeking />

      {/* Static ambient glow */}
      <div className="absolute top-1/3 left-10 w-[360px] sm:w-[550px] h-[360px] sm:h-[550px] bg-radial from-red-600/12 to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-radial from-blue-600/12 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 gap-2 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-red-950/50 border border-red-600/40 text-[10px] sm:text-xs font-mono text-red-300 mb-2 sm:mb-3">
              <span className="text-xs sm:text-sm">🕸️</span>
              <span className="font-bold tracking-wider uppercase">03 // {heroData.name} Protocol</span>
              <span className="text-zinc-500 hidden sm:inline">·</span>
              <span className="text-blue-300 font-semibold hidden sm:inline">Web-Verse Orbit Slideshow</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Web-Verse Flagship Projects Orbit
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-sm">
            Scroll to orbit through websites, PWAs, art brands, and IoT work.
          </p>
        </div>

        {/* Spider-Man Full-Width Swing Animation across the section */}
        <SpiderManFullWidthSwinger />

        {/* Famous Spider-Man Dialogue Popping Bubble */}
        <div className="mb-8">
          <ComicDialogueBubble
            character="Spider-Man"
            heroEmoji="🕸️"
            primaryQuote="WITH GREAT POWER COMES GREAT RESPONSIBILITY."
            subQuote="With great coding & marketing power comes great creative responsibility. Delivering measurable revenue and search visibility for clients."
            accentColor="#EF4444"
            bgGradient="from-red-950/90 via-zinc-950 to-blue-950/80"
            onAudioPlay={() => soundEffects.playWebThwip()}
          />
        </div>

        {/* Animated Spider-Man at Laptop Coding Scene */}
        <SpiderManLaptopAnimation />

        {/* Scroll-Driven 3D Orbital Project Slideshow */}
        <ProjectsOrbitSlideshow
          projects={filteredProjects}
          categories={categories}
          selectedCategory={selectedCategory}
          onSelectCategory={setSelectedCategory}
          onInspectProject={handleOpenModal}
        />

        {/* Artika Brand Studio & Creative Gallery Spotlight (side-by-side on mobile too!) */}
        <div className="mt-10 sm:mt-16 p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-br from-zinc-950 via-zinc-900 to-red-950/40 border border-zinc-800 relative overflow-hidden">
          <div className="grid grid-cols-12 gap-3 sm:gap-6 lg:gap-8 items-center">
            <div className="col-span-7 sm:col-span-7 lg:col-span-8 min-w-0">
              <div className="inline-flex items-center gap-1.5 text-[9px] sm:text-xs font-mono text-amber-400 uppercase font-bold mb-1 sm:mb-2">
                <Palette className="w-3 h-3 sm:w-4 sm:h-4 text-amber-400 shrink-0" />
                <span className="truncate">ARTIKA CREATIONS</span>
              </div>
              <h3 className="text-sm sm:text-2xl lg:text-3xl font-black text-white leading-tight">
                Handcrafted Resin Art &amp; Digital Gallery
              </h3>
              <p className="text-[10px] sm:text-sm text-zinc-300 mt-1 sm:mt-2 max-w-xl leading-snug">
                Resin art, canvases, and custom keepsakes built into a live storefront.
              </p>

              <div className="mt-2.5 sm:mt-4 flex flex-wrap items-center gap-1.5 sm:gap-3">
                <a
                  href="https://artika-creations.vercel.app"
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEffects.playWebThwip()}
                  className="px-2.5 sm:px-5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-red-600 to-amber-600 hover:from-red-500 hover:to-amber-500 text-white font-bold text-[10px] sm:text-xs flex items-center gap-1 sm:gap-2 transition-colors shadow-md shadow-red-950"
                >
                  <Globe className="w-3 h-3 sm:w-4 sm:h-4 shrink-0" />
                  <span className="sm:hidden">Visit Artika</span>
                  <span className="hidden sm:inline">Visit Artika Live Storefront</span>
                  <ExternalLink className="w-3 h-3 hidden sm:inline" />
                </a>

                <a
                  href="https://wa.me/917397732494?text=Hi%20Cillian%20Murply!%20I%20would%20like%20to%20commission%20a%20custom%20artwork%20or%20celebration%20keepsake%20from%20Artika%20Creations."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => soundEffects.playArrowLock()}
                  className="hidden sm:flex px-4 py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 border border-zinc-700 font-semibold text-xs items-center gap-2 transition-colors"
                >
                  <span>Commission Keepsake (24-48h)</span>
                </a>
              </div>
            </div>

            <div className="col-span-5 sm:col-span-5 lg:col-span-4 p-2.5 sm:p-4 rounded-xl sm:rounded-2xl bg-zinc-900/60 border border-zinc-800 min-w-0">
              <span className="text-[8px] sm:text-[11px] font-mono text-zinc-400 uppercase tracking-wider block mb-1.5 sm:mb-2 truncate">
                Catalog:
              </span>
              <ul className="space-y-1 sm:space-y-2 text-[9px] sm:text-xs text-zinc-300 leading-tight">
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" />
                  <span>Resin &amp; Canvases</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                  <span>Keepsake Pages</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                  <span>Ad Banners</span>
                </li>
                <li className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0" />
                  <span>Brand Emblems</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Case Study Full Lightbox Modal */}
      {activeModalProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/90 backdrop-blur-xl animate-in fade-in duration-200">
          <div className="relative w-full max-w-3xl bg-zinc-950 border border-red-900/40 rounded-2xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            {/* Modal Header */}
            <div className="flex items-center justify-between px-5 py-3.5 bg-zinc-900/90 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <span className="text-sm">🕸️</span>
                <span className="text-xs font-mono font-bold text-red-400">
                  {activeModalProject.subtitle.toUpperCase()}
                </span>
              </div>
              <button
                onClick={handleCloseModal}
                className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body Scrollable */}
            <div className="overflow-y-auto p-5 sm:p-7 space-y-6">
              {/* Full Banner View */}
              <div className="relative aspect-[16/9] w-full rounded-xl overflow-hidden bg-zinc-900 border border-zinc-800">
                <img
                  src={activeModalProject.bannerImage}
                  alt={activeModalProject.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <div className="flex flex-wrap items-center gap-2 mb-2">
                  {activeModalProject.companyType && (
                    <span className="px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-700/50 text-xs font-mono font-bold text-cyan-300">
                      INDUSTRY: {activeModalProject.companyType}
                    </span>
                  )}
                  <span className="text-xs font-mono text-zinc-400">
                    {activeModalProject.subtitle}
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-black text-white">
                  {activeModalProject.title}
                </h3>
                <p className="text-sm text-zinc-300 mt-2 leading-relaxed">
                  {activeModalProject.description}
                </p>
              </div>

              {/* Case Study Section 1: Business Challenge & Problem */}
              {activeModalProject.problem && (
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-red-900/40">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-red-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-red-500" />
                    Business Challenge & Problem Statement:
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {activeModalProject.problem}
                  </p>
                </div>
              )}

              {/* Case Study Section 2: Marketing & Tech Solution */}
              {activeModalProject.solution && (
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-blue-900/40">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-blue-400 font-bold mb-1.5 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-blue-500" />
                    Solution Architecture & Execution Strategy:
                  </h4>
                  <p className="text-xs sm:text-sm text-zinc-300 leading-relaxed">
                    {activeModalProject.solution}
                  </p>
                </div>
              )}

              {/* Case Study Section 3: Concrete Deliverables (Logo to Website) */}
              {activeModalProject.deliverables && activeModalProject.deliverables.length > 0 && (
                <div className="p-4 rounded-xl bg-zinc-900/80 border border-zinc-800">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-amber-400 font-bold mb-3 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-amber-500" />
                    Executed Deliverables (Logo to Website):
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {activeModalProject.deliverables.map((item, dIdx) => (
                      <div key={dIdx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <Check className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span>{item}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Case Study Section 4: Measurable Business Results */}
              {activeModalProject.results && (
                <div className="p-4 rounded-xl bg-emerald-950/30 border border-emerald-900/50">
                  <h4 className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold mb-2 flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                    Measurable Commercial Impact & ROI:
                  </h4>
                  <div className="flex items-start gap-2 text-xs sm:text-sm text-emerald-200">
                    <span className="text-emerald-400 font-bold">⚡</span>
                    <span className="leading-relaxed">{activeModalProject.results}</span>
                  </div>
                </div>
              )}

              {/* Avenger Roleplay Note */}
              <div className="p-4 rounded-xl bg-red-950/30 border border-red-900/50">
                <span className="text-xs font-mono text-red-400 font-bold block mb-1">
                  SUPERHERO PROTOCOL SYNERGY:
                </span>
                <p className="text-xs text-zinc-300 italic">
                  {activeModalProject.avengerNote}
                </p>
              </div>

              {/* Technical Highlights */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-3">
                  Technical Architecture Highlights:
                </h4>
                <div className="space-y-2">
                  {activeModalProject.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                      <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack Chips */}
              <div>
                <h4 className="text-xs font-mono uppercase tracking-wider text-zinc-400 mb-2">
                  Arsenal & Technologies:
                </h4>
                <div className="flex flex-wrap gap-2">
                  {activeModalProject.techStack.map((tech, tIdx) => (
                    <span
                      key={tIdx}
                      className="px-2.5 py-1 rounded-md bg-zinc-900 border border-zinc-800 text-xs font-mono text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="p-4 bg-zinc-900/90 border-t border-zinc-800 flex flex-wrap items-center justify-between gap-3">
              <div className="text-xs text-zinc-400">
                Designed &amp; Engineered by Cillian Murply
              </div>

              <div className="flex items-center gap-3">
                {activeModalProject.liveUrl && (
                  <a
                    href={activeModalProject.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white font-bold text-xs transition-colors shadow-md shadow-red-950"
                  >
                    <span>Visit Live Portal</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                )}
                <button
                  onClick={handleCloseModal}
                  className="px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white font-semibold text-xs transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
