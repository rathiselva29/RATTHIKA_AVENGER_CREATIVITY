import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, Terminal, Code2, Sparkles, Monitor, Cpu } from 'lucide-react';
import { soundEffects } from '../utils/audio';

export const SpiderManCornerWeb: React.FC = () => {
  return (
    <div className="absolute top-0 right-0 w-44 h-44 pointer-events-none z-10 overflow-hidden opacity-40">
      <svg viewBox="0 0 100 100" className="w-full h-full text-red-500 fill-none stroke-current" strokeWidth="0.8">
        {/* Radial web spokes */}
        <line x1="100" y1="0" x2="0" y2="100" />
        <line x1="100" y1="0" x2="25" y2="100" />
        <line x1="100" y1="0" x2="55" y2="100" />
        <line x1="100" y1="0" x2="0" y2="70" />
        <line x1="100" y1="0" x2="0" y2="35" />
        <line x1="100" y1="0" x2="0" y2="0" />
        {/* Connecting web arcs */}
        <path d="M 85,0 Q 88,12 100,15" />
        <path d="M 70,0 Q 75,25 100,30" />
        <path d="M 50,0 Q 60,45 100,50" />
        <path d="M 30,0 Q 45,65 100,70" />
        <path d="M 10,0 Q 30,85 100,90" />
        <path d="M 0,15 Q 20,95 85,100" />
        <path d="M 0,35 Q 15,90 60,100" />
        <path d="M 0,60 Q 10,85 35,100" />
      </svg>
    </div>
  );
};

export const SpiderManFacePeeking: React.FC = () => {
  const [isWinking, setIsWinking] = useState<boolean>(false);

  const handleClick = () => {
    soundEffects.playWebThwip();
    setIsWinking(true);
    setTimeout(() => setIsWinking(false), 900);
  };

  return (
    <div
      onClick={handleClick}
      className="absolute -top-10 right-4 sm:right-12 z-20 cursor-pointer group transition-transform hover:-translate-y-2 select-none"
      title="Hey there! Click Spider-Man for a web-thwip!"
    >
      {/* Spider-Man hanging upside down on a web strand */}
      <div className="flex flex-col items-center">
        {/* Web line */}
        <div className="w-[1.5px] h-10 bg-gradient-to-b from-white/80 to-red-400 group-hover:scale-y-110 transition-transform origin-top" />

        {/* Mask Head */}
        <div className="relative w-16 h-20 sm:w-20 sm:h-24 bg-gradient-to-b from-red-600 via-red-700 to-red-900 rounded-[50%_50%_45%_45%] border-2 border-red-500 shadow-xl shadow-red-950/80 p-1 flex items-center justify-center transform -rotate-6 group-hover:rotate-0 transition-transform duration-300">
          {/* Webbing Lines on Mask */}
          <svg viewBox="0 0 100 120" className="absolute inset-0 w-full h-full stroke-black/50 fill-none" strokeWidth="1.2">
            <line x1="50" y1="0" x2="50" y2="120" />
            <line x1="0" y1="60" x2="100" y2="60" />
            <line x1="15" y1="20" x2="85" y2="100" />
            <line x1="85" y1="20" x2="15" y2="100" />
            <circle cx="50" cy="60" r="15" />
            <circle cx="50" cy="60" r="30" />
            <circle cx="50" cy="60" r="45" />
          </svg>

          {/* Spider Eyes */}
          <div className="relative z-10 w-full flex justify-between px-2.5 sm:px-3 pt-2">
            {/* Left Eye */}
            <div
              className={`w-4 h-6 sm:w-5 sm:h-7 bg-white rounded-[2px_14px_2px_14px] border-2 border-black shadow-md shadow-cyan-300/40 transform -rotate-12 transition-all duration-200 ${
                isWinking ? 'scale-y-20' : 'group-hover:scale-105'
              }`}
            />
            {/* Right Eye */}
            <div
              className={`w-4 h-6 sm:w-5 sm:h-7 bg-white rounded-[14px_2px_14px_2px] border-2 border-black shadow-md shadow-cyan-300/40 transform rotate-12 transition-all duration-200 ${
                isWinking ? 'scale-y-95' : 'group-hover:scale-105'
              }`}
            />
          </div>

          {/* Speech bubble indicator */}
          <div className="absolute -bottom-6 bg-red-600 text-white text-[9px] font-mono font-bold px-1.5 py-0.5 rounded shadow opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
            THWIP! 🕸️
          </div>
        </div>
      </div>
    </div>
  );
};

export const SpiderManFullWidthSwinger: React.FC = () => {
  return (
    <div className="relative w-full h-24 overflow-hidden pointer-events-none mb-2 z-20">
      {/* Spider-Man swinging from one side across to the other */}
      <div className="absolute top-0 animate-swing-across pointer-events-auto cursor-pointer" onClick={() => soundEffects.playWebThwip()}>
        {/* Taut Web Line */}
        <div className="w-[1.5px] h-14 bg-gradient-to-b from-white/90 via-red-300 to-red-500 shadow-[0_0_8px_#38bdf8] origin-top transform -rotate-12" />

        {/* Swinging Spider-Man Silhouette Figure */}
        <div className="relative -ml-4 flex flex-col items-center group/spidey">
          {/* Head with luminous white eyes */}
          <div className="w-6 h-7 bg-red-600 rounded-[50%_50%_45%_45%] border border-red-400 shadow-lg shadow-red-950 flex items-center justify-center">
            <div className="flex gap-1 pt-0.5">
              <div className="w-1.5 h-2 bg-white rounded-xs transform -rotate-12" />
              <div className="w-1.5 h-2 bg-white rounded-xs transform rotate-12" />
            </div>
          </div>
          {/* Torso & dynamic web-slinging legs */}
          <div className="w-8 h-8 bg-gradient-to-b from-blue-700 via-red-600 to-blue-800 rounded-b-lg border-t border-red-400 flex justify-between px-1 -mt-0.5">
            <div className="w-2 h-6 bg-red-600 rounded-full transform -rotate-45" />
            <div className="w-2 h-6 bg-red-600 rounded-full transform rotate-45" />
          </div>
          {/* Web thwip badge on hover */}
          <span className="text-[9px] font-mono text-cyan-300 font-bold bg-black/80 px-1 rounded border border-cyan-400/50 mt-1 whitespace-nowrap">
            SWING! 🕸️
          </span>
        </div>
      </div>
    </div>
  );
};

export const SpiderManSwingingBanner: React.FC = () => {
  return (
    <div className="relative w-full h-12 overflow-hidden pointer-events-none mb-4">
      {/* Swinging pendulum animation */}
      <div
        className="absolute top-0 left-1/4 animate-bounce flex items-center gap-2"
        style={{ animationDuration: '3.5s' }}
      >
        <span className="text-xs font-mono text-red-400 font-bold tracking-widest bg-zinc-950/80 px-2.5 py-1 rounded border border-red-900/50">
          🕸️ SPIDER-VERSE DEV ENGINE // 100% RESPONSIVE CODE
        </span>
      </div>
    </div>
  );
};

export const SpiderManLaptopAnimation: React.FC = () => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [codeIndex, setCodeIndex] = useState<number>(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const codeSnippets = [
    "const web = new SpiderWebEngine();",
    "await web.shoot({ target: 'React 19', accuracy: '100%' });",
    "if (bugDetected) { web.trap(bug); fixWithTypeScript(); }",
    "export default function HeroicApp() { return <MarvelMagic />; }",
    "deployToCloud({ speed: 'SubSecond', pwa: true });"
  ];

  // Code typing effect
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setCodeIndex((prev) => (prev + 1) % codeSnippets.length);
    }, 2400);
    return () => clearInterval(interval);
  }, [isPlaying]);

  // Canvas animated background for the laptop scene (pauses off-screen, no shadowBlur)
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animId = 0;
    let inView = false;
    let width = (canvas.width = canvas.parentElement?.clientWidth || 600);
    let height = (canvas.height = canvas.parentElement?.clientHeight || 240);

    const particles: { x: number; y: number; vx: number; vy: number; color: string; size: number }[] = [];
    for (let i = 0; i < 24; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 1.1,
        vy: (Math.random() - 0.5) * 1.1,
        color: Math.random() > 0.5 ? '#EF4444' : '#3B82F6',
        size: Math.random() * 2 + 1
      });
    }

    let lastFrame = 0;
    const render = (now: number) => {
      if (!inView) return;
      animId = requestAnimationFrame(render);
      if (now - lastFrame < 40) return;
      lastFrame = now;

      ctx.fillStyle = 'rgba(9, 11, 16, 0.35)';
      ctx.fillRect(0, 0, width, height);

      // Night city skyline silhouette
      ctx.fillStyle = '#0f172a';
      const buildingWidth = 35;
      for (let x = 0; x < width; x += buildingWidth + 6) {
        const bHeight = 38 + ((x * 13) % 64);
        ctx.fillRect(x, height - bHeight, buildingWidth, bHeight);

        ctx.fillStyle = '#38bdf8';
        for (let wy = height - bHeight + 6; wy < height - 6; wy += 12) {
          if ((x + wy) % 5 === 0) {
            ctx.fillRect(x + 5, wy, 4, 6);
          }
        }
        ctx.fillStyle = '#0f172a';
      }

      // Lightweight particles without expensive shadowBlur
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size * 1.4, p.size * 1.4);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries[0]?.isIntersecting ?? false;
        if (visible && !inView) {
          inView = true;
          animId = requestAnimationFrame(render);
        } else if (!visible && inView) {
          inView = false;
          cancelAnimationFrame(animId);
        }
      },
      { threshold: 0.05 }
    );
    observer.observe(canvas);

    const handleResize = () => {
      if (!canvas.parentElement) return;
      width = canvas.width = canvas.parentElement.clientWidth;
      height = canvas.height = canvas.parentElement.clientHeight;
    };
    window.addEventListener('resize', handleResize, { passive: true });

    return () => {
      inView = false;
      observer.disconnect();
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="relative w-full rounded-2xl bg-zinc-950 border-2 border-red-900/50 overflow-hidden shadow-2xl mb-6 sm:mb-8 group">
      {/* Background canvas night scene */}
      <div className="relative h-44 sm:h-60 w-full overflow-hidden bg-gradient-to-b from-blue-950/40 via-zinc-950 to-zinc-950">
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full opacity-70" />

        {/* Spider-Man at Laptop Graphic Centerpiece */}
        <div className="absolute inset-0 flex items-center justify-between px-6 sm:px-12 z-10">
          {/* Left: Peter Parker Coding Silhouette & Laptop */}
          <div className="flex items-end gap-3 sm:gap-5">
            {/* Peter Parker / Spider-Man Figure */}
            <div className="flex flex-col items-center">
              {/* Spidey Head with headset & glowing laptop reflection */}
              <div className="relative w-12 h-14 bg-red-600 rounded-[50%_50%_45%_45%] border border-red-400 shadow-lg shadow-cyan-400/50 flex items-center justify-center">
                <div className="flex gap-1.5 pt-1">
                  <div className="w-2.5 h-3.5 bg-white rounded-[1px_6px_1px_6px] border border-black shadow-sm" />
                  <div className="w-2.5 h-3.5 bg-white rounded-[6px_1px_6px_1px] border border-black shadow-sm" />
                </div>
              </div>
              {/* Suit shoulders */}
              <div className="w-20 h-10 bg-gradient-to-r from-blue-700 via-red-600 to-blue-700 rounded-t-2xl border-t border-red-400 mt-1" />
            </div>

            {/* Glowing Laptop */}
            <div className="flex flex-col items-center pb-1">
              {/* Laptop Screen with glowing code */}
              <div className="w-28 sm:w-36 h-20 sm:h-24 bg-zinc-900 rounded-t-lg border-2 border-cyan-400/80 shadow-xl shadow-cyan-500/30 p-2 flex flex-col justify-between overflow-hidden relative">
                <div className="text-[8px] font-mono text-cyan-300 truncate">
                  &gt; {codeSnippets[codeIndex]}
                </div>
                <div className="space-y-1">
                  <div className="h-1 bg-cyan-400/60 rounded w-4/5 animate-pulse" />
                  <div className="h-1 bg-red-400/60 rounded w-3/5" />
                  <div className="h-1 bg-emerald-400/60 rounded w-2/3" />
                </div>
                <div className="text-[7px] font-mono text-zinc-500 flex justify-between border-t border-zinc-800 pt-0.5">
                  <span>PETER_OS</span>
                  <span className="text-emerald-400">BUILD OK</span>
                </div>
              </div>
              {/* Laptop Keyboard Base */}
              <div className="w-32 sm:w-40 h-2.5 bg-zinc-700 rounded-b border-t border-zinc-500 shadow-md" />
            </div>
          </div>

          {/* Right: Holographic Project Mission Stream */}
          <div className="hidden md:flex flex-col items-end text-right">
            <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
              PETER PARKER'S LAB TERMINAL
            </span>
            <div className="text-lg font-black text-white mt-1">
              "GREAT POWER · GREAT CODE"
            </div>
            <p className="text-xs text-zinc-400 max-w-xs mt-1">
              Digital marketing funnels & animated web systems by day, handcrafting Artika resin canvases by night.
            </p>
            <div className="mt-3 flex items-center gap-2">
              <span className="px-2.5 py-1 rounded-md bg-red-950/80 border border-red-700/50 text-[10px] font-mono text-red-300">
                PWA STREAK: ACTIVE
              </span>
              <span className="px-2.5 py-1 rounded-md bg-blue-950/80 border border-blue-700/50 text-[10px] font-mono text-blue-300">
                WEB-SLINGER: 60FPS
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Control bar */}
      <div className="px-4 py-2 bg-zinc-900/90 border-t border-zinc-800 flex items-center justify-between text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5 text-red-400" />
          <span>CURRENT PROCESS: {codeSnippets[codeIndex]}</span>
        </div>
        <button
          onClick={() => {
            setIsPlaying(!isPlaying);
            soundEffects.playHudBeep();
          }}
          className="text-zinc-400 hover:text-white"
        >
          {isPlaying ? 'PAUSE ANIMATION' : 'RESUME ANIMATION'}
        </button>
      </div>
    </div>
  );
};
