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
  const ringRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<(HTMLElement | null)[]>([]);

  const [activeNearestIndex, setActiveNearestIndex] = useState<number>(0);
  const [stageWidth, setStageWidth] = useState<number>(
    typeof window !== 'undefined' ? Math.min(1100, window.innerWidth) : 1100
  );
  const [reducedMotion, setReducedMotion] = useState<boolean>(false);

  const targetIndexRef = useRef<number>(0);
  const currentIndexRef = useRef<number>(0);
  const activeIdxRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const orbitRadiusRef = useRef<number>(360);
  const countRef = useRef<number>(projects.length);

  countRef.current = projects.length;
  orbitRadiusRef.current = Math.min(390, Math.max(115, stageWidth * 0.34));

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

  // Apply orbital card transforms directly to DOM (zero React re-renders per frame!)
  const applyOrbitTransforms = useCallback((smoothIdx: number) => {
    const count = countRef.current;
    const radiusX = orbitRadiusRef.current;

    if (ringRef.current) {
      const ringDeg = -(smoothIdx * (360 / Math.max(count, 3)));
      ringRef.current.style.transform = `rotate(${ringDeg.toFixed(2)}deg)`;
    }

    for (let idx = 0; idx < count; idx++) {
      const cardEl = cardRefs.current[idx];
      if (!cardEl) continue;

      const angle =
        count === 1
          ? 0
          : count === 2
          ? (idx - smoothIdx) * (Math.PI * 0.55)
          : (idx - smoothIdx) * ((Math.PI * 2) / count);

      const sinA = Math.sin(angle);
      const cosA = Math.cos(angle);
      const depthNorm = (cosA + 1) / 2;

      const translateX = sinA * radiusX;
      const translateY = (1 - cosA) * -22;
      const scale = count === 1 ? 1 : 0.64 + 0.36 * Math.pow(depthNorm, 1.2);
      const opacity = count === 1 ? 1 : 0.3 + 0.7 * Math.pow(depthNorm, 1.35);
      const rotateY = count === 1 ? 0 : -sinA * 22;
      const zIndex = Math.round(depthNorm * 100);

      cardEl.style.transform = `translate3d(${translateX.toFixed(1)}px, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(3)}) rotateY(${rotateY.toFixed(1)}deg)`;
      cardEl.style.opacity = opacity.toFixed(3);
      cardEl.style.zIndex = String(zIndex);
    }

    const nearest = Math.min(Math.max(0, count - 1), Math.max(0, Math.round(smoothIdx)));
    if (nearest !== activeIdxRef.current) {
      activeIdxRef.current = nearest;
      setActiveNearestIndex(nearest);
    }
  }, []);

  // Reset orbit index when category changes
  useEffect(() => {
    targetIndexRef.current = 0;
    currentIndexRef.current = 0;
    activeIdxRef.current = 0;
    setActiveNearestIndex(0);
    applyOrbitTransforms(0);
  }, [selectedCategory, projects.length, stageWidth, applyOrbitTransforms]);

  // Smooth interpolation loop driven by scroll position
  const startAnimationLoop = useCallback(() => {
    if (rafRef.current !== null) return;

    const tick = () => {
      const target = targetIndexRef.current;
      const current = currentIndexRef.current;
      const diff = target - current;

      if (Math.abs(diff) < 0.002 || reducedMotion) {
        currentIndexRef.current = target;
        applyOrbitTransforms(target);
        rafRef.current = null;
        return;
      }

      const next = current + diff * 0.16;
      currentIndexRef.current = next;
      applyOrbitTransforms(next);
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
  }, [reducedMotion, applyOrbitTransforms]);

  // Sync targetIndexRef to scroll progress through the sticky track
  useEffect(() => {
    const stickyTopOffset = 60;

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

    const stickyTopOffset = 60;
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

  const activeProject = projects[activeNearestIndex];
  const cardWidth = stageWidth < 480 ? Math.min(248, stageWidth - 88) : stageWidth < 640 ? 290 : stageWidth < 1024 ? 390 : 450;

  // Shorter smooth track height so users glide through without feeling stuck/buffering
  const trackHeightStyle =
    projects.length > 1
      ? { minHeight: `${Math.max(170, projects.length * 52)}vh` }
      : undefined;

  return (
    <div ref={trackRef} style={trackHeightStyle} className="relative w-full">
      {/* Sticky Viewport Stage */}
      <div
        className={`${
          projects.length > 1 ? 'sticky top-14 sm:top-16 min-h-[520px] sm:min-h-[600px] h-[calc(100vh-3.75rem)]' : 'py-6'
        } flex flex-col justify-between py-3 sm:py-5`}
      >
        {/* Top Row: Category Filter Tabs + Orbit Progress Telemetry */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-30">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 sm:flex-wrap">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => {
                  onSelectCategory(cat.id);
                  soundEffects.playWebThwip();
                }}
                className={`px-2.5 sm:px-3.5 py-1.5 sm:py-2 rounded-lg sm:rounded-xl text-[10px] sm:text-xs font-mono font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-gradient-to-r from-red-600 to-blue-600 text-white font-bold shadow-md shadow-red-950/60'
                    : 'bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {projects.length > 0 && (
            <div className="flex items-center gap-2 text-[10px] sm:text-xs font-mono text-zinc-300 bg-zinc-950/85 border border-zinc-800 px-2.5 sm:px-3.5 py-1.5 rounded-lg sm:rounded-xl self-start sm:self-auto shrink-0">
              <Compass className="w-3.5 h-3.5 text-red-400" />
              <span className="tabular-nums font-bold text-white">
                {String(activeNearestIndex + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}
              </span>
              <span aria-hidden="true" className="text-zinc-600">·</span>
              <span className="text-zinc-400 truncate max-w-[140px] sm:max-w-[220px]">
                {activeProject?.title}
              </span>
            </div>
          )}
        </div>

        {/* Center 3D Orbital Stage */}
        <div
          ref={stageRef}
          className="relative flex-1 w-full flex items-center justify-center my-1 select-none"
          style={{ perspective: '1300px' }}
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'ArrowRight') {
              scrollToProject(activeNearestIndex + 1);
            } else if (e.key === 'ArrowLeft') {
              scrollToProject(activeNearestIndex - 1);
            }
          }}
        >
          {/* Tilted Spider-Verse Orbital Track */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ transform: 'perspective(1000px) rotateX(68deg) translateY(20px)' }}
          >
            <div
              ref={ringRef}
              className="w-[300px] sm:w-[660px] lg:w-[840px] h-[300px] sm:h-[660px] lg:h-[840px] rounded-full border border-dashed border-red-500/35 will-change-transform flex items-center justify-center relative"
            >
              <div className="absolute -top-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-red-500" />
              <div className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-blue-500" />
              <div className="w-[72%] h-[72%] rounded-full border border-blue-500/25 flex items-center justify-center">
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
            <div className="relative w-full h-[300px] sm:h-[390px] lg:h-[420px] flex items-center justify-center">
              {projects.map((project, idx) => {
                const isFront = idx === activeNearestIndex;
                return (
                  <article
                    key={project.id}
                    ref={(el) => {
                      cardRefs.current[idx] = el;
                    }}
                    onClick={() => {
                      if (isFront) {
                        onInspectProject(project);
                      } else {
                        scrollToProject(idx);
                      }
                    }}
                    style={{
                      width: `${cardWidth}px`,
                      transformOrigin: 'center center',
                      willChange: 'transform, opacity',
                    }}
                    className={`absolute cursor-pointer rounded-2xl overflow-hidden flex flex-col bg-zinc-950/95 border shadow-2xl ${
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
                        loading="lazy"
                        decoding="async"
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          e.currentTarget.style.display = 'none';
                        }}
                      />

                      <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-black/15 flex flex-col justify-between p-2.5 sm:p-4">
                        <div className="flex items-center justify-between text-[9px] sm:text-[11px] font-mono">
                          <span className="text-zinc-200 bg-black/65 px-2 py-0.5 rounded-md border border-white/10">
                            Orbit {String(idx + 1).padStart(2, '0')}
                          </span>
                          {isFront ? (
                            <span className="flex items-center gap-1 bg-red-600/90 px-2 py-0.5 rounded-md text-white font-semibold">
                              <Eye className="w-3 h-3" />
                              Inspect
                            </span>
                          ) : (
                            <span className="bg-black/60 px-2 py-0.5 rounded-md text-zinc-300 border border-white/10">
                              Focus
                            </span>
                          )}
                        </div>

                        <div>
                          <div className="text-[9px] sm:text-[11px] font-mono text-red-400 font-semibold truncate">
                            {project.subtitle}
                          </div>
                          <h3 className="text-sm sm:text-lg lg:text-xl font-black text-white leading-tight truncate">
                            {project.title}
                          </h3>
                        </div>
                      </div>
                    </div>

                    {/* Compact Metadata Footer */}
                    <div className="p-2.5 sm:p-4 flex flex-col gap-1.5 sm:gap-2.5 bg-zinc-950">
                      <div className="text-[10px] sm:text-xs text-zinc-300 truncate">
                        {project.companyType}
                      </div>

                      <div className="text-[9px] sm:text-[11px] text-emerald-300 bg-emerald-950/30 border border-emerald-900/40 rounded-lg px-2 py-1 truncate font-mono">
                        {project.results}
                      </div>

                      <div className="flex items-center justify-between gap-2 pt-1.5 sm:pt-2 border-t border-zinc-800/80 text-[10px] sm:text-[11px]">
                        <div className="flex items-center gap-1 text-zinc-400 font-mono truncate">
                          {project.techStack.slice(0, 2).map((tech, tIdx) => (
                            <React.Fragment key={tIdx}>
                              {tIdx > 0 && <span aria-hidden="true">·</span>}
                              <span>{tech}</span>
                            </React.Fragment>
                          ))}
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          {project.liveUrl && isFront && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="text-zinc-300 hover:text-white"
                              title="Open Live Site"
                            >
                              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5" />
                            </a>
                          )}
                          <span className="font-semibold text-red-400 whitespace-nowrap">
                            {isFront ? 'Case →' : 'Orbit →'}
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
          <div className="flex flex-row items-center justify-between gap-2 z-30 pt-1 sm:pt-2">
            <div className="flex items-center gap-1.5 bg-zinc-950/90 border border-zinc-800 p-1 rounded-xl sm:rounded-2xl">
              <button
                onClick={() =>
                  scrollToProject(activeNearestIndex > 0 ? activeNearestIndex - 1 : projects.length - 1)
                }
                disabled={projects.length <= 1}
                aria-label="Previous project in orbit"
                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-200 transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>

              <div className="flex items-center gap-1 px-1">
                {projects.map((p, idx) => {
                  const isActive = idx === activeNearestIndex;
                  return (
                    <button
                      key={p.id}
                      onClick={() => scrollToProject(idx)}
                      aria-label={`Orbit to ${p.title}`}
                      className={`h-2 rounded-full transition-all duration-200 cursor-pointer ${
                        isActive
                          ? 'w-6 sm:w-8 bg-gradient-to-r from-red-500 to-blue-500'
                          : 'w-2 bg-zinc-700 hover:bg-zinc-500'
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
                className="p-1.5 sm:p-2 rounded-lg sm:rounded-xl bg-zinc-900 hover:bg-zinc-800 disabled:opacity-40 text-zinc-200 transition-colors cursor-pointer"
              >
                <ChevronRight className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              </button>
            </div>

            <div className="flex items-center gap-2">
              {projects.length > 1 && activeNearestIndex < projects.length - 1 && (
                <div className="hidden md:flex items-center gap-1.5 text-xs font-mono text-zinc-400">
                  <ArrowDown className="w-3.5 h-3.5 text-red-400 animate-bounce" />
                  <span>Scroll to orbit</span>
                </div>
              )}

              {activeProject && (
                <button
                  onClick={() => onInspectProject(activeProject)}
                  className="px-2.5 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl bg-red-600 hover:bg-red-500 text-white text-[10px] sm:text-xs font-bold transition-colors shadow-md shadow-red-950/60 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span className="sm:hidden">Open Case →</span>
                  <span className="hidden sm:inline">Open {activeProject.title} Case Study →</span>
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
