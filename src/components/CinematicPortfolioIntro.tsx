import React, { useEffect, useRef, useState, useCallback, useId } from 'react';
import { Volume2, VolumeX, ArrowRight, RotateCcw, FileText, ExternalLink } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';

type IntroStage = 'comic' | 'monitor' | 'corridor' | 'title' | 'hero';

interface CinematicPortfolioIntroProps {
  isOpen: boolean;
  onComplete: (targetSectionId?: string) => void;
}

const COMIC_VIDEO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Create_comic_opening_sequence_befa96db_8b6aed1c.mp4`;
const MONITOR_VIDEO_SRC = `${import.meta.env.BASE_URL}assets/aistudio/Developer_approaching_monitor_sc__8ba8154d_47757711.mp4`;

const STAGE_ORDER: IntroStage[] = ['comic', 'monitor', 'corridor', 'title', 'hero'];
const STAGE_LABELS: Record<IntroStage, string> = {
  comic: 'Comic',
  monitor: 'Monitor',
  corridor: 'Corridor',
  title: 'Title Card',
  hero: 'Portfolio',
};

const EXTRUSION_DEPTH_LAYERS = Array.from({ length: 18 }, (_, idx) => idx + 1);

export const CinematicPortfolioIntro: React.FC<CinematicPortfolioIntroProps> = ({
  isOpen,
  onComplete,
}) => {
  const [stage, setStage] = useState<IntroStage>('comic');
  const [isMuted, setIsMuted] = useState<boolean>(true);
  const [showPortalFlash, setShowPortalFlash] = useState<boolean>(true);
  const [titleFlattened, setTitleFlattened] = useState<boolean>(false);
  const [isClosing, setIsClosing] = useState<boolean>(false);
  const [replaySeed, setReplaySeed] = useState<number>(0);

  const comicVideoRef = useRef<HTMLVideoElement | null>(null);
  const monitorVideoRef = useRef<HTMLVideoElement | null>(null);
  const maskId = useId().replace(/:/g, '');

  const projects = PORTFOLIO_DATA.projects;
  const profile = PORTFOLIO_DATA.profile;
  const firstName = profile.name.split(' ')[0].toUpperCase(); // "RATTHIKA"

  const dismissIntro = useCallback(
    (targetSectionId?: string) => {
      if (isClosing) return;
      setIsClosing(true);
      window.setTimeout(() => {
        setIsClosing(false);
        onComplete(targetSectionId);
      }, 320);
    },
    [isClosing, onComplete]
  );

  const restartIntro = useCallback(() => {
    setShowPortalFlash(true);
    setTitleFlattened(false);
    setStage('comic');
    setReplaySeed((s) => s + 1);
  }, []);

  // Lock body scroll & support Escape to skip
  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') dismissIntro();
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, dismissIntro]);

  // Reset cleanly whenever opened
  useEffect(() => {
    if (isOpen) {
      setStage('comic');
      setShowPortalFlash(true);
      setTitleFlattened(false);
      setIsClosing(false);
    }
  }, [isOpen]);

  // Stage progression with safe video fallback timers
  useEffect(() => {
    if (!isOpen) return;
    let portalTimer: number | undefined;
    let flattenTimer: number | undefined;
    let advanceTimer: number | undefined;

    if (stage === 'comic') {
      const vid = comicVideoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.muted = isMuted;
        vid.play().catch(() => {});
      }
      advanceTimer = window.setTimeout(() => setStage('monitor'), 11200);
    } else if (stage === 'monitor') {
      const vid = monitorVideoRef.current;
      if (vid) {
        vid.currentTime = 0;
        vid.muted = isMuted;
        vid.play().catch(() => {});
      }
      advanceTimer = window.setTimeout(() => setStage('corridor'), 3400);
    } else if (stage === 'corridor') {
      soundEffects.playArcPulse();
      setShowPortalFlash(true);
      portalTimer = window.setTimeout(() => setShowPortalFlash(false), 820);
      advanceTimer = window.setTimeout(() => setStage('title'), 3000);
    } else if (stage === 'title') {
      setTitleFlattened(false);
      soundEffects.playShieldClink();
      // Matches the uploaded Marvel Studios title card pacing: 6.8s flight/rise/turn -> 3.0s brushed-silver lockup zoom-out
      flattenTimer = window.setTimeout(() => {
        setTitleFlattened(true);
        soundEffects.playAssembleFanfare();
      }, 6750);
      advanceTimer = window.setTimeout(() => setStage('hero'), 9900);
    }

    return () => {
      if (portalTimer) window.clearTimeout(portalTimer);
      if (flattenTimer) window.clearTimeout(flattenTimer);
      if (advanceTimer) window.clearTimeout(advanceTimer);
    };
  }, [isOpen, stage, replaySeed, isMuted]);

  const toggleMute = () => {
    setIsMuted((prev) => {
      const next = !prev;
      if (comicVideoRef.current) comicVideoRef.current.muted = next;
      if (monitorVideoRef.current) monitorVideoRef.current.muted = next;
      return next;
    });
  };

  if (!isOpen) return null;

  const projectHighlights = [
    { id: projects[0]?.id || 'vy', title: projects[0]?.title || 'VY Enterprises', tag: 'B2B Portal', stat: '140+ Leads', accent: '#EF4444', img: projects[0]?.bannerImage },
    { id: projects[1]?.id || 'artika', title: projects[1]?.title || 'Artika Creations', tag: 'Art Studio', stat: '30+ Sold', accent: '#F59E0B', img: projects[1]?.bannerImage },
    { id: projects[2]?.id || 'habitflow', title: projects[2]?.title || 'HabitFlow', tag: 'Offline PWA', stat: '0.0s Sync', accent: '#10B981', img: projects[2]?.bannerImage },
    { id: projects[3]?.id || 'loveloop', title: projects[3]?.title || 'LoveLoop', tag: 'Keepsakes', stat: '25+ Built', accent: '#EC4899', img: projects[3]?.bannerImage },
    { id: projects[4]?.id || 'iot', title: projects[4]?.title || 'Women Safety IoT', tag: 'Hardware', stat: '<1.8s SOS', accent: '#3B82F6', img: projects[4]?.bannerImage },
  ];

  // Side-mounted 3D project cards positioned BETWEEN and ALONG the metallic letter walls during the slow-mo Marvel turns
  const betweenLetterSideCards = [
    { ...projectHighlights[0], style: { transform: 'translate3d(-34vw, -12%, -34px) rotateY(76deg)' } },
    { ...projectHighlights[1], style: { transform: 'translate3d(-11vw, 10%, -44px) rotateY(-72deg)' } },
    { ...projectHighlights[2], style: { transform: 'translate3d(12vw, -10%, -38px) rotateY(74deg)' } },
    { ...projectHighlights[3], style: { transform: 'translate3d(33vw, 8%, -40px) rotateY(-76deg)' } },
    { ...projectHighlights[4], style: { transform: 'translate3d(-2vw, -2%, -92px) rotateY(0deg)' } },
  ];

  // Corridor panels lining both walls
  const corridorCards = [
    { ...projectHighlights[0], z: -180, side: 'left' as const },
    { ...projectHighlights[1], z: -180, side: 'right' as const },
    { ...projectHighlights[2], z: -620, side: 'left' as const },
    { ...projectHighlights[3], z: -620, side: 'right' as const },
    { ...projectHighlights[4], z: -1060, side: 'left' as const },
    { ...projectHighlights[0], z: -1060, side: 'right' as const },
  ];

  // Duplicated comic-flip collage reel scrolling smoothly inside the RATTHIKA letter mask
  const flipTiles = [...projectHighlights, ...projectHighlights, ...projectHighlights, ...projectHighlights];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${profile.name} Cinematic Portfolio Intro`}
      className={`fixed inset-0 z-[100] bg-black overflow-hidden select-none transition-opacity duration-300 ${
        isClosing ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Top-right Sound Toggle during video stages */}
      {(stage === 'comic' || stage === 'monitor') && (
        <div className="fixed top-4 right-4 z-[120]">
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute intro audio' : 'Mute intro audio'}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/65 hover:bg-black/85 border border-white/15 text-[11px] font-mono text-zinc-200 backdrop-blur-md transition-colors cursor-pointer"
          >
            {isMuted ? <VolumeX className="w-3.5 h-3.5 text-zinc-400" /> : <Volume2 className="w-3.5 h-3.5 text-red-400" />}
            <span className="hidden sm:inline">{isMuted ? 'Sound off' : 'Sound on'}</span>
          </button>
        </div>
      )}

      {/* STAGE 1: Comic Opening Sequence Video (Uploaded Clip) */}
      {stage === 'comic' && (
        <div key={`comic-${replaySeed}`} className="absolute inset-0 bg-black flex items-center justify-center">
          <video
            ref={comicVideoRef}
            src={COMIC_VIDEO_SRC}
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onEnded={() => setStage('monitor')}
            onError={() => setStage('monitor')}
            className="w-full h-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/25" />
        </div>
      )}

      {/* STAGE 2: Developer Approaching Monitor Video + Screen Zoom Warp (Uploaded Clip) */}
      {stage === 'monitor' && (
        <div key={`monitor-${replaySeed}`} className="absolute inset-0 bg-black flex items-center justify-center overflow-hidden">
          <video
            ref={monitorVideoRef}
            src={MONITOR_VIDEO_SRC}
            autoPlay
            muted={isMuted}
            playsInline
            preload="auto"
            onEnded={() => setStage('corridor')}
            onError={() => setStage('corridor')}
            className="w-full h-full object-cover animate-intro-monitor-warp origin-center"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-radial from-amber-100/25 via-red-600/15 to-transparent opacity-80"
          />
        </div>
      )}

      {/* STAGE 3: Warm Portal Flash -> Deep Red 3D Project Showcase Corridor */}
      {stage === 'corridor' && (
        <div
          key={`corridor-${replaySeed}`}
          className="absolute inset-0 overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 50% 48%, #ffefd4 0%, #d8131b 24%, #64060b 68%, #1a0204 100%)',
            perspective: '820px',
          }}
        >
          {showPortalFlash && (
            <div
              aria-hidden="true"
              className="pointer-events-none fixed inset-0 z-30 flex items-center justify-center animate-intro-portal-flash"
              style={{
                background: 'radial-gradient(circle at 50% 50%, #fffdf8 0%, #ffd9b0 38%, rgba(216,13,21,0.55) 75%, transparent 100%)',
              }}
            >
              <div className="w-[78vw] max-w-[920px] h-[52vh] rounded-sm bg-white/95 shadow-[0_0_160px_rgba(255,228,175,0.95)]" />
            </div>
          )}

          <div
            className="absolute inset-0 flex items-center justify-center animate-intro-corridor-rush"
            style={{ transformStyle: 'preserve-3d' }}
          >
            {/* Glowing doorway portal */}
            <div
              className="absolute w-[340px] sm:w-[480px] h-[220px] sm:h-[310px] rounded-sm bg-gradient-to-b from-amber-50 via-orange-100 to-amber-200 shadow-[0_0_140px_rgba(255,220,160,0.95)]"
              style={{ transform: 'translateZ(-1540px)' }}
            />

            {/* Walls & Reflective Floor */}
            <div
              className="absolute w-[1860px] h-[640px] bg-gradient-to-r from-[#5a060b] via-[#9e0d14] to-[#c9141d] border-y border-red-300/20"
              style={{ transform: 'translateX(-460px) translateZ(-760px) rotateY(90deg)' }}
            />
            <div
              className="absolute w-[1860px] h-[640px] bg-gradient-to-l from-[#5a060b] via-[#9e0d14] to-[#c9141d] border-y border-red-300/20"
              style={{ transform: 'translateX(460px) translateZ(-760px) rotateY(-90deg)' }}
            />
            <div
              className="absolute w-[940px] h-[1860px]"
              style={{
                background:
                  'repeating-linear-gradient(90deg, rgba(255,215,170,0.08) 0px, rgba(255,215,170,0.08) 2px, transparent 2px, transparent 62px), linear-gradient(180deg, rgba(250,208,158,0.42) 0%, #981016 45%, #3a0306 100%)',
                transform: 'translateY(310px) translateZ(-760px) rotateX(90deg)',
              }}
            />
            <div
              className="absolute w-[940px] h-[1860px] bg-gradient-to-t from-[#f3c89e]/20 via-[#7e0b11] to-[#2e0205]"
              style={{ transform: 'translateY(-310px) translateZ(-760px) rotateX(-90deg)' }}
            />

            {/* Real Project Showcase Panels */}
            {corridorCards.map((card, i) => {
              const xOffset = card.side === 'left' ? -325 : 325;
              const yRot = card.side === 'left' ? 56 : -56;
              return (
                <div
                  key={`${card.id}-${i}`}
                  className="absolute w-[300px] sm:w-[390px] h-[205px] sm:h-[260px] rounded-md overflow-hidden border-2 border-white/25 bg-zinc-950 shadow-[0_24px_65px_rgba(0,0,0,0.78)]"
                  style={{
                    transform: `translate3d(${xOffset}px, 0px, ${card.z}px) rotateY(${yRot}deg)`,
                  }}
                >
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/30 to-transparent p-4 flex flex-col justify-end">
                    <span
                      className="inline-block w-fit px-2 py-0.5 mb-1.5 rounded text-[10px] font-mono font-bold uppercase tracking-wider text-white"
                      style={{ backgroundColor: card.accent }}
                    >
                      {card.stat}
                    </span>
                    <span className="text-2xl font-black uppercase tracking-tight text-white leading-none">
                      {card.title}
                    </span>
                    <span className="text-xs text-zinc-200 font-medium mt-1">{card.tag}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* STAGE 4: Authentic Marvel Studios Title Card (Matches uploaded reference 0:15–0:35) */}
      {stage === 'title' && (
        <div
          key={`title-${replaySeed}`}
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{
            background: titleFlattened
              ? 'radial-gradient(ellipse at 50% 50%, #b80a10 0%, #780508 58%, #2e0103 100%)'
              : 'radial-gradient(ellipse at 50% 48%, #5e090f 0%, #1a0305 58%, #040101 100%)',
            transition: 'background 0.8s ease-out',
          }}
        >
          {/* Faint typewriter script texture echoing frames 0:06–0:13 of the Marvel Studios video */}
          {!titleFlattened && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-6 px-10 opacity-[0.07] font-mono text-2xl sm:text-4xl tracking-[0.18em] text-red-100 uppercase select-none overflow-hidden"
            >
              <span>const vision = build(&quot;digital experiences&quot;);</span>
              <span className="self-end">seo · ads · react · ai workflows</span>
              <span>vy enterprises · artika · habitflow</span>
              <span className="self-center">loveloop · women safety iot</span>
            </div>
          )}

          {/* Phase 4A: Slow-Mo Flight Between Brushed-Silver Letter Walls & Colored Side Project Slabs -> Overhead Rise */}
          <div
            className={`absolute inset-0 flex items-center justify-center transition-opacity duration-700 ${
              titleFlattened ? 'opacity-0 scale-105 pointer-events-none' : 'opacity-100'
            }`}
          >
            <div
              className="relative flex items-center justify-center animate-intro-marvel-flight"
              style={{ transformStyle: 'preserve-3d' }}
            >
              {/* Colored rim-lit Side Project Slabs positioned BETWEEN the extruded letter walls */}
              {betweenLetterSideCards.map((card, i) => (
                <div
                  key={`side-${card.id}-${i}`}
                  className="pointer-events-none absolute w-[195px] sm:w-[260px] h-[125px] sm:h-[160px] rounded-sm overflow-hidden border border-white/45 bg-zinc-950"
                  style={{
                    ...card.style,
                    boxShadow: `0 0 38px ${card.accent}88, 0 18px 42px rgba(0,0,0,0.88)`,
                  }}
                >
                  <img src={card.img} alt={card.title} className="w-full h-full object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent p-2.5 flex flex-col justify-end">
                    <span
                      className="inline-block w-fit px-1.5 py-0.5 mb-0.5 rounded text-[8px] font-mono font-bold uppercase text-white"
                      style={{ backgroundColor: card.accent }}
                    >
                      {card.stat}
                    </span>
                    <span className="text-xs sm:text-sm font-black uppercase tracking-tight text-white leading-tight truncate">
                      {card.title}
                    </span>
                  </div>
                </div>
              ))}

              {/* 18 Brushed-Silver Metallic Extruded Z-Layers forming thick 3D letter corridors */}
              {EXTRUSION_DEPTH_LAYERS.slice()
                .reverse()
                .map((layer) => {
                  const shade = 30 + Math.round((1 - layer / 18) * 185);
                  const borderTint = layer % 2 === 0 ? '#18181b' : '#f4f4f5';
                  return (
                    <span
                      key={layer}
                      aria-hidden="true"
                      className="pointer-events-none absolute font-black uppercase leading-none whitespace-nowrap tracking-[-0.04em]"
                      style={{
                        fontFamily: "'Outfit', sans-serif",
                        fontSize: 'clamp(3.8rem, 14.5vw, 13rem)',
                        transform: `translateZ(${-layer * 5}px)`,
                        color: `rgb(${shade}, ${shade}, ${Math.min(255, shade + 4)})`,
                        WebkitTextStroke: layer === 18 ? '1px rgba(255,255,255,0.28)' : `0.6px ${borderTint}`,
                        textShadow: layer === 18 ? '0 32px 80px rgba(0,0,0,0.95)' : 'none',
                      }}
                    >
                      {firstName}
                    </span>
                  );
                })}

              {/* Front Textured Face: Real Project Reel Drifting Inside Brushed-Silver Beveled RATTHIKA */}
              <div className="relative" style={{ transform: 'translateZ(3px)' }}>
                <svg
                  viewBox="0 0 1180 260"
                  className="w-[92vw] max-w-[1120px] h-auto drop-shadow-[0_14px_34px_rgba(0,0,0,0.72)]"
                  aria-label={firstName}
                >
                  <defs>
                    <mask id={`letter-mask-${maskId}`}>
                      <rect x="0" y="0" width="1180" height="260" fill="black" />
                      <text
                        x="590"
                        y="204"
                        textAnchor="middle"
                        fontFamily="Outfit, sans-serif"
                        fontWeight="900"
                        fontSize="212"
                        letterSpacing="-7"
                        fill="white"
                      >
                        {firstName}
                      </text>
                    </mask>
                  </defs>

                  <g mask={`url(#letter-mask-${maskId})`}>
                    <rect x="0" y="0" width="1180" height="260" fill="#7d0509" />
                    <foreignObject x="0" y="0" width="1180" height="260">
                      <div className="w-full h-full overflow-hidden bg-black">
                        <div className="grid grid-cols-5 gap-1 w-full h-[200%] animate-intro-side-drift">
                          {flipTiles.map((tile, idx) => (
                            <div key={`${tile.id}-${idx}`} className="relative overflow-hidden bg-zinc-900">
                              <img src={tile.img} alt={tile.title} className="w-full h-full object-cover" />
                              <div
                                className="absolute inset-0 opacity-35"
                                style={{ background: `linear-gradient(135deg, ${tile.accent}, transparent 70%)` }}
                              />
                              <span className="absolute bottom-1 left-1.5 text-[10px] font-black uppercase tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.95)]">
                                {tile.title}
                              </span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </foreignObject>
                  </g>

                  <text
                    x="590"
                    y="204"
                    textAnchor="middle"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="900"
                    fontSize="212"
                    letterSpacing="-7"
                    fill="none"
                    stroke="rgba(235,235,240,0.94)"
                    strokeWidth="4.5"
                  >
                    {firstName}
                  </text>
                </svg>
              </div>
            </div>
          </div>

          {/* Phase 4B: Exact MARVEL | STUDIOS Brushed-Silver Metallic Lockup -> [RATTHIKA] | PORTFOLIO (0:27–0:35) */}
          {titleFlattened && (
            <div className="relative z-10 w-[94vw] max-w-[1160px] px-2 sm:px-6 animate-intro-marvel-lockup">
              <div className="relative overflow-hidden">
                <svg
                  viewBox="0 0 1280 220"
                  className="w-full h-auto drop-shadow-[0_16px_40px_rgba(0,0,0,0.65)]"
                  aria-label={`${firstName} PORTFOLIO`}
                >
                  <defs>
                    <linearGradient id={`silver-plate-${maskId}`} x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8a8f98" />
                      <stop offset="22%" stopColor="#e5e7eb" />
                      <stop offset="48%" stopColor="#a1a1aa" />
                      <stop offset="72%" stopColor="#f4f4f5" />
                      <stop offset="100%" stopColor="#6b7280" />
                    </linearGradient>

                    <linearGradient id={`silver-bars-${maskId}`} x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#f4f4f5" />
                      <stop offset="50%" stopColor="#a1a1aa" />
                      <stop offset="100%" stopColor="#52525b" />
                    </linearGradient>

                    {/* Solid brushed-silver left plate with RATTHIKA cut out showing deep crimson background */}
                    <mask id={`cutout-${maskId}`}>
                      <rect x="0" y="0" width="610" height="220" fill="white" />
                      <text
                        x="306"
                        y="156"
                        textAnchor="middle"
                        fontFamily="Outfit, sans-serif"
                        fontWeight="900"
                        fontSize="112"
                        letterSpacing="-4"
                        fill="black"
                      >
                        {firstName}
                      </text>
                    </mask>
                  </defs>

                  {/* Left Solid Brushed-Silver MARVEL-style Plate */}
                  <g mask={`url(#cutout-${maskId})`}>
                    <rect x="16" y="20" width="580" height="180" rx="2" fill={`url(#silver-plate-${maskId})`} />
                  </g>
                  <rect
                    x="16"
                    y="20"
                    width="580"
                    height="180"
                    rx="2"
                    fill="none"
                    stroke="rgba(255,255,255,0.45)"
                    strokeWidth="2"
                  />

                  {/* Right STUDIOS-style Top & Bottom Brushed-Silver Accent Bars + PORTFOLIO */}
                  <rect x="628" y="20" width="636" height="10" rx="1" fill={`url(#silver-bars-${maskId})`} />
                  <text
                    x="946"
                    y="154"
                    textAnchor="middle"
                    fontFamily="Outfit, sans-serif"
                    fontWeight="800"
                    fontSize="102"
                    letterSpacing="2"
                    fill={`url(#silver-plate-${maskId})`}
                    stroke="rgba(255,255,255,0.28)"
                    strokeWidth="1.5"
                  >
                    PORTFOLIO
                  </text>
                  <rect x="628" y="190" width="636" height="10" rx="1" fill={`url(#silver-bars-${maskId})`} />
                </svg>

                {/* Subtle diagonal silver sheen sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 w-28 bg-gradient-to-r from-transparent via-white/35 to-transparent animate-intro-wordmark-sheen"
                />
              </div>
            </div>
          )}
        </div>
      )}

      {/* STAGE 5: Bold Red Intro Hero Page — NO PHOTO (Pure Editorial Typography + Real Project Links) */}
      {stage === 'hero' && (
        <div
          key={`hero-${replaySeed}`}
          className="absolute inset-0 flex flex-col justify-between overflow-hidden"
          style={{
            background: 'radial-gradient(circle at 30% 30%, #e61e26 0%, #c80f16 54%, #7e060b 100%)',
          }}
        >
          {/* Giant subtle ghost PORTFOLIO watermark behind */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden"
          >
            <span
              className="font-black uppercase tracking-[-0.05em] text-black/14 leading-none select-none whitespace-nowrap"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(6rem, 24vw, 24rem)' }}
            >
              PORTFOLIO
            </span>
          </div>

          {/* Top Bar */}
          <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 lg:px-14 pt-5 sm:pt-7">
            <div className="bg-white px-3 sm:px-4 py-1 sm:py-1.5 shadow-lg">
              <span
                className="font-black uppercase tracking-[-0.04em] text-[#C81018] text-base sm:text-xl leading-none"
                style={{ fontFamily: "'Outfit', sans-serif" }}
              >
                {firstName}
              </span>
            </div>

            <div className="flex items-center gap-2 sm:gap-3">
              <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/45 border border-white/15 text-[11px] font-mono uppercase tracking-wider text-white/90">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Open to Work
              </span>
              <button
                type="button"
                onClick={() => dismissIntro('hero')}
                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-950/85 hover:bg-black text-white text-xs font-semibold border border-white/20 transition-colors cursor-pointer"
              >
                <span>Enter Site</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* Clean Full-Width Centered Typography (No Photo) */}
          <div className="relative z-10 flex-1 flex flex-col items-center justify-center text-center max-w-5xl w-full mx-auto px-5 sm:px-10 py-6 animate-intro-hero-up">
            <p className="text-[10px] sm:text-xs font-mono uppercase tracking-[0.26em] text-red-100/90 mb-3 sm:mb-4">
              {profile.name} · {profile.organization}
            </p>

            <h1
              className="font-black uppercase tracking-[-0.04em] text-white leading-[0.9] drop-shadow-[0_14px_30px_rgba(0,0,0,0.3)]"
              style={{ fontFamily: "'Outfit', sans-serif", fontSize: 'clamp(2.8rem, 8.6vw, 7.6rem)' }}
            >
              <span className="block">WEB DEVELOPER</span>
              <span className="block text-red-100">&amp; MARKETER</span>
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-white/95 font-medium max-w-xl leading-snug">
              Web apps, SEO, ads &amp; AI workflows, built in Neyveli.
            </p>

            {/* Primary Actions */}
            <div className="mt-6 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => dismissIntro('projects')}
                className="px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-white hover:bg-red-50 text-zinc-950 font-bold text-xs sm:text-sm shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                See projects
              </button>
              <button
                type="button"
                onClick={() => dismissIntro('contact')}
                className="inline-flex items-center gap-1.5 px-6 sm:px-8 py-2.5 sm:py-3 rounded-lg bg-zinc-950 hover:bg-black text-white font-bold text-xs sm:text-sm border border-white/25 shadow-xl transition-transform hover:scale-[1.03] active:scale-[0.98] cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5" />
                <span>Resume</span>
              </button>
              <button
                type="button"
                onClick={restartIntro}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 sm:py-3 rounded-lg bg-black/30 hover:bg-black/50 text-white/90 font-semibold text-xs sm:text-sm border border-white/20 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Replay intro</span>
              </button>
            </div>

            {/* Clean Real Projects Strip (Text-Only, Zero Photo Clutter) */}
            <div className="mt-8 sm:mt-10 w-full max-w-4xl">
              <span className="block text-[9px] sm:text-[10px] font-mono uppercase tracking-[0.22em] text-red-100/80 mb-3">
                Featured Projects
              </span>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 sm:gap-2.5">
                {projectHighlights.map((proj) => (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => dismissIntro('projects')}
                    className="group p-2.5 sm:p-3 rounded-xl bg-black/30 hover:bg-black/55 border border-white/20 text-left transition-all cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span
                        className="w-2 h-2 rounded-full shrink-0"
                        style={{ backgroundColor: proj.accent }}
                      />
                      <ExternalLink className="w-3 h-3 text-white/60 group-hover:text-white transition-colors" />
                    </div>
                    <div className="text-[11px] sm:text-xs font-black text-white leading-tight truncate">
                      {proj.title}
                    </div>
                    <div className="text-[9px] sm:text-[10px] font-mono text-red-100/85 mt-0.5 truncate">
                      {proj.stat}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="relative z-20 flex items-center justify-between px-5 sm:px-10 lg:px-14 py-3 bg-black/25 border-t border-white/10 text-[10px] sm:text-xs font-mono text-white/85">
            <span className="truncate">{profile.tagline}</span>
            <button
              type="button"
              onClick={() => dismissIntro('hero')}
              className="hover:text-white underline underline-offset-4 cursor-pointer shrink-0 ml-3"
            >
              Full Avengers Portfolio →
            </button>
          </div>
        </div>
      )}

      {/* Minimal Bottom Stage Tabs & Skip Intro Bar (Stages 1–4) */}
      {stage !== 'hero' && (
        <div className="fixed bottom-0 inset-x-0 z-[120] flex items-center justify-between gap-3 px-4 sm:px-7 py-3 bg-gradient-to-t from-black/90 via-black/55 to-transparent">
          <div className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto">
            {STAGE_ORDER.map((s, idx) => {
              const currentIdx = STAGE_ORDER.indexOf(stage);
              const isActive = s === stage;
              const isDone = idx < currentIdx;
              return (
                <button
                  key={s}
                  type="button"
                  onClick={() => {
                    if (s === 'corridor') setShowPortalFlash(true);
                    if (s === 'title') setTitleFlattened(false);
                    setStage(s);
                  }}
                  className={`px-2.5 py-1 rounded-full text-[10px] font-mono transition-colors cursor-pointer whitespace-nowrap ${
                    isActive
                      ? 'bg-red-600/90 text-white border border-red-400/60'
                      : isDone
                      ? 'bg-white/15 text-zinc-200 border border-white/15 hover:bg-white/25'
                      : 'bg-black/45 text-zinc-400 border border-white/10 hover:text-white'
                  }`}
                >
                  {STAGE_LABELS[s]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => dismissIntro('hero')}
            className="shrink-0 text-xs sm:text-sm font-medium text-white/90 hover:text-white px-3 py-1.5 rounded-lg hover:bg-white/10 transition-colors cursor-pointer"
          >
            Skip intro
          </button>
        </div>
      )}
    </div>
  );
};
