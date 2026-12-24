import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, Sliders, Film, RotateCcw, Compass } from 'lucide-react';

interface ParallaxBackgroundProps {
  activeHeroColor: string;
  onOpenCinemaVideo?: () => void;
}

export const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({
  activeHeroColor,
  onOpenCinemaVideo
}) => {
  // Background video controls — Capacity ratio from 12% to 100% (default 45% for rich visibility)
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(true);
  const [videoCapacity, setVideoCapacity] = useState<number>(45);
  const [showSliderPanel, setShowSliderPanel] = useState<boolean>(false);

  // Video orientation state: default 0deg (Straight look using upright landscape video)
  const [rotationDegrees, setRotationDegrees] = useState<number>(0);

  const handleCycleRotation = () => {
    setRotationDegrees((prev) => (prev + 90) % 360);
  };

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const gridRef = useRef<HTMLDivElement | null>(null);

  // Mutable refs so scroll/mouse/color NEVER trigger React re-renders or canvas resets!
  const scrollYRef = useRef<number>(0);
  const mouseRef = useRef<{ x: number; y: number }>({ x: 0, y: 0 });
  const colorRef = useRef<string>(activeHeroColor);

  useEffect(() => {
    colorRef.current = activeHeroColor;
    if (progressBarRef.current) {
      progressBarRef.current.style.backgroundColor = activeHeroColor;
      progressBarRef.current.style.boxShadow = `0 0 8px ${activeHeroColor}`;
    }
  }, [activeHeroColor]);

  const opacityRatio = Math.max(0.12, Math.min(1.0, videoCapacity / 100));
  const scrimOpacity = Math.max(0.35, 0.95 - opacityRatio * 0.45);

  // Direct DOM scroll & mouse tracking (zero React re-renders on scroll!)
  useEffect(() => {
    let ticking = false;
    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);

    const updateMaxScroll = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    };

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          scrollYRef.current = currentY;
          const ratio = Math.max(0, Math.min(1, currentY / cachedMaxScroll));
          if (progressBarRef.current) {
            progressBarRef.current.style.transform = `scaleX(${ratio})`;
          }
          if (gridRef.current) {
            gridRef.current.style.transform = `translate3d(0, ${(-(currentY * 0.05) % 32).toFixed(1)}px, 0)`;
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth - 0.5) * 32;
      mouseRef.current.y = (e.clientY / window.innerHeight - 0.5) * 32;
    };

    updateMaxScroll();
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', updateMaxScroll, { passive: true });
    // Skip mouse tracking overhead on touch-only mobile devices
    const hasFinePointer = window.matchMedia('(pointer: fine)').matches;
    if (hasFinePointer) {
      window.addEventListener('mousemove', handleMouseMove, { passive: true });
    }

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', updateMaxScroll);
      if (hasFinePointer) {
        window.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  // Background video playback synchronization
  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (isVideoPlaying) {
      const playPromise = video.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          video.muted = true;
          video.play().catch(() => {});
        });
      }
    } else {
      video.pause();
    }
  }, [isVideoPlaying]);

  // Single-init canvas starfield (no tear-down on scroll, no expensive shadowBlur, pauses when hidden)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let animId = 0;
    let isRunning = true;
    let isMobile = window.innerWidth < 768;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const starCount = isMobile ? 26 : 42;
    const stars: { x: number; y: number; size: number; baseAlpha: number; speed: number; plane: number }[] = [];
    for (let i = 0; i < starCount; i++) {
      const plane = i % 5 === 0 ? 3 : i % 2 === 0 ? 2 : 1;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: plane === 3 ? 2 : plane === 2 ? 1.4 : 1,
        baseAlpha: Math.random() * 0.38 + 0.16,
        speed: plane * 0.14,
        plane
      });
    }

    let lastDraw = 0;
    const frameInterval = isMobile ? 50 : 33; // ~20fps mobile / ~30fps desktop for ultra-smooth page scrolling

    const render = (now: number) => {
      if (!isRunning) return;
      animId = requestAnimationFrame(render);
      if (document.hidden || now - lastDraw < frameInterval) return;
      lastDraw = now;

      ctx.clearRect(0, 0, width, height);

      const mx = mouseRef.current.x;
      const my = mouseRef.current.y;
      const sy = scrollYRef.current;
      const heroColor = colorRef.current;

      // Soft hero aura radial glow
      const gradient = ctx.createRadialGradient(
        width / 2 + mx,
        height * 0.4 + my,
        40,
        width / 2,
        height * 0.4,
        width * 0.55
      );
      gradient.addColorStop(0, `${heroColor}1c`);
      gradient.addColorStop(0.5, 'rgba(15, 23, 42, 0.04)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Render crisp parallax stars without GPU-stalling shadowBlur
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const yOffset = (sy * s.speed) % height;
        const currentY = (s.y - yOffset + height) % height;
        const currentX = (s.x + mx * (s.plane * 0.18) + width) % width;

        ctx.fillStyle = s.plane === 3 ? `${heroColor}cc` : `rgba(255,255,255,${s.baseAlpha})`;
        ctx.fillRect(currentX, currentY, s.size, s.size);
      }
    };

    animId = requestAnimationFrame(render);

    const handleResize = () => {
      isMobile = window.innerWidth < 768;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      isRunning = false;
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <>
      {/* Top Scroll Progress Indicator (GPU scaleX transform, zero layout reflow) */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-black/40 pointer-events-none">
        <div
          ref={progressBarRef}
          className="h-full w-full origin-left will-change-transform"
          style={{
            transform: 'scaleX(0)',
            backgroundColor: activeHeroColor,
            boxShadow: `0 0 8px ${activeHeroColor}`
          }}
        />
      </div>

      {/* FIXED MARVEL AVENGERS BACKGROUND VIDEO LAYER WITH GPU PROMOTION */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden contain-strict">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          preload="metadata"
          className="w-full h-full object-cover select-none will-change-transform"
          style={{
            opacity: opacityRatio,
            transform:
              rotationDegrees === 0
                ? 'translateZ(0) scale(1.04)'
                : `translateZ(0) rotate(${rotationDegrees}deg) scale(${rotationDegrees % 180 !== 0 ? 1.75 : 1.04})`,
            transformOrigin: 'center center'
          }}
        >
          <source src="/assets/aistudio/avenger_straight.mp4" type="video/mp4" />
          <source src="/public/assets/aistudio/avenger_straight.mp4" type="video/mp4" />
          <source src="/assets/aistudio/avenger_19061044.mp4" type="video/mp4" />
          <source src="/public/assets/aistudio/avenger_19061044.mp4" type="video/mp4" />
        </video>

        {/* Dynamic Scrim that adapts to keep typography clear */}
        <div
          className="absolute inset-0 bg-[#090b10] transition-opacity duration-300"
          style={{ opacity: scrimOpacity }}
        />

        {/* Lightweight Superhero Tint Overlay */}
        <div
          className="absolute inset-0 transition-colors duration-700 opacity-15"
          style={{ backgroundColor: activeHeroColor }}
        />
      </div>

      {/* Fixed background canvas particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-60"
      />

      {/* Floating HUD parallax grid element (direct DOM translate3d) */}
      <div
        ref={gridRef}
        className="fixed inset-0 pointer-events-none z-0 hud-grid opacity-20 will-change-transform"
      />

      {/* AMBIENT HUD VIDEO CONTROLS WIDGET — COMPACT & MOBILE-SAFE */}
      <div className="fixed bottom-2.5 left-2 right-2 sm:right-auto sm:bottom-5 sm:left-5 z-40">
        <div className="p-1.5 sm:p-2 rounded-xl sm:rounded-2xl bg-zinc-950/92 backdrop-blur-md border border-zinc-800 shadow-xl flex flex-col gap-1.5 max-w-full">
          <div className="flex items-center justify-between sm:justify-start gap-1.5 sm:gap-2 flex-nowrap overflow-x-auto">
            {/* Play/Pause background video */}
            <button
              onClick={() => setIsVideoPlaying(!isVideoPlaying)}
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors shrink-0 cursor-pointer"
              title={isVideoPlaying ? 'Pause Video' : 'Resume Video'}
            >
              {isVideoPlaying ? <Pause className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-red-400" /> : <Play className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-emerald-400" />}
            </button>

            <div className="h-4 w-[1px] bg-zinc-800 shrink-0" />

            {/* Straight Look / Rotate Orientation Button */}
            <button
              onClick={handleCycleRotation}
              className={`flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-lg text-[10px] sm:text-[11px] font-mono font-bold border transition-colors shrink-0 whitespace-nowrap cursor-pointer ${
                rotationDegrees === 0
                  ? 'bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border-emerald-500/40'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-amber-400 border-amber-500/40'
              }`}
              title="Click to Rotate Video Orientation"
            >
              <RotateCcw className="w-3 h-3 text-cyan-400" />
              <span className="hidden xs:inline sm:inline">{rotationDegrees === 0 ? 'STRAIGHT' : `${rotationDegrees}°`}</span>
            </button>

            <div className="h-4 w-[1px] bg-zinc-800 shrink-0" />

            {/* Capacity Toggle / Quick Value */}
            <button
              onClick={() => setShowSliderPanel(!showSliderPanel)}
              className="flex items-center gap-1 px-1.5 sm:px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-[10px] sm:text-[11px] font-mono font-bold text-zinc-200 border border-zinc-800 hover:border-red-500/50 transition-colors shrink-0 whitespace-nowrap cursor-pointer"
              title="Adjust Background Video Capacity (12% to 100%) & Orientation"
            >
              <Sliders className="w-3 h-3 text-red-400" />
              <span>{videoCapacity}%</span>
            </button>

            {/* Quick Presets (tablet/desktop) */}
            <div className="hidden md:flex items-center gap-1 text-[10px] font-mono shrink-0">
              {[25, 50, 75, 100].map((val) => (
                <button
                  key={val}
                  onClick={() => setVideoCapacity(val)}
                  className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                    videoCapacity === val
                      ? 'bg-red-600 text-white font-bold'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                >
                  {val}%
                </button>
              ))}
            </div>

            {/* Fullscreen Video Cinema Reel Trigger */}
            {onOpenCinemaVideo && (
              <>
                <div className="h-4 w-[1px] bg-zinc-800 shrink-0" />
                <button
                  onClick={onOpenCinemaVideo}
                  className="flex items-center gap-1 px-2 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[10px] font-mono font-bold transition-colors shrink-0 whitespace-nowrap cursor-pointer"
                  title="Watch Full Cinematic Video with Audio"
                >
                  <Film className="w-3 h-3" />
                  <span>Reel</span>
                </button>
              </>
            )}
          </div>

          {/* Expandable Granular Slider */}
          {showSliderPanel && (
            <div className="pt-2 pb-1 border-t border-zinc-800/80 flex flex-col gap-2">
              <div className="flex flex-col gap-1">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>VIDEO CAPACITY:</span>
                  <span className="text-white font-bold">{videoCapacity}%</span>
                </div>
                <input
                  type="range"
                  min="12"
                  max="100"
                  step="1"
                  value={videoCapacity}
                  onChange={(e) => setVideoCapacity(Number(e.target.value))}
                  className="w-full accent-red-500 h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
                />
              </div>

              <div className="pt-1.5 border-t border-zinc-900 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                  <Compass className="w-3 h-3 text-cyan-400" />
                  <span>ANGLE:</span>
                </span>
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  <button
                    onClick={() => setRotationDegrees(0)}
                    className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                      rotationDegrees === 0 ? 'bg-emerald-600 text-white font-bold' : 'bg-zinc-900 text-zinc-400'
                    }`}
                  >
                    0°
                  </button>
                  {[90, 180, 270].map((deg) => (
                    <button
                      key={deg}
                      onClick={() => setRotationDegrees(deg)}
                      className={`px-1.5 py-0.5 rounded transition-colors cursor-pointer ${
                        rotationDegrees === deg ? 'bg-amber-600 text-white font-bold' : 'bg-zinc-900 text-zinc-400'
                      }`}
                    >
                      {deg}°
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
};
