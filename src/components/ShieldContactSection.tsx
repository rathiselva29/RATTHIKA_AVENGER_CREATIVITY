import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import {
  MessageSquare,
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Instagram,
  Linkedin,
  FileText,
  CheckCircle2,
  Sparkles,
  X,
  Crown,
  GitMerge,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import lokiCutout from '../assets/images/loki_cutout.png';

const LokiTransformingQuote: React.FC<{ replayKey: number }> = ({ replayKey }) => {
  const containerRef = useRef<HTMLSpanElement | null>(null);
  const [phase, setPhase] = useState<0 | 1 | 2>(0);
  const [hasEntered, setHasEntered] = useState<boolean>(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasEntered) return;

    setPhase(0);
    const strikeTimer = window.setTimeout(() => setPhase(1), 850);
    const revealTimer = window.setTimeout(() => setPhase(2), 1450);

    return () => {
      window.clearTimeout(strikeTimer);
      window.clearTimeout(revealTimer);
    };
  }, [hasEntered, replayKey]);

  const isStruck = phase >= 1;
  const showDeveloper = phase >= 2;

  return (
    <span ref={containerRef} className="inline">
      I KNOW WHAT KIND OF{' '}
      <span className="relative inline-block whitespace-nowrap align-baseline">
        <span
          className={`transition-colors duration-500 ${
            isStruck ? 'text-zinc-500' : 'text-white'
          }`}
        >
          GOD
        </span>
        <span
          aria-hidden="true"
          className={`pointer-events-none absolute left-[-3px] right-[-3px] top-1/2 h-[3px] sm:h-[4px] -translate-y-1/2 rounded-full bg-gradient-to-r from-red-500 via-amber-400 to-emerald-400 origin-left transition-transform duration-500 ease-out shadow-[0_0_10px_rgba(245,158,11,0.75)] ${
            isStruck ? 'scale-x-100' : 'scale-x-0'
          }`}
        />
      </span>
      <span
        className={`inline-block overflow-hidden whitespace-nowrap align-bottom transition-[max-width,opacity,transform,margin] duration-500 ease-out ${
          showDeveloper
            ? 'max-w-[320px] opacity-100 translate-y-0 ml-2'
            : 'max-w-0 opacity-0 translate-y-1 ml-0'
        }`}
      >
        <span className="bg-gradient-to-r from-emerald-300 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
          DEVELOPER
        </span>
      </span>{' '}
      I NEED TO BE — FOR YOU, FOR ALL OF US.
    </span>
  );
};

interface TimelineStrand {
  id: string;
  hero: string;
  section: string;
  summary: string;
  color: string;
  sectionId: string;
  side: 'left' | 'right';
}

const LOKI_TIMELINE_STRANDS: TimelineStrand[] = [
  {
    id: 'iron-man',
    hero: 'Iron Man · Home',
    section: 'Web Systems',
    summary: 'High-speed React & modern digital brand architecture',
    color: '#F59E0B',
    sectionId: 'hero',
    side: 'left',
  },
  {
    id: 'captain-america',
    hero: 'Cap · About Me',
    section: 'Foundation',
    summary: '8.2 CGPA CSE & Co-Founder reliability at SoRa',
    color: '#3B82F6',
    sectionId: 'about',
    side: 'left',
  },
  {
    id: 'spider-man',
    hero: 'Spider-Man · Projects',
    section: 'Live Orbit',
    summary: 'VY Enterprises, Artika Creations, HabitFlow & Safety IoT',
    color: '#EF4444',
    sectionId: 'projects',
    side: 'left',
  },
  {
    id: 'thor',
    hero: 'Thor · Growth',
    section: 'Digital Marketing',
    summary: 'Logos, Meta/Google Ads, SEO, AEO, GEO & Meesho/Justdial',
    color: '#F59E0B',
    sectionId: 'marketing',
    side: 'right',
  },
  {
    id: 'hulk',
    hero: 'Hulk · Tech Stack',
    section: 'Gamma Motion',
    summary: 'AI workflows, VS Code, GitHub, Python & Cloud APIs',
    color: '#10B981',
    sectionId: 'skills',
    side: 'right',
  },
  {
    id: 'hawkeye',
    hero: 'Hawkeye · Packages',
    section: 'Client Tiers',
    summary: 'Targeted starter to complete brand execution bundles',
    color: '#A855F7',
    sectionId: 'services',
    side: 'right',
  },
];

export const ShieldContactSection: React.FC = () => {
  const [name, setName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [category, setCategory] = useState<string>('Business Starter Package');
  const [timeline, setTimeline] = useState<string>('Within 2-4 Weeks');
  const [message, setMessage] = useState<string>('');
  const [isSubmitted, setIsSubmitted] = useState<boolean>(false);
  const [showCvModal, setShowCvModal] = useState<boolean>(false);
  const [focusedStrand, setFocusedStrand] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    soundEffects.playAssembleFanfare();
    setIsSubmitted(true);

    // Prepare WhatsApp Message
    const text = `*Loki Timeline Convergence Inquiry*\n*From:* ${name}\n*Email:* ${email}\n*Package/Protocol:* ${category}\n*Timeline:* ${timeline}\n*Vision:* ${message}`;
    const waUrl = `https://wa.me/917397732494?text=${encodeURIComponent(text)}`;

    setTimeout(() => {
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    }, 700);
  };

  const handleOpenCvModal = () => {
    soundEffects.playShieldClink();
    setShowCvModal(true);
  };

  const [quoteReplayKey, setQuoteReplayKey] = useState<number>(0);
  const handleReplayQuote = useCallback(() => {
    soundEffects.playAssembleFanfare();
    setQuoteReplayKey((k) => k + 1);
  }, []);

  const activeStrandObj = LOKI_TIMELINE_STRANDS.find((s) => s.id === focusedStrand) || null;

  return (
    <section
      id="contact"
      className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-emerald-950/30 to-black border-t border-emerald-900/40 overflow-hidden"
    >
      {/* Static lightweight Loki emerald & gold ambient glows */}
      <div aria-hidden="true" className="absolute top-16 left-[8%] w-[320px] sm:w-[460px] h-[320px] sm:h-[460px] bg-radial from-emerald-500/16 to-transparent rounded-full pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-10 right-[8%] w-[320px] sm:w-[440px] h-[320px] sm:h-[440px] bg-radial from-amber-400/12 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6 sm:mb-10">
          <div className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-1 sm:py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-emerald-400/40 text-[9px] sm:text-xs font-mono text-emerald-300 mb-2 sm:mb-3">
            <Crown className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400" />
            <span className="font-bold tracking-wider uppercase">07 // LOKI PROTOCOL · CONVERGENCE HUB</span>
          </div>
          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
            All Timelines Gather Here.{' '}
            <span className="bg-gradient-to-r from-emerald-300 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
              Let&apos;s Weave Your Next Story.
            </span>
          </h2>
          <p className="mt-2 sm:mt-3 text-xs sm:text-base text-zinc-300">
            Web development, digital marketing, and AI skills — united in one direct line to Cillian Murply.
          </p>
        </div>

        {/* Loki Famous Popping Dialogue */}
        <div className="max-w-3xl mx-auto mb-10 flex justify-center">
          <ComicDialogueBubble
            character="Loki · God of Stories"
            heroEmoji="👑"
            primaryQuote="I KNOW WHAT KIND OF DEVELOPER I NEED TO BE — FOR YOU, FOR ALL OF US."
            quoteNode={<LokiTransformingQuote replayKey={quoteReplayKey} />}
            subQuote="Gathering every strand — Iron Man engineering, Cap discipline, Natasha growth, Hulk tech, Hawkeye focus, and Spider-Man craft — woven into one thriving collaboration."
            accentColor="#10B981"
            bgGradient="from-emerald-950/90 via-zinc-950 to-amber-950/50"
            onAudioPlay={handleReplayQuote}
          />
        </div>

        {/* FLOATING GLASS LOOM WIDGET: Loki Gathers & Combines All 6 Avenger Timeline Lines */}
        <div className="relative mb-8 sm:mb-12 p-3 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-emerald-400/25 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-500/8 via-amber-400/8 to-emerald-500/8 pointer-events-none" />

          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-1 sm:gap-2 mb-3 sm:mb-5">
            <div className="flex items-center gap-1.5 sm:gap-2 text-[9px] sm:text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
              <GitMerge className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
              <span>Yggdrasil Timeline Loom · All 6 Lines</span>
            </div>
            <span className="text-[9px] sm:text-[11px] font-mono text-amber-300/90 truncate">
              {activeStrandObj ? `${activeStrandObj.hero}: ${activeStrandObj.summary}` : 'Tap any strand to jump'}
            </span>
          </div>

          <div className="relative z-10 grid grid-cols-12 gap-1.5 sm:gap-4 items-center">
            {/* Left 3 Timeline Strands */}
            <div className="col-span-4 space-y-1.5 sm:space-y-2.5">
              {LOKI_TIMELINE_STRANDS.filter((s) => s.side === 'left').map((strand) => {
                const isActive = focusedStrand === strand.id;
                return (
                  <button
                    key={strand.id}
                    type="button"
                    onMouseEnter={() => {
                      setFocusedStrand(strand.id);
                      soundEffects.playHudBeep();
                    }}
                    onMouseLeave={() => setFocusedStrand(null)}
                    onClick={() => {
                      document.getElementById(strand.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-2 sm:px-3.5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-2xl border transition-colors flex items-center justify-between gap-1 sm:gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.12] border-amber-300/60'
                        : 'bg-white/[0.04] border-white/10 hover:border-emerald-400/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style={{ backgroundColor: strand.color }} />
                        <span className="text-[8px] sm:text-xs font-bold text-white truncate">{strand.hero}</span>
                      </div>
                      <p className="hidden sm:block text-[11px] text-zinc-400 mt-0.5 line-clamp-1">{strand.summary}</p>
                    </div>
                    <span className="hidden md:inline text-[10px] font-mono text-emerald-300 shrink-0">{strand.section}</span>
                  </button>
                );
              })}
            </div>

            {/* Center Loki God of Stories PNG Gathering ALL 6 Portfolio Power Lines */}
            <div className="col-span-4 relative h-32 sm:h-56 flex items-center justify-center">
              <svg viewBox="0 0 320 200" className="w-full h-full overflow-visible">
                <defs>
                  <radialGradient id="lokiCoreGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.8" />
                    <stop offset="45%" stopColor="#FBBF24" stopOpacity="0.35" />
                    <stop offset="100%" stopColor="#059669" stopOpacity="0" />
                  </radialGradient>
                </defs>

                {/* Glowing Yggdrasil Sacred Nexus Aura behind Loki */}
                <circle cx="160" cy="100" r="88" fill="url(#lokiCoreGlow)" />

                {/* All 6 incoming portfolio section power strands flowing directly into Loki */}
                {[
                  { d: 'M 0 34 C 72 34, 102 100, 160 100', color: '#EF4444', id: 'iron-man' },
                  { d: 'M 0 100 C 68 100, 108 100, 160 100', color: '#3B82F6', id: 'captain-america' },
                  { d: 'M 0 166 C 72 166, 102 100, 160 100', color: '#F59E0B', id: 'thor' },
                  { d: 'M 320 34 C 248 34, 218 100, 160 100', color: '#10B981', id: 'hulk' },
                  { d: 'M 320 100 C 252 100, 212 100, 160 100', color: '#A855F7', id: 'hawkeye' },
                  { d: 'M 320 166 C 248 166, 218 100, 160 100', color: '#DC2626', id: 'spider-man' },
                ].map((line, idx) => {
                  const highlighted = focusedStrand === null || focusedStrand === line.id;
                  return (
                    <g key={line.id}>
                      <path
                        d={line.d}
                        fill="none"
                        stroke={line.color}
                        strokeOpacity={highlighted ? 0.45 : 0.12}
                        strokeWidth={focusedStrand === line.id ? 4 : 2.2}
                      />
                      <motion.path
                        d={line.d}
                        fill="none"
                        stroke={focusedStrand === line.id ? '#FBBF24' : line.color}
                        strokeWidth={focusedStrand === line.id ? 3.5 : 2.2}
                        strokeLinecap="round"
                        strokeDasharray="18 26"
                        animate={{ strokeDashoffset: [44, 0] }}
                        transition={{
                          duration: 1.6 + (idx % 3) * 0.25,
                          repeat: Infinity,
                          ease: 'linear',
                        }}
                        style={{ opacity: highlighted ? 1 : 0.2 }}
                      />
                    </g>
                  );
                })}

                <motion.circle
                  cx="160"
                  cy="100"
                  r="72"
                  fill="none"
                  stroke="#34D399"
                  strokeWidth="1.2"
                  strokeDasharray="7 6"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 16, repeat: Infinity, ease: 'linear' }}
                  style={{ transformOrigin: '160px 100px', opacity: 0.65 }}
                />
              </svg>

              {/* Loki PNG Cutout holding & uniting all 6 power strands! */}
              <img
                src={lokiCutout}
                alt="Loki uniting all portfolio section timelines"
                loading="lazy"
                decoding="async"
                className="absolute inset-0 m-auto w-28 sm:w-56 lg:w-64 h-24 sm:h-40 lg:h-44 object-contain pointer-events-none select-none animate-float-soft-slow"
              />

              {/* Subtle bottom label badge */}
              <div className="hidden sm:flex absolute -bottom-1 items-center gap-1.5 px-3 py-0.5 rounded-full bg-zinc-950/85 border border-emerald-400/40 pointer-events-none">
                <Crown className="w-3 h-3 text-amber-300" />
                <span className="text-[9px] font-mono font-black tracking-widest text-emerald-200 uppercase">
                  ALL 6 POWERS UNITED
                </span>
              </div>
            </div>

            {/* Right 3 Timeline Strands */}
            <div className="col-span-4 space-y-1.5 sm:space-y-2.5">
              {LOKI_TIMELINE_STRANDS.filter((s) => s.side === 'right').map((strand) => {
                const isActive = focusedStrand === strand.id;
                return (
                  <button
                    key={strand.id}
                    type="button"
                    onMouseEnter={() => {
                      setFocusedStrand(strand.id);
                      soundEffects.playHudBeep();
                    }}
                    onMouseLeave={() => setFocusedStrand(null)}
                    onClick={() => {
                      document.getElementById(strand.sectionId)?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className={`w-full text-left px-2 sm:px-3.5 py-1.5 sm:py-2.5 rounded-lg sm:rounded-2xl border transition-colors flex items-center justify-between gap-1 sm:gap-3 cursor-pointer ${
                      isActive
                        ? 'bg-white/[0.12] border-amber-300/60'
                        : 'bg-white/[0.04] border-white/10 hover:border-emerald-400/40'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 sm:gap-2">
                        <span className="w-1.5 h-1.5 sm:w-2.5 sm:h-2.5 rounded-full shrink-0" style={{ backgroundColor: strand.color }} />
                        <span className="text-[8px] sm:text-xs font-bold text-white truncate">{strand.hero}</span>
                      </div>
                      <p className="hidden sm:block text-[11px] text-zinc-400 mt-0.5 line-clamp-1">{strand.summary}</p>
                    </div>
                    <span className="hidden md:inline text-[10px] font-mono text-amber-300 shrink-0">{strand.section}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 2-Column Split: Side-by-Side Contact Widgets Left + Dispatch Form Right on Mobile & Desktop */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-6 lg:gap-8 items-stretch">
          {/* Left Column: Glass Detail Widgets */}
          <div className="col-span-5 flex flex-col justify-between gap-2 sm:gap-4 min-w-0">
            {/* Widget 1: WhatsApp Instant Thread */}
            <a
              href="https://wa.me/917397732494"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => soundEffects.playArrowLock()}
              className="group relative flex items-start gap-2 sm:gap-4 p-2.5 sm:p-5 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-emerald-400/25 hover:border-emerald-300/60 overflow-hidden transition-colors"
            >
              <div className="p-1.5 sm:p-3 rounded-lg sm:rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
                <MessageSquare className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </div>
              <div className="relative z-10 min-w-0">
                <div className="flex items-center gap-1 sm:gap-2">
                  <span className="text-[10px] sm:text-xs font-bold text-white truncate">WhatsApp</span>
                  <span className="hidden sm:inline text-[10px] font-mono px-2 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/40 text-emerald-300 uppercase font-bold">
                    Fastest
                  </span>
                </div>
                <div className="text-[9px] sm:text-base font-mono font-bold text-white mt-0.5 sm:mt-1 truncate">+91 73977 32494</div>
                <div className="hidden sm:block text-[11px] text-zinc-300 mt-0.5">Instant project &amp; job inquiry response</div>
              </div>
            </a>

            {/* Widget 2: Email Convergence Thread */}
            <a
              href="mailto:ratthikaratthika55@gmail.com"
              onClick={() => soundEffects.playHudBeep()}
              className="group relative flex items-start gap-2 sm:gap-4 p-2.5 sm:p-5 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-amber-400/20 hover:border-amber-300/60 overflow-hidden transition-colors"
            >
              <div className="p-1.5 sm:p-3 rounded-lg sm:rounded-2xl bg-amber-500/15 border border-amber-400/35 text-amber-300 shrink-0">
                <Mail className="w-3.5 h-3.5 sm:w-5 sm:h-5" />
              </div>
              <div className="relative z-10 min-w-0">
                <span className="text-[10px] sm:text-xs font-bold text-white block">Email</span>
                <div className="text-[9px] sm:text-sm font-mono font-semibold text-amber-200 mt-0.5 sm:mt-1 truncate">
                  ratthikaratthika55@gmail.com
                </div>
                <div className="hidden sm:block text-[11px] text-zinc-300 mt-0.5">Direct inbox · 24hr response SLA</div>
              </div>
            </a>

            {/* Widgets 3 & 4: Voice & Location Glass Mini-Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 sm:gap-4">
              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15">
                <div className="p-1.5 sm:p-2.5 w-fit rounded-lg sm:rounded-xl bg-white/[0.07] border border-white/15 text-emerald-300 mb-1.5 sm:mb-3">
                  <Phone className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-white block">Voice</span>
                <div className="text-[9px] sm:text-xs font-mono text-zinc-200 mt-0.5 truncate">+91 7397732494</div>
                <div className="hidden sm:block text-[10px] text-zinc-400 mt-0.5">Mon–Sat · 9AM–8PM IST</div>
              </div>

              <div className="p-2.5 sm:p-4 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15">
                <div className="p-1.5 sm:p-2.5 w-fit rounded-lg sm:rounded-xl bg-white/[0.07] border border-white/15 text-amber-300 mb-1.5 sm:mb-3">
                  <MapPin className="w-3 h-3 sm:w-4 sm:h-4" />
                </div>
                <span className="text-[10px] sm:text-xs font-bold text-white block">Location</span>
                <div className="text-[9px] sm:text-xs text-zinc-200 mt-0.5 truncate">Neyveli, TN</div>
                <div className="hidden sm:block text-[10px] text-zinc-400 mt-0.5">Remote &amp; Real-Time Ready</div>
              </div>
            </div>

            {/* Widget 5: Social Nexus & CV Glass Card */}
            <div className="p-2.5 sm:p-5 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15">
              <div className="flex items-center justify-between gap-1 mb-2 sm:mb-4">
                <span className="hidden sm:inline text-xs font-mono text-emerald-300 uppercase font-bold tracking-wider">
                  Social Nexus Portals
                </span>
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <a
                    href="https://github.com/rathiselva29"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/[0.06] hover:bg-emerald-500/20 border border-white/15 text-zinc-200 hover:text-white transition-colors"
                    title="GitHub"
                  >
                    <Github className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                  <a
                    href="https://linkedin.com/in/ratthika-s29"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/[0.06] hover:bg-emerald-500/20 border border-white/15 text-zinc-200 hover:text-white transition-colors"
                    title="LinkedIn"
                  >
                    <Linkedin className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                  <a
                    href="https://instagram.com/rathii__selva"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-white/[0.06] hover:bg-amber-500/20 border border-white/15 text-zinc-200 hover:text-white transition-colors"
                    title="Instagram"
                  >
                    <Instagram className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                  </a>
                </div>
              </div>

              <button
                onClick={handleOpenCvModal}
                className="w-full py-2 sm:py-3 rounded-lg sm:rounded-2xl bg-white/[0.07] hover:bg-emerald-500/20 text-white border border-emerald-400/30 font-bold text-[9px] sm:text-xs flex items-center justify-center gap-1 sm:gap-2 transition-colors cursor-pointer"
              >
                <FileText className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
                <span className="sm:hidden">View CV</span>
                <span className="hidden sm:inline">View &amp; Print Official CV Summary</span>
              </button>
            </div>
          </div>

          {/* Right Column: Interactive Loki Convergence Form */}
          <div className="col-span-7 p-3 sm:p-8 rounded-xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-emerald-400/25 shadow-[0_20px_48px_-14px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.2)] flex flex-col justify-between relative overflow-hidden min-w-0">
            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-1 mb-3 sm:mb-6 pb-2 sm:pb-3.5 border-b border-white/10">
                <div className="flex items-center gap-1.5 text-[9px] sm:text-xs font-mono text-emerald-300 font-bold uppercase tracking-wider">
                  <Sparkles className="w-3 h-3 sm:w-4 sm:h-4 text-amber-300 shrink-0" />
                  <span>WEAVE BRIEF</span>
                </div>
                <span className="text-[11px] font-mono text-amber-300/90 px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/10">
                  ALL TIMELINES · SECURE DISPATCH
                </span>
              </div>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-white/[0.06] backdrop-blur-xl border border-emerald-400/40 text-center">
                  <CheckCircle2 className="w-12 h-12 text-emerald-400 mx-auto mb-3" />
                  <h3 className="text-xl font-bold text-white">Timeline Convergence Initiated!</h3>
                  <p className="text-xs sm:text-sm text-zinc-300 mt-2 max-w-md mx-auto">
                    Opening WhatsApp transmission directly with Cillian Murply. If your browser blocked popups, tap below to connect directly:
                  </p>
                  <a
                    href={`https://wa.me/917397732494?text=${encodeURIComponent(
                      `Hi Cillian Murply, I sent a timeline brief regarding ${category}.`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 mt-4 px-6 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-amber-400 text-zinc-950 font-black text-xs shadow-lg"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>Open WhatsApp (+91 73977 32494)</span>
                  </a>
                  <div className="mt-4">
                    <button
                      onClick={() => setIsSubmitted(false)}
                      className="text-xs text-zinc-400 hover:text-white underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-zinc-200 block mb-1.5">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Loki Laufeyson / Alex Johnson"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 backdrop-blur-md border border-white/15 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-200 block mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 backdrop-blur-md border border-white/15 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-mono text-zinc-200 block mb-1.5">
                        Project Category / Protocol
                      </label>
                      <select
                        value={category}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-white/15 text-white text-xs focus:outline-none focus:border-emerald-400 transition-colors"
                      >
                        <option value="Business Starter Package">Business Starter Package (Level 01)</option>
                        <option value="Business Growth Package">Business Growth Package (Level 02)</option>
                        <option value="Complete Digital Presence">Complete Digital Presence (Level 03)</option>
                        <option value="Digital Marketing & Modern Website">Digital Marketing &amp; Modern Website (Logo to Website)</option>
                        <option value="Real-Time Environment Job Interview">Real-Time Environment Job Interview (Full-Time Role)</option>
                        <option value="Artika Gallery Keepsake Commission">Artika Gallery Keepsake Commission</option>
                      </select>
                    </div>

                    <div>
                      <label className="text-xs font-mono text-zinc-200 block mb-1.5">
                        Target Timeline
                      </label>
                      <select
                        value={timeline}
                        onChange={(e) => setTimeline(e.target.value)}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-zinc-950/90 backdrop-blur-md border border-white/15 text-white text-xs focus:outline-none focus:border-emerald-400 transition-colors"
                      >
                        <option value="Immediate / Rapid (1-2 Weeks)">Immediate / Rapid (1-2 Weeks)</option>
                        <option value="Within 2-4 Weeks">Within 2-4 Weeks</option>
                        <option value="Within 1-2 Months">Within 1-2 Months</option>
                        <option value="Flexible Exploration">Flexible Exploration</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-xs font-mono text-zinc-200 block mb-1.5">
                      Mission Vision &amp; Requirements *
                    </label>
                    <textarea
                      required
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Combine your digital marketing goals, animated website needs, or job role requirements here..."
                      className="w-full px-3.5 py-2.5 rounded-xl bg-black/35 backdrop-blur-md border border-white/15 text-white text-xs placeholder:text-zinc-500 focus:outline-none focus:border-emerald-400 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-amber-400 hover:from-emerald-400 hover:to-amber-300 text-zinc-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all shadow-lg shadow-emerald-950/70 hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Weave &amp; Launch WhatsApp Transmission</span>
                  </button>
                </form>
              )}
            </div>

            <div className="relative z-10 mt-3 sm:mt-6 pt-2.5 sm:pt-4 border-t border-white/10 flex items-center justify-between text-[8px] sm:text-[11px] text-zinc-400 font-mono">
              <span className="truncate">👑 LOKI LOOM NEXUS</span>
              <span className="hidden sm:inline">NEYVELI · GLOBAL REMOTE</span>
            </div>
          </div>
        </div>
      </div>

      {/* Glass CV Modal */}
      {showCvModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-xl">
          <div className="relative w-full max-w-2xl bg-zinc-950/90 backdrop-blur-2xl border border-emerald-400/30 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]">
            <div className="flex items-center justify-between px-6 py-4 bg-white/[0.04] border-b border-white/10">
              <h3 className="text-sm font-mono font-bold text-emerald-300 uppercase">
                Curriculum Vitae // Cillian Murply
              </h3>
              <button
                onClick={() => setShowCvModal(false)}
                className="p-1.5 text-zinc-400 hover:text-white rounded-lg cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto space-y-4 text-xs text-zinc-300">
              <div className="border-b border-white/10 pb-4">
                <h4 className="text-lg font-bold text-white">{PORTFOLIO_DATA.profile.name}</h4>
                <p className="text-emerald-300 font-mono">{PORTFOLIO_DATA.profile.role} · {PORTFOLIO_DATA.profile.organization}</p>
                <p className="text-zinc-400 mt-1">Neyveli, Tamil Nadu · {PORTFOLIO_DATA.profile.phone} · {PORTFOLIO_DATA.profile.email}</p>
              </div>

              <div>
                <h5 className="font-mono text-amber-300 uppercase font-bold mb-2">Education</h5>
                <p className="font-semibold text-white">B.E. Computer Science and Engineering (8.2 CGPA)</p>
                <p className="text-zinc-400">MAM College of Engineering, Anna University (2022 – 2026)</p>
              </div>

              <div>
                <h5 className="font-mono text-amber-300 uppercase font-bold mb-2">Experience</h5>
                <ul className="space-y-2">
                  <li>
                    <strong className="text-white">Co-Founder</strong> — SoRa Innovative Solution (Jan 2026 – Present)
                    <p className="text-zinc-400">Web development, branding, digital marketing, client management.</p>
                  </li>
                  <li>
                    <strong className="text-white">Modern Web Developer Intern</strong> — The Mind IT (Jul 2024 – Aug 2024)
                    <p className="text-zinc-400">React.js, UI architecture, API integration, responsive systems.</p>
                  </li>
                  <li>
                    <strong className="text-white">AI/ML Intern</strong> — NoviTech (Mar 2024 – Apr 2024)
                    <p className="text-zinc-400">Python preprocessing, machine learning algorithms, model validation.</p>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="font-mono text-amber-300 uppercase font-bold mb-2">Honors</h5>
                <p>• Zone Level Handball Champion (Under-17)</p>
                <p>• English Typewriting Junior Level Certification</p>
                <p>• Drone Technology UAV Avionics (Jet Aerospace)</p>
              </div>
            </div>

            <div className="p-4 bg-white/[0.04] border-t border-white/10 flex justify-between items-center">
              <span className="text-[11px] text-zinc-400">Verified Credentials</span>
              <button
                onClick={() => window.print()}
                className="px-4 py-2 bg-gradient-to-r from-emerald-500 to-amber-400 text-zinc-950 rounded-xl font-black text-xs cursor-pointer"
              >
                Print / Save PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
