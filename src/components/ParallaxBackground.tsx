import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, Sliders, Film, Eye, Sparkles, Volume2, VolumeX, Maximize2, RotateCcw, Compass } from 'lucide-react';

interface ParallaxBackgroundProps {
  activeHeroColor: string;
  onOpenCinemaVideo?: () => void;
}

export const ParallaxBackground: React.FC<ParallaxBackgroundProps> = ({
  activeHeroColor,
  onOpenCinemaVideo
}) => {
  const [scrollY, setScrollY] = useState<number>(0);
  const [scrollProgress, setScrollProgress] = useState<number>(0);
  const [mousePos, setMousePos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  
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

  const opacityRatio = Math.max(0.12, Math.min(1.0, videoCapacity / 100));

  // Scrim opacity adapts inversely: lower scrim when capacity is high so the video is super vivid!
  const scrimOpacity = Math.max(0.35, 0.95 - (opacityRatio * 0.45));

  // Window scroll & mouse tracker
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const currentY = window.scrollY;
          const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
          setScrollY(currentY);
          setScrollProgress(maxScroll > 0 ? (currentY / maxScroll) * 100 : 0);
          ticking = false;
        });
        ticking = true;
      }
    };

    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 40,
        y: (e.clientY / window.innerHeight - 0.5) * 40
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mousemove', handleMouseMove);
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

  // Canvas particle starfield with parallax scroll shift
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const stars: { x: number; y: number; size: number; baseAlpha: number; speed: number; plane: number }[] = [];
    for (let i = 0; i < 65; i++) {
      const plane = Math.random() < 0.5 ? 1 : Math.random() < 0.8 ? 2 : 3;
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        size: plane === 3 ? 2 : plane === 2 ? 1.5 : 1,
        baseAlpha: Math.random() * 0.4 + 0.15,
        speed: plane * 0.15,
        plane
      });
    }

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      // Hero aura radial glow
      const gradient = ctx.createRadialGradient(
        width / 2 + mousePos.x,
        height * 0.4 + mousePos.y,
        50,
        width / 2,
        height * 0.4,
        width * 0.6
      );
      gradient.addColorStop(0, `${activeHeroColor}20`);
      gradient.addColorStop(0.5, 'rgba(15, 23, 42, 0.05)');
      gradient.addColorStop(1, 'transparent');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      // Render parallax stars
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const yOffset = (scrollY * s.speed) % height;
        const currentY = (s.y - yOffset + height) % height;
        const currentX = (s.x + mousePos.x * (s.plane * 0.2) + width) % width;

        ctx.beginPath();
        ctx.arc(currentX, currentY, s.size, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(255, 255, 255, ${s.baseAlpha})`;
        ctx.shadowBlur = s.plane === 3 ? 6 : 2;
        ctx.shadowColor = activeHeroColor;
        ctx.fill();
        ctx.shadowBlur = 0;
      }

      animId = requestAnimationFrame(render);
    };

    render();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, [scrollY, mousePos, activeHeroColor]);

  return (
    <>
      {/* Top Scroll Progress Indicator (Super-Soldier Arc Beam) */}
      <div className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-black/40">
        <div
          className="h-full transition-all duration-150 ease-out shadow-sm"
          style={{
            width: `${scrollProgress}%`,
            backgroundColor: activeHeroColor,
            boxShadow: `0 0 10px ${activeHeroColor}`
          }}
        />
      </div>

      {/* FIXED MARVEL AVENGERS BACKGROUND VIDEO LAYER WITH DYNAMIC CAPACITY RATIO */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <video
          ref={videoRef}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover transition-all duration-700 select-none"
          style={{
            opacity: opacityRatio,
            filter: 'contrast(1.2) brightness(0.95) saturate(1.2)',
            transform: rotationDegrees === 0
              ? 'scale(1.05)'
              : `rotate(${rotationDegrees}deg) scale(${rotationDegrees % 180 !== 0 ? 1.75 : 1.05})`,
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
          className="absolute inset-0 bg-[#090b10] transition-opacity duration-500"
          style={{ opacity: scrimOpacity }}
        />

        {/* Superhero Tint Glow Overlay */}
        <div
          className="absolute inset-0 transition-colors duration-1000 mix-blend-color opacity-25"
          style={{ backgroundColor: activeHeroColor }}
        />
      </div>

      {/* Fixed background canvas particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0 opacity-60"
      />

      {/* Floating HUD parallax grid element */}
      <div
        className="fixed inset-0 pointer-events-none z-0 hud-grid opacity-20"
        style={{
          transform: `translateY(${-(scrollY * 0.05) % 32}px)`
        }}
      />

      {/* AMBIENT HUD VIDEO CONTROLS WIDGET WITH 12% TO 100% CAPACITY CONTROLLER */}
      <div className="fixed bottom-6 left-4 sm:left-6 z-40">
        <div className="p-2 sm:p-2.5 rounded-2xl bg-zinc-950/95 backdrop-blur-xl border border-zinc-800 shadow-2xl flex flex-col gap-2">
          <div className="flex items-center gap-2">
            {/* Play/Pause background video */}
            <button
              onClick={() => setIsVideoPlaying(!isVideoPlaying)}
              className="p-1.5 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white transition-colors"
              title={isVideoPlaying ? "Pause Video" : "Resume Video"}
            >
              {isVideoPlaying ? <Pause className="w-3.5 h-3.5 text-red-400" /> : <Play className="w-3.5 h-3.5 text-emerald-400" />}
            </button>

            <div className="h-4 w-[1px] bg-zinc-800" />

            {/* Straight Look / Rotate Orientation Button */}
            <button
              onClick={handleCycleRotation}
              className={`flex items-center gap-1.5 px-2 py-1 rounded-lg text-[11px] font-mono font-bold border transition-colors ${
                rotationDegrees === 0
                  ? 'bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border-emerald-500/40 hover:border-emerald-400'
                  : 'bg-zinc-900 hover:bg-zinc-800 text-amber-400 border-amber-500/40 hover:border-amber-400'
              }`}
              title="Click to Rotate Video Orientation (Current: Straight 0°)"
            >
              <RotateCcw className="w-3 h-3 text-cyan-400" />
              <span>{rotationDegrees === 0 ? 'STRAIGHT LOOK' : `ROTATED ${rotationDegrees}°`}</span>
            </button>

            <div className="h-4 w-[1px] bg-zinc-800" />

            {/* Capacity Toggle / Quick Value */}
            <button
              onClick={() => setShowSliderPanel(!showSliderPanel)}
              className="flex items-center gap-1.5 px-2 py-1 rounded-lg bg-zinc-900 hover:bg-zinc-800 text-[11px] font-mono font-bold text-zinc-200 border border-zinc-800 hover:border-red-500/50 transition-colors"
              title="Click to adjust Background Video Capacity (12% to 100%) & Orientation"
            >
              <Sliders className="w-3 h-3 text-red-400" />
              <span>CAPACITY: {videoCapacity}%</span>
            </button>

            {/* Quick Presets */}
            <div className="hidden sm:flex items-center gap-1 text-[10px] font-mono">
              {[25, 50, 75, 100].map((val) => (
                <button
                  key={val}
                  onClick={() => setVideoCapacity(val)}
                  className={`px-1.5 py-0.5 rounded transition-colors ${
                    videoCapacity === val
                      ? 'bg-red-600 text-white font-bold'
                      : 'text-zinc-400 hover:text-zinc-200 bg-zinc-900'
                  }`}
                  title={`Set Capacity to ${val}%`}
                >
                  {val}%
                </button>
              ))}
            </div>

            {/* Fullscreen Video Cinema Reel Trigger */}
            {onOpenCinemaVideo && (
              <>
                <div className="h-4 w-[1px] bg-zinc-800" />
                <button
                  onClick={onOpenCinemaVideo}
                  className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-red-600 hover:bg-red-500 text-white text-[10px] font-mono font-bold transition-all shadow-md shadow-red-950"
                  title="Watch Full Cinematic Video with Audio"
                >
                  <Film className="w-3 h-3" />
                  <span className="hidden sm:inline">Cinema Reel</span>
                </button>
              </>
            )}
          </div>

          {/* Expandable Granular Slider from 12% to 100% and Orientation presets */}
          {showSliderPanel && (
            <div className="pt-2 pb-1 border-t border-zinc-800/80 flex flex-col gap-2.5 animate-in fade-in duration-150">
              <div className="flex flex-col gap-1.5">
                <div className="flex items-center justify-between text-[10px] font-mono text-zinc-400">
                  <span>VIDEO CAPACITY RATIO:</span>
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
                <div className="flex justify-between text-[9px] font-mono text-zinc-500">
                  <span>12% (Subtle)</span>
                  <span>50% (Vivid)</span>
                  <span>100% (Maximum Video)</span>
                </div>
              </div>

              {/* Video Orientation Quick Selector */}
              <div className="pt-2 border-t border-zinc-900 flex items-center justify-between gap-2">
                <span className="text-[10px] font-mono text-zinc-400 flex items-center gap-1">
                  <Compass className="w-3 h-3 text-cyan-400" />
                  <span>ORIENTATION:</span>
                </span>
                <div className="flex items-center gap-1 text-[10px] font-mono">
                  <button
                    onClick={() => setRotationDegrees(0)}
                    className={`px-2 py-0.5 rounded transition-colors ${
                      rotationDegrees === 0
                        ? 'bg-emerald-600 text-white font-bold'
                        : 'bg-zinc-900 text-zinc-400 hover:text-white'
                    }`}
                  >
                    Straight (0°)
                  </button>
                  {[90, 180, 270].map((deg) => (
                    <button
                      key={deg}
                      onClick={() => setRotationDegrees(deg)}
                      className={`px-1.5 py-0.5 rounded transition-colors ${
                        rotationDegrees === deg
                          ? 'bg-amber-600 text-white font-bold'
                          : 'bg-zinc-900 text-zinc-400 hover:text-white'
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
