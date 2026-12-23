import React, { useEffect, useState, useRef } from 'react';
import { Play, Pause, RotateCcw, Volume2, VolumeX, X, Shield, Zap, Sparkles, Crosshair, Film, Layers } from 'lucide-react';
import { soundEffects } from '../utils/audio';

interface AvengersIntroVideoProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectHero?: (heroId: string) => void;
}

export const AvengersIntroVideo: React.FC<AvengersIntroVideoProps> = ({ isOpen, onClose, onSelectHero }) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(14);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(true);
  const [activeChapterIndex, setActiveChapterIndex] = useState<number>(0);
  const [displayMode, setDisplayMode] = useState<'video' | 'hologram'>('video');
  const [rotationDegrees, setRotationDegrees] = useState<number>(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  // Exact cinematic chapters analyzed from the uploaded video
  const videoChapters = [
    {
      time: 0,
      hero: "Thor",
      title: "Mjolnir Ignition & Cosmic Power",
      tagline: "SPARKS OF ARCHITECTURE & RAW POWER",
      color: "#38BDF8",
      heroId: "hero",
      icon: "⚡"
    },
    {
      time: 4,
      hero: "Shang-Chi",
      title: "Ten Rings Harmonic Execution",
      tagline: "LOGICAL AGILITY & ENERGY FLOW",
      color: "#F59E0B",
      heroId: "skills",
      icon: "🥋"
    },
    {
      time: 5,
      hero: "Deadpool",
      title: "Maximum Effort & Tenacity",
      tagline: "CREATIVE DUALITY & UNMATCHED DRIVE",
      color: "#DC2626",
      heroId: "projects",
      icon: "⚔️"
    },
    {
      time: 6,
      hero: "Captain America",
      title: "Steve Rogers with Shield & Mjolnir",
      tagline: "8.2 CGPA CSE · FOUNDATIONAL DISCIPLINE & LEADERSHIP",
      color: "#2563EB",
      heroId: "about",
      icon: "🛡️"
    },
    {
      time: 7,
      hero: "Iron Man",
      title: "Tony Stark Suit-Up & Arc Reactor",
      tagline: "MODERN WEB ARCHITECTURE & HIGH-TECH SCALABILITY",
      color: "#B91C1C",
      heroId: "hero",
      icon: "🦾"
    },
    {
      time: 8,
      hero: "Multiverse",
      title: "Loki Timeline Branches & Possibilities",
      tagline: "CROSS-FRAMEWORK FLEXIBILITY & PWAS",
      color: "#10B981",
      heroId: "skills",
      icon: "🌌"
    },
    {
      time: 9,
      hero: "Thanos",
      title: "The Ultimate Challenge",
      tagline: "ENTERPRISE-GRADE RESILIENCE UNDER PRESSURE",
      color: "#7C3AED",
      heroId: "services",
      icon: "💎"
    },
    {
      time: 11,
      hero: "Scarlet Witch",
      title: "Chaos Magic Reality Warp",
      tagline: "WHERE CODE MEETS CREATIVITY & BESPOKE ART",
      color: "#E11D48",
      heroId: "marketing",
      icon: "✨"
    },
    {
      time: 13,
      hero: "Thor Thunder",
      title: "God of Thunder Storm",
      tagline: "SUB-SECOND HIGH PERFORMANCE EDGE DEPLOYMENT",
      color: "#06B6D4",
      heroId: "projects",
      icon: "⚡"
    }
  ];

  // Video time update tracker
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !isOpen) return;

    const handleTimeUpdate = () => {
      const cur = video.currentTime;
      setCurrentTime(cur);
      if (video.duration && !isNaN(video.duration)) {
        setDuration(video.duration);
      }

      // Determine active chapter
      let foundIndex = 0;
      for (let i = videoChapters.length - 1; i >= 0; i--) {
        if (cur >= videoChapters[i].time) {
          foundIndex = i;
          break;
        }
      }
      setActiveChapterIndex(foundIndex);
    };

    const handleEnded = () => {
      // Loop the video
      video.currentTime = 0;
      video.play().catch(() => {});
    };

    video.addEventListener('timeupdate', handleTimeUpdate);
    video.addEventListener('ended', handleEnded);

    if (isPlaying) {
      video.play().catch(() => {
        // Fallback: muted autoplay
        video.muted = true;
        setIsAudioMuted(true);
        video.play().catch(() => {});
      });
    }

    return () => {
      video.removeEventListener('timeupdate', handleTimeUpdate);
      video.removeEventListener('ended', handleEnded);
    };
  }, [isOpen, isPlaying]);

  // Handle Play/Pause
  const handleTogglePlay = () => {
    const video = videoRef.current;
    if (!video) return;

    if (isPlaying) {
      video.pause();
      setIsPlaying(false);
    } else {
      video.play().catch(() => {});
      setIsPlaying(true);
      soundEffects.playHudBeep();
    }
  };

  // Handle Audio Mute/Unmute
  const handleToggleMute = () => {
    const video = videoRef.current;
    if (!video) return;

    const nextMute = !isAudioMuted;
    video.muted = nextMute;
    setIsAudioMuted(nextMute);
    if (!nextMute) {
      soundEffects.playHudBeep();
    }
  };

  // Handle Seek / Chapter Jump
  const handleChapterJump = (time: number, idx: number) => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = time;
    setCurrentTime(time);
    setActiveChapterIndex(idx);
    video.play().catch(() => {});
    setIsPlaying(true);
    soundEffects.playWebThwip();
  };

  const handleRestart = () => {
    const video = videoRef.current;
    if (!video) return;

    video.currentTime = 0;
    setCurrentTime(0);
    setActiveChapterIndex(0);
    video.play().catch(() => {});
    setIsPlaying(true);
    soundEffects.playAssembleFanfare();
  };

  if (!isOpen) return null;

  const currentChapter = videoChapters[activeChapterIndex] || videoChapters[0];
  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/92 backdrop-blur-xl animate-in fade-in duration-300">
      <div className="relative w-full max-w-4xl bg-zinc-950 border border-red-900/50 rounded-3xl overflow-hidden shadow-2xl shadow-red-950/60 flex flex-col">
        {/* Top Bar Header */}
        <div className="flex items-center justify-between px-4 sm:px-6 py-3 bg-zinc-900/90 border-b border-zinc-800">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-red-600 animate-pulse" />
            <span className="text-xs font-mono font-bold tracking-wider text-red-400">
              MARVEL AVENGERS // CINEMATIC REEL
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Display mode switcher */}
            <button
              onClick={() => setDisplayMode(displayMode === 'video' ? 'hologram' : 'video')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-xs font-mono text-zinc-300 transition-colors"
              title="Toggle HUD Hologram Overlay"
            >
              <Layers className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden sm:inline">{displayMode === 'video' ? 'Full Video' : 'HUD Mode'}</span>
            </button>

            {/* Audio Toggle */}
            <button
              onClick={handleToggleMute}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title={isAudioMuted ? "Unmute Video Audio" : "Mute Video Audio"}
            >
              {isAudioMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4 text-emerald-400" />}
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
              title="Close and Enter Portfolio"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* MAIN VIDEO PLAYER CONTAINER */}
        <div className="relative h-[360px] sm:h-[460px] w-full bg-black overflow-hidden flex flex-col justify-between p-6 sm:p-8">
          {/* Real Uploaded Marvel Avengers MP4 Video Element */}
          <video
            ref={videoRef}
            playsInline
            muted={isAudioMuted}
            autoPlay
            loop
            className="absolute inset-0 w-full h-full object-cover select-none transition-all duration-700"
            style={{
              transform: rotationDegrees === 0 ? 'none' : `rotate(${rotationDegrees}deg) scale(${rotationDegrees % 180 !== 0 ? 1.55 : 1})`,
              transformOrigin: 'center center'
            }}
          >
            <source src="/assets/aistudio/avenger_straight.mp4" type="video/mp4" />
            <source src="/public/assets/aistudio/avenger_straight.mp4" type="video/mp4" />
            <source src="/assets/aistudio/avenger_19061044.mp4" type="video/mp4" />
            <source src="/public/assets/aistudio/avenger_19061044.mp4" type="video/mp4" />
          </video>

          {/* Holographic Scrim / HUD Layer (Adjusts based on display mode) */}
          <div
            className={`absolute inset-0 transition-opacity duration-300 pointer-events-none ${
              displayMode === 'hologram'
                ? 'bg-gradient-to-t from-black/90 via-black/40 to-black/70 hud-grid opacity-90'
                : 'bg-gradient-to-t from-black/85 via-transparent to-black/60 opacity-70'
            }`}
          />
          <div className="scanline-effect pointer-events-none" />

          {/* Corner Telemetry Reticles */}
          <div className="relative z-10 flex items-center justify-between text-xs font-mono text-zinc-400 pointer-events-none">
            <div className="flex items-center gap-1.5 bg-black/60 px-2.5 py-1 rounded-full border border-white/10">
              <Crosshair className="w-3.5 h-3.5 text-red-500 animate-spin" style={{ animationDuration: '6s' }} />
              <span>AVENGERS PROTOCOL // 60FPS</span>
            </div>
            <div className="bg-black/60 px-2.5 py-1 rounded-full border border-white/10 text-zinc-300 font-bold">
              00:{Math.floor(currentTime).toString().padStart(2, '0')} / 00:{Math.floor(duration).toString().padStart(2, '0')}
            </div>
          </div>

          {/* Central Active Chapter Telemetry & Quote */}
          <div className="relative z-10 my-auto max-w-2xl bg-black/50 backdrop-blur-md p-4 sm:p-5 rounded-2xl border border-white/10 shadow-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 mb-2 rounded-full bg-zinc-900/90 border border-white/20 text-xs font-mono text-zinc-200">
              <span className="text-sm">{currentChapter.icon}</span>
              <span className="font-bold text-white uppercase">{currentChapter.hero}</span>
              <span className="text-zinc-600">·</span>
              <span style={{ color: currentChapter.color }}>{currentChapter.title}</span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black text-white uppercase tracking-tight font-display drop-shadow-md">
              {currentChapter.tagline}
            </h3>

            {onSelectHero && (
              <div className="mt-3 flex items-center gap-3">
                <button
                  onClick={() => {
                    onSelectHero(currentChapter.heroId);
                    onClose();
                  }}
                  className="px-4 py-1.5 rounded-lg text-xs font-bold text-white transition-all shadow-lg flex items-center gap-1.5"
                  style={{ backgroundColor: currentChapter.color }}
                >
                  <span>Explore {currentChapter.hero} Section →</span>
                </button>
              </div>
            )}
          </div>

          {/* Lower HUD status */}
          <div className="relative z-10 flex items-center justify-between text-xs text-zinc-300 font-mono pt-3 border-t border-white/15 bg-black/40 px-3 rounded-lg">
            <div className="flex items-center gap-2">
              <span className="text-white font-bold">CILLIAN MURPLY</span>
              <span className="text-zinc-600">|</span>
              <span className="text-zinc-400">Co-Founder · SoRa Innovative Solution</span>
            </div>
            <div className="text-zinc-400">
              CHAPTER {activeChapterIndex + 1} OF {videoChapters.length}
            </div>
          </div>
        </div>

        {/* Video Scrubber & Playback Controls */}
        <div className="p-4 bg-zinc-950 border-t border-zinc-800 space-y-3">
          {/* Progress Timeline Scrubber */}
          <div
            onClick={(e) => {
              const rect = e.currentTarget.getBoundingClientRect();
              const clickPercent = (e.clientX - rect.left) / rect.width;
              if (videoRef.current) {
                videoRef.current.currentTime = clickPercent * duration;
              }
            }}
            className="relative w-full h-2 bg-zinc-800 rounded-full overflow-hidden cursor-pointer group"
          >
            <div
              className="h-full bg-gradient-to-r from-red-600 via-amber-500 to-cyan-400 transition-all duration-100"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Chapter Quick Jump Buttons */}
          <div className="grid grid-cols-5 sm:grid-cols-9 gap-1 pt-1">
            {videoChapters.map((ch, idx) => (
              <button
                key={idx}
                onClick={() => handleChapterJump(ch.time, idx)}
                className={`py-1 px-1 rounded text-[10px] font-mono transition-all truncate text-center ${
                  activeChapterIndex === idx
                    ? 'bg-red-600 text-white font-bold shadow-md shadow-red-950'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-zinc-400 border border-zinc-800'
                }`}
                title={`Jump to ${ch.hero} scene (${ch.time}s)`}
              >
                {ch.icon} <span className="hidden sm:inline">{ch.hero.split(' ')[0]}</span>
              </button>
            ))}
          </div>

          {/* Control Buttons */}
          <div className="flex items-center justify-between pt-1">
            <div className="flex items-center gap-2">
              <button
                onClick={handleTogglePlay}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-500 text-white font-bold text-xs rounded-xl transition-all shadow-md shadow-red-950"
              >
                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                <span>{isPlaying ? 'Pause' : 'Play'}</span>
              </button>

              <button
                onClick={handleRestart}
                className="p-2 text-zinc-400 hover:text-white hover:bg-zinc-900 rounded-xl transition-colors text-xs"
                title="Restart Video Reel"
              >
                <RotateCcw className="w-4 h-4" />
              </button>

              <button
                onClick={handleToggleMute}
                className="flex items-center gap-1.5 px-3 py-2 bg-zinc-900 hover:bg-zinc-800 text-zinc-300 rounded-xl text-xs font-mono border border-zinc-800"
              >
                {isAudioMuted ? <VolumeX className="w-3.5 h-3.5 text-red-400" /> : <Volume2 className="w-3.5 h-3.5 text-emerald-400" />}
                <span>{isAudioMuted ? 'Audio Off' : 'Audio On'}</span>
              </button>

              <button
                onClick={() => setRotationDegrees((prev) => (prev + 90) % 360)}
                className={`flex items-center gap-1.5 px-2.5 py-2 rounded-xl text-xs font-mono border transition-colors ${
                  rotationDegrees === 0
                    ? 'bg-zinc-900 hover:bg-zinc-800 text-emerald-400 border-emerald-500/40'
                    : 'bg-zinc-900 hover:bg-zinc-800 text-amber-400 border-amber-500/40'
                }`}
                title="Rotate Video Orientation (Click to cycle 0°, 90°, 180°, 270°)"
              >
                <RotateCcw className="w-3.5 h-3.5 text-cyan-400" />
                <span>{rotationDegrees === 0 ? 'Straight 0°' : `${rotationDegrees}°`}</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="px-4 py-2 bg-zinc-800 hover:bg-zinc-700 text-white text-xs font-bold rounded-xl transition-colors border border-zinc-700"
            >
              Enter Portfolio →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
