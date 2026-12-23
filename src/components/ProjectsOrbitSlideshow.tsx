import React, { useEffect, useRef, useState, useCallback } from 'react';
import { ChevronLeft, ChevronRight, Eye, ArrowDown, Compass, ExternalLink } from 'lucide-react';
import { ProjectItem } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

interface ProjectsOrbitSlideshowProps {
  projects: ProjectItem[];
  categories: { id: string; label: string }[];
  selectedCategory: string;
  onSelectCategory: (catId: string) => void;
  onInspectProject: (project: ProjectItem) => void;
}

export const ProjectsOrbitSlideshow: React.FC<ProjectsOrbitSlideshowProps> = ({
  projects,
  categories,
  selectedCategory,
  onSelectCategory,
  onInspectProject,
}) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const [smoothIndex, setSmoothIndex] = useState<number>(0);
  const [stageWidth, setStageWidth] = useState<number>(1100);
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const targetIndexRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);

  // Detect prefers-reduced-motion
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', handler);
    return () => mq.removeEventListener('change', handler);
  }, []);

  // Measure orbital stage width for responsive horizontal radius
  useEffect(() => {
    const updateWidth = () => {
      if (stageRef.current) {
        setStageWidth(stageRef.current.clientWidth);
      }
    };
    updateWidth();
    window.addEventListener('resize', updateWidth, { passive: true });
    return () => window.removeEventListener('resize', updateWidth);
  }, []);

  // Reset orbit index when category changes
  useEffect(() => {
    targetIndexRef.current = 0;
    currentIndexRef.current = 0;
    setSmoothIndex(0);
  }, [selectedCategory, projects.length]);

  // Smooth interpolation loop driven by scroll position
  const startAnimationLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const target = targetIndexRef.current;
      const current = currentIndexRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.001 || reducedMotion) {
        currentIndexRef.current = target;
        setSmoothIndex(target);
        rafRef.current = null;
        return;
      }

      const next = current + diff * 0.14;
      currentIndexRef.current = next;
      setSmoothIndex(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [reducedMotion]);

  // Sync targetIndexRef to scroll progress through the sticky track
  useEffect(() => {
    const stickyTopOffset = 68;

    const handleScroll = () => {
      const track = trackRef.current;
      if (!track || projects.length <= 1) {
        targetIndexRef.current = 0;
        startAnimationLoop();
        return;
      }

      const rect = track.getBoundingClientRect();
      const viewportHeight = window.innerHeight;
      const totalTravel = Math.max(1, rect.height - (viewportHeight - stickyTopOffset));
      const rawProgress = (stickyTopOffset - rect.top) / totalTravel;
      const clamped = Math.max(0, Math.min(1, rawProgress));

      targetIndexRef.current = clamped * (projects.length - 1);
      startAnimationLoop();
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [projects.length, startAnimationLoop]);

  // Smoothly scroll window to a specific project's orbit stop
  const scrollToProject = (index: number) => {
    const clampedIdx = Math.max(0, Math.min(projects.length - 1, index));
    soundEffects.playWebThwip();

    const track = trackRef.current;
    if (!track || projects.length <= 1) return;

    const stickyTopOffset = 68;
    const rect = track.getBoundingClientRect();
    const absoluteTop = window.scrollY + rect.top;
    const totalTravel = Math.max(1, rect.height - (window.innerHeight - stickyTopOffset));
    const targetProgress = clampedIdx / (projects.length - 1);
    const targetScrollY = absoluteTop - stickyTopOffset + targetProgress * totalTravel;

    window.scrollTo({
      top: targetScrollY,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  };

  const activeNearestIndex = Math.min(
    projects.length - 1,
    Math.max(0, Math.round(smoothIndex))
  );
  const activeProject = projects[activeNearestIndex];

  // Responsive orbital radii
  const orbitRadiusX = Math.min(390, Math.max(145, stageWidth * 0.34));
  const cardWidth = stageWidth < 640 ? Math.min(310, stageWidth - 36) : stageWidth < 1024 ? 410 : 460;

  // Scroll height proportional to number of projects for comfortable one-swipe-per-orbit feel
  const trackHeightStyle =
    projects.length > 1
      ? { minHeight: `${Math.max(195, projects.length * 64)}vh` }
      : undefined;

  // Ring rotation angle tracks smoothIndex smoothly
  const ringRotationDeg = -(smoothIndex * (360 / Math.max(projects.length, 3)));

  return (
    <div ref={trackRef} style={trackHeightStyle} className="relative w-full">
      {/* Sticky Viewport Stage */}
      <div
        className={`${
          projects.length > 1 ? 'sticky top-16 min-h-[600px] h-[calc(100vh-4.25rem)]' : 'py-8'
        } flex flex-col justify-between py-4 sm:py-6`}
      >
        {/* Top Row: Category Filter Tabs + Orbit Progress Telemetry */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 z-30">
          <div className="flex flex-wrap items-center gap-1.5">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  soundEffects.playWebThwip();
                }}
                className={`px-3.5 py-2 rounded-xl text-xs font-mono font-medium transition-all whitespace-nowrap shrink-0 ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-red-600 to-blue-600 text-white font-bold shadow-md shadow-red-950/60'
                    : 'bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Orbit Sequence Indicator */}
          {projects.length > 0 && (
            <div className="flex items-center gap-3 text-xs font-mono text-zinc-300 bg-zinc-950/85 border border-zinc-800 px-3.5 py-2 rounded-xl self-start lg:self-auto">
              <Compass className="w-3.5 h-3.5 text-red-400" />
              <span className="tabular-nums font-bold text-white">
                {String(activeNearestIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400 truncate max-w-[180px] sm:max-w-[240px]">
                {activeProject?.title}
              </span>
            </div>
          )}
        </div>

        {/* Center 3D Orbital Stage */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full flex items-center justify-center my-2 select-none"
          style={{ perspective: '1400px' }}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              scrollToProject(activeNearestIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              scrollToProject(activeNearestIndex - 1);
            }
          }}
        >
          {/* Tilted Spider-Verse Orbital Track & Core Rings */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'perspective(1100px) rotateX(68deg) translateY(20px)' }}
          >
            {/* Outer Orbital Ring */}
            <div
              className="w-[320px] sm:w-[680px] lg:w-[860px] h-[320px] sm:h-[680px] lg:h-[860px] rounded-full border border-dashed border-red-500/35 transition-transform duration-150 ease-out flex items-center justify-center relative"
              style={{ transform: `rotate(${ringRotationDeg}deg)` }}
            >
              {/* Orbital Cardinal Nodes */}
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-red-500 shadow-[0_0_12px_#ef4444]" />
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_12px_#3b82f6]" />
              <div className="absolute top-1/2 -left-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-zinc-400" />
              <div className="absolute top-1/2 -right-1.5 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-zinc-400" />

              {/* Inner Secondary Orbit Ring */}
              <div className="w-[72%] h-[72%] rounded-full border border-blue-500/25 flex items-center justify-center">
                {/* Core Halo */}
                <div className="w-[46%] h-[46%] rounded-full border border-red-500/20 bg-radial from-red-600/15 via-blue-900/10 to-transparent" />
              </div>
            </div>
          </div>

          {/* Orbiting Project Cards */}
          {projects.length === 0 ? (
            <div className="p-8 rounded-2xl bg-zinc-950/90 border border-zinc-800 text-center text-sm text-zinc-400">
              No projects match this filter.
            </div>
          ) : (
            <div className="relative w-full h-[380px] sm:h-[420px] flex items-center justify-center">
              {projects.map((project, idx) => {
                const count = projects.length;
                // Continuous periodic angle so cards glide smoothly around the entire orbit
                const angle =
                  count === 1
                    ? 0
                    : count === 2
                    ? (idx - smoothIndex) * (Math.PI * 0.55)
                    : (idx - smoothIndex) * ((Math.PI * 2) / count);

                const sinA = Math.sin(angle);
                const cosA = Math.cos(angle);
                const depthNorm = (cosA + 1) / 2; // 0 (back) -> 1 (front)

                const translateX = sinA * orbitRadiusX;
                const translateY = (1 - cosA) * -28; // Back cards arc upward along orbital ellipse
                const scale = count === 1 ? 1 : 0.62 + 0.38 * Math.pow(depthNorm, 1.25);
                const opacity = count === 1 ? 1 : 0.28 + 0.72 * Math.pow(depthNorm, 1.4);
                const rotateY = count === 1 ? 0 : -sinA * 24;
                const zIndex = Math.round(depthNorm * 100);
                const isFront = Math.abs(idx - smoothIndex) < 0.42;

                return (
                  <article
                    key={project.id}
                    onClick={() => {
                      if (isFront) {
                        onInspectProject(project);
                      } else {
                        scrollToProject(idx);
                      }
                    }}
                    aria-hidden={!isFront && depthNorm < 0.45}
                    style={{
                      width: `${cardWidth}px`,
                      zIndex,
                      opacity,
                      transform: `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`,
                      transformOrigin: 'center center',
                      willChange: 'transform, opacity',
                    }}
                    className={`absolute cursor-pointer rounded-2xl overflow-hidden transition-colors duration-200 flex flex-col bg-zinc-950/95 border shadow-2xl ${
                      isFront
                        ? 'border-red-500/80 shadow-red-950/60 ring-1 ring-blue-500/30'
                        : 'border-zinc-800/90 hover:border-zinc-600 shadow-black/80'
                    }`}
                  >
                    {/* 16:9 Project Banner */}
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                      <img
                        src={project.bannerImage}
                        alt={`${project.title} - ${project.subtitle}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />

                      {/* Contrast Scrim */}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15 flex flex-col justify-between p-4">
                        <div className="flex items-center justify-between text-[11px] font-mono">
                          <span className="text-zinc-200 bg-black/65 px-2.5 py-0.5 rounded-md border border-white/10">
                            Orbit {String(idx + 1).padStart(2, '0')}
                          </span>
                          {isFront ? (
                            <span className="flex items-center gap-1 bg-red-600/90 px-2.5 py-0.5 rounded-md text-white font-semibold">
                              <Eye className="w-3 h-3" />
                              Inspect Case
                            </span>
                          ) : (
                            <span className="bg-black/60 px-2 py-0.5 rounded-md text-zinc-300 border border-white/10">
                              Click to Orbit
                            </span>
                          )}
                        </div>

                        <div>
                          <div className="text-[11px] font-mono text-red-400 font-semibold truncate">
                            {project.subtitle}
                          </div>
                          <h3 className="text-lg sm:text-xl font-black text-white leading-tight truncate">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Case Study Compact Metadata & Result Footer */}
                    <div className="p-4 flex flex-col gap-2.5 bg-zinc-950">
                      <div className="text-xs text-zinc-300 truncate">
                        {project.companyType}
                      </div>

                      <div className="text-[11px] text-emerald-300 bg-emerald-950/30 border border-emerald-900/40 rounded-lg px-2.5 py-1.5 truncate font-mono">
                        {project.results}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-2 border-t border-zinc-800/80 text-[11px]">
                        <div className="flex items-center gap-1.5 text-zinc-400 font-mono truncate">
                          {project.techStack.slice(0, 3).map((tech, tIdx) => (
                            <React.Fragment key={tIdx}>
                              {tIdx > 0 && <span aria-hidden="true">·</span>}
                              <span>{tech}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex items-center gap-2 shrink-0">
                          {project.liveUrl && isFront && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-zinc-300 hover:text-white flex items-center gap-1"
                              title="Open Live Site"
                            >
                              <ExternalLink className="w-3.5 h-3.5" />
                            </a>
                          )}
                          <span className="font-semibold text-red-400 whitespace-nowrap">
                            {isFront ? 'Case Study →' : 'Focus →'}
                          </span>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>

        {/* Bottom Orbital Controls & Scroll Guide */}
        {projects.length > 0 && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3 z-30 pt-2">
            {/* Prev / Satellite Dots / Next */}
            <div className="flex items-center gap-2 bg-zinc-950/90 border border-zinc-800 p-1.5 rounded-2xl">
              <button
                onClick={() =>
                  scrollToProject(activeNearestIndex > 0 ? activeNearestIndex - 1 : projects.length - 1)
                }
                disabled={projects.length <= 1}
                aria-label="Previous project in orbit"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-200 transition-colors"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-1.5 px-2">
                {projects.map((p, idx) => {
                  const isActive = idx === activeNearestIndex;
                  return (
                    <button
                      key={p.id}
                      onClick={() => scrollToProject(idx)}
                      aria-label={`Orbit to ${p.title}`}
                      className={`h-2.5 rounded-full transition-all duration-200 ${
                        isActive
                          ? 'w-8 bg-gradient-to-r from-red-500 to-blue-500 shadow-sm shadow-red-500/40'
                          : 'w-2.5 bg-zinc-700 hover:bg-zinc-500'
                      }`}
                      title={p.title}
                    />
                  );
                })}
              </div>

              <button
                onClick={() =>
                  scrollToProject(activeNearestIndex < projects.length - 1 ? activeNearestIndex + 1 : 0)
                }
                disabled={projects.length <= 1}
                aria-label="Next project in orbit"
                className="p-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-200 transition-colors"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>

            {/* Scroll Prompt / Open Current Case CTA */}
            <div className="flex items-center gap-3">
              {projects.length > 1 && activeNearestIndex < projects.length - 1 && (
                <div className="hidden md:flex items-center gap-2 text-xs font-mono text-zinc-400">
                  <ArrowDown className="w-3.5 h-3.5 text-red-400 animate-bounce" />
                  <span>Scroll to orbit next project</span>
                </div>
              )}

              {activeProject && (
                <button
                  onClick={() => onInspectProject(activeProject)}
                  className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-500 text-white text-xs font-bold transition-colors shadow-md shadow-red-950/60 whitespace-nowrap shrink-0"
                >
                  Open {activeProject.title} Case Study →
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
