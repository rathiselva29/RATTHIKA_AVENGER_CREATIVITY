import React, { useId, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sliders, Database, Radio, Sparkles, Code2, TrendingUp, Bot } from 'lucide-react';
import { PORTFOLIO_DATA, SkillItem } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import { HulkGammaFissure } from './AvengerCharacterEffects';
import { BruceToHulkTransformation } from './BruceToHulkTransformation';
import hulkCutout from '../assets/images/hulk_cutout.png';

interface GlassToolCluster {
  id: string;
  title: string;
  subtitle: string;
  accentFrom: string;
  accentTo: string;
  badgeColor: string;
  icon: React.ReactNode;
  items: { name: string; role: string }[];
  motionType: 'wave' | 'orbit' | 'chart' | 'radar';
}

const TOOL_CLUSTERS: GlassToolCluster[] = [
  {
    id: 'languages-core',
    title: 'Languages & Web Core',
    subtitle: 'Interactive Frontend Architecture',
    accentFrom: 'from-emerald-400/20',
    accentTo: 'to-cyan-400/10',
    badgeColor: 'text-emerald-300 border-emerald-400/30 bg-emerald-500/10',
    icon: <Code2 className="w-5 h-5 text-emerald-300" />,
    motionType: 'orbit',
    items: [
      { name: 'React 19', role: 'UI Engine' },
      { name: 'TypeScript', role: 'Strict Types' },
      { name: 'JavaScript ES6+', role: 'Core Logic' },
      { name: 'Tailwind CSS', role: 'Glass & UI' },
      { name: 'HTML5 / CSS3', role: '60fps Motion' },
      { name: 'Python', role: 'ML & Scripts' },
      { name: 'C++', role: 'IoT Firmware' },
    ],
  },
  {
    id: 'ai-dev-tools',
    title: 'AI Tools & Hands-On Dev Suite',
    subtitle: 'Daily VS Code, GitHub & AI Workflows',
    accentFrom: 'from-cyan-400/20',
    accentTo: 'to-blue-500/10',
    badgeColor: 'text-cyan-300 border-cyan-400/30 bg-cyan-500/10',
    icon: <Bot className="w-5 h-5 text-cyan-300" />,
    motionType: 'wave',
    items: [
      { name: 'VS Code', role: 'Daily IDE' },
      { name: 'Git & GitHub', role: 'Version Ctrl' },
      { name: 'ChatGPT', role: 'Copy & Strategy' },
      { name: 'Gemini AI', role: 'Multimodal Dev' },
      { name: 'Midjourney', role: 'Visual Assets' },
      { name: 'Canva AI', role: 'Ad Creatives' },
      { name: 'Vercel Edge', role: 'Cloud Deploy' },
    ],
  },
  {
    id: 'marketing-platforms',
    title: 'Digital Marketing & Platforms',
    subtitle: 'Ads, Search Dominance & Listings',
    accentFrom: 'from-lime-400/20',
    accentTo: 'to-emerald-500/10',
    badgeColor: 'text-lime-300 border-lime-400/30 bg-lime-500/10',
    icon: <TrendingUp className="w-5 h-5 text-lime-300" />,
    motionType: 'chart',
    items: [
      { name: 'Meta Ads', role: 'FB & IG Leads' },
      { name: 'Google Ads', role: 'Search & Display' },
      { name: 'SEO / AEO / GEO', role: 'AI Search Rank' },
      { name: 'Search Console', role: 'Indexing' },
      { name: 'Meesho Seller', role: 'E-Commerce' },
      { name: 'Justdial', role: 'Local B2B' },
      { name: 'Google Business', role: 'Maps Pack' },
    ],
  },
  {
    id: 'backend-iot',
    title: 'Backend, Databases & IoT Gear',
    subtitle: 'APIs, Data Stores & Edge Hardware',
    accentFrom: 'from-teal-400/20',
    accentTo: 'to-indigo-500/10',
    badgeColor: 'text-teal-300 border-teal-400/30 bg-teal-500/10',
    icon: <Database className="w-5 h-5 text-teal-300" />,
    motionType: 'radar',
    items: [
      { name: 'Node.js & Express', role: 'REST APIs' },
      { name: 'MySQL', role: 'Relational DB' },
      { name: 'PostgreSQL', role: 'Cloud SQL' },
      { name: 'Firebase', role: 'Realtime Sync' },
      { name: 'IndexedDB PWA', role: 'Offline Store' },
      { name: 'WhatsApp API', role: 'RFQ Funnels' },
      { name: 'ESP8266 & GPS', role: 'Safety IoT' },
    ],
  },
];

type GlassSkillProps = Omit<SkillItem, 'category'> & { category: string };

// Reusable Interactive Frosted Glass Card with cursor specular reflection
const GlassSkillCard: React.FC<{ skill: GlassSkillProps; index: number; gammaBoost: number }> = ({
  skill,
  index,
  gammaBoost,
}) => {
  const rawGradId = useId();
  const gradId = `glassSkillGrad-${rawGradId.replace(/[^a-zA-Z0-9_-]/g, '')}`;
  const [hoverSpot, setHoverSpot] = useState<{ x: number; y: number; active: boolean }>({
    x: 50,
    y: 50,
    active: false,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setHoverSpot({ x, y, active: true });
  };

  const displayLevel = Math.min(100, Math.round(skill.level * (0.85 + (gammaBoost / 100) * 0.15)));
  const radius = 18;
  const circumference = 2 * Math.PI * radius;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.3, delay: Math.min(index * 0.03, 0.2) }}
    >
      <div
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverSpot((prev) => ({ ...prev, active: false }))}
        className="relative group h-full p-3 sm:p-5 rounded-2xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15 hover:border-emerald-400/50 shadow-[0_14px_32px_-10px_rgba(0,0,0,0.65),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 animate-float-soft-slow"
        style={{ animationDelay: `${(index % 4) * 0.35}s` }}
      >
        {/* Dynamic cursor-tracked specular glass reflection */}
        <div
          className="hidden sm:block absolute inset-0 pointer-events-none transition-opacity duration-300"
          style={{
            opacity: hoverSpot.active ? 1 : 0,
            background: `radial-gradient(220px circle at ${hoverSpot.x}% ${hoverSpot.y}%, rgba(52, 211, 153, 0.16), rgba(56, 189, 248, 0.06) 45%, transparent 75%)`,
          }}
        />

        <div className="relative z-10 flex items-center justify-between gap-2 mb-2 sm:mb-3.5">
          <div className="min-w-0">
            <span className="text-[8px] sm:text-[10px] font-mono text-emerald-300/90 uppercase tracking-wider block truncate">
              {skill.category}
            </span>
            <span className="text-xs sm:text-base font-bold text-white leading-snug block">
              {skill.name}
            </span>
          </div>

          {/* Kinetic Radial SVG Progress Ring */}
          <div className="relative w-9 h-9 sm:w-12 sm:h-12 shrink-0 flex items-center justify-center">
            <svg className="w-9 h-9 sm:w-12 sm:h-12 -rotate-90" viewBox="0 0 44 44">
              <circle
                cx="22"
                cy="22"
                r={radius}
                stroke="rgba(255,255,255,0.12)"
                strokeWidth="3"
                fill="none"
              />
              <circle
                cx="22"
                cy="22"
                r={radius}
                stroke={`url(#${gradId})`}
                strokeWidth="3.2"
                strokeLinecap="round"
                fill="none"
                strokeDasharray={circumference}
                strokeDashoffset={circumference * (1 - displayLevel / 100)}
                className="transition-[stroke-dashoffset] duration-500 ease-out"
              />
              <defs>
                <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#34D399" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
            </svg>
            <span className="absolute text-[9px] sm:text-[11px] font-mono font-bold text-emerald-300 tabular-nums">
              {displayLevel}%
            </span>
          </div>
        </div>

        {/* Liquid Glass Progress Track */}
        <div className="relative z-10 w-full h-1.5 sm:h-2 bg-white/10 rounded-full overflow-hidden mb-2 sm:mb-3 border border-white/10">
          <div
            className="h-full bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-400 rounded-full transition-[width] duration-500 ease-out"
            style={{ width: `${displayLevel}%` }}
          />
        </div>

        <p className="relative z-10 text-[9px] sm:text-xs text-zinc-300/90 leading-snug sm:leading-relaxed">
          {skill.description}
        </p>
      </div>
    </motion.div>
  );
};

export const HulkSkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [gammaLevel, setGammaLevel] = useState<number>(95);
  const heroData = PORTFOLIO_DATA.avengers.find((h) => h.id === 'hulk') || PORTFOLIO_DATA.avengers[4]; // The Hulk

  const categories = ['All', 'Frontend', 'Backend', 'Programming', 'Design & SEO', 'AI & Tools'];

  const filteredSkills =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === selectedCategory);

  const handleGammaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setGammaLevel(val);
  };

  const eqBars = [0.55, 0.88, 0.65, 1, 0.72, 0.92, 0.6, 0.85, 0.7, 0.96, 0.68, 0.82];

  return (
    <section
      id="skills"
      className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-emerald-950/25 to-[#090b10] border-t border-zinc-900 overflow-hidden"
    >
      {/* Subtle Roaring Hulk PNG Atmospheric Backdrop */}
      <img
        src={hulkCutout}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute -right-12 top-28 w-[260px] sm:w-[440px] opacity-[0.12] mix-blend-screen object-contain"
      />

      {/* Lightweight static radial refraction glows (replaces costly animated blur-[120px] layers) */}
      <div aria-hidden="true" className="absolute top-20 left-[8%] w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] bg-radial from-emerald-500/16 to-transparent rounded-full pointer-events-none" />
      <div aria-hidden="true" className="absolute bottom-20 right-[6%] w-[360px] sm:w-[480px] h-[360px] sm:h-[480px] bg-radial from-cyan-500/14 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 gap-2 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-white/[0.06] backdrop-blur-md border border-emerald-400/35 text-[10px] sm:text-xs font-mono text-emerald-300 mb-2 sm:mb-3">
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-lime-300" />
              <span className="font-bold tracking-wider uppercase">05 // {heroData.name} Protocol</span>
              <span className="text-zinc-500 hidden sm:inline">·</span>
              <span className="text-emerald-200 font-semibold hidden sm:inline">Glass Widget Stack</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              Glass Widget Arsenal &amp; Gamma Tech Stack
            </h2>
          </div>
          <p className="text-xs sm:text-base text-zinc-300 max-w-sm">
            My core stack across code, AI tools, ads, and databases.
          </p>
        </div>

        {/* Famous Hulk Dialogue Popping Bubble */}
        <div className="mb-5 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <ComicDialogueBubble
            character="Bruce Banner · The Incredible Hulk"
            heroEmoji="🧪"
            primaryQuote="THAT'S MY SECRET, CAP: I'M ALWAYS BUILDING."
            subQuote="HULK SMASH COMPUTE! Heavy data processing routines, machine learning classification algorithms, and ultra-scalable backend throughput."
            accentColor="#10B981"
            bgGradient="from-emerald-950/90 via-zinc-950 to-zinc-900"
            className="!my-1 sm:!my-4"
            onAudioPlay={() => soundEffects.playHudBeep()}
          />
          <div className="hidden sm:block">
            <HulkGammaFissure />
          </div>
        </div>

        {/* Interactive Bruce Banner into Hulk Transformation Glass Widget */}
        <BruceToHulkTransformation />

        {/* GLASS WIDGET 1: Interactive Gamma Overclock Regulator */}
        <div className="relative p-3.5 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15 mb-6 sm:mb-10 shadow-[0_18px_40px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.18)] overflow-hidden animate-float-soft-slow">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 sm:gap-6">
            <div>
              <div className="flex flex-wrap items-center gap-1.5 sm:gap-2 text-[10px] sm:text-xs font-mono text-emerald-300 font-bold uppercase">
                <Sliders className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-lime-300" />
                <span>Gamma Overclock Widget</span>
                <span className="text-zinc-500">·</span>
                <span className="text-white font-bold tabular-nums">{gammaLevel}%</span>
              </div>
              <p className="text-[10px] sm:text-xs text-zinc-300 mt-0.5 sm:mt-1">
                Slide to tune stack performance metrics.
              </p>
            </div>

            <div className="flex items-center gap-3 sm:gap-4 w-full lg:w-auto">
              <div className="hidden sm:flex items-end gap-1 h-8 px-3 py-1 rounded-2xl bg-black/30 border border-white/10">
                {eqBars.map((scale, bIdx) => (
                  <div
                    key={bIdx}
                    className="w-1.5 rounded-full bg-gradient-to-t from-emerald-500 via-lime-400 to-cyan-300 transition-[height] duration-300"
                    style={{ height: `${Math.max(8, Math.round(scale * (gammaLevel * 0.24)))}px` }}
                  />
                ))}
              </div>

              <div className="w-full sm:w-64 flex items-center">
                <input
                  type="range"
                  min="50"
                  max="100"
                  value={gammaLevel}
                  onChange={handleGammaChange}
                  className="w-full accent-emerald-400 cursor-pointer"
                />
              </div>
            </div>
          </div>

          {/* 4 Nested Glass Micro-Metric Widgets side-by-side on mobile too */}
          <div className="grid grid-cols-4 gap-1.5 sm:gap-3 mt-3.5 sm:mt-6 pt-3 sm:pt-5 border-t border-white/10">
            {[
              { label: 'LATENCY', value: gammaLevel > 80 ? '<0.8s' : '1.2s' },
              { label: 'TYPES', value: 'Strict TS' },
              { label: 'ML', value: 'NoviTech' },
              { label: 'FPS', value: '60 FPS' },
            ].map((item, mIdx) => (
              <div
                key={mIdx}
                className="p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-white/[0.045] border border-white/15 min-w-0"
              >
                <span className="text-[7px] sm:text-[10px] font-mono text-zinc-400 block truncate">{item.label}</span>
                <span className="text-[11px] sm:text-xl font-bold font-mono text-emerald-300 tabular-nums mt-0.5 block truncate">
                  {item.value}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* GLASS WIDGET 2: Tools, Languages & Platforms — 2-Column Side-by-Side on Mobile! */}
        <div className="mb-8 sm:mb-12">
          <div className="mb-3.5 sm:mb-5">
            <h3 className="text-lg sm:text-2xl font-black text-white tracking-tight">
              Languages, Tools &amp; Platform Glass Widgets
            </h3>
            <p className="text-[10px] sm:text-sm text-zinc-400 mt-0.5">
              Hover widgets for interactive glass light and motion.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-5 lg:gap-6">
            {TOOL_CLUSTERS.map((cluster, cIdx) => (
              <div
                key={cluster.id}
                className="relative group p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-white/15 hover:border-emerald-400/50 shadow-[0_16px_36px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden transition-all duration-300 hover:-translate-y-1.5 animate-float-soft min-w-0"
                style={{ animationDelay: `${cIdx * 0.4}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cluster.accentFrom} ${cluster.accentTo} opacity-45 group-hover:opacity-70 transition-opacity duration-300 pointer-events-none`}
                />

                <div className="relative z-10 flex items-start justify-between gap-2 mb-3 sm:mb-5">
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <div className="p-1.5 sm:p-3 rounded-lg sm:rounded-2xl bg-white/[0.08] border border-white/20 shrink-0">
                      {cluster.icon}
                    </div>
                    <div className="min-w-0">
                      <h4 className="text-[11px] sm:text-base lg:text-lg font-black text-white leading-tight">
                        {cluster.title}
                      </h4>
                      <span className="hidden sm:block text-xs text-zinc-300 font-mono truncate">
                        {cluster.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Animated Motion Graphic SVG (desktop/tablet) */}
                  <div className="hidden md:flex w-20 h-11 rounded-xl bg-black/30 border border-white/10 items-center justify-center overflow-hidden shrink-0">
                    {cluster.motionType === 'orbit' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <ellipse cx="40" cy="22" rx="28" ry="11" fill="none" stroke="rgba(52,211,153,0.4)" strokeWidth="1" />
                        <ellipse cx="40" cy="22" rx="16" ry="15" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
                        <circle cx="40" cy="22" r="4" fill="#34D399" />
                        <circle cx="68" cy="22" r="3" fill="#38BDF8" />
                      </svg>
                    )}
                    {cluster.motionType === 'wave' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <path d="M4 22 Q 16 8, 28 22 T 52 22 T 76 22" fill="none" stroke="#38BDF8" strokeWidth="2" strokeLinecap="round" />
                        <path d="M4 26 Q 18 38, 32 22 T 60 22 T 76 26" fill="none" stroke="rgba(163,230,53,0.65)" strokeWidth="1.5" strokeLinecap="round" />
                      </svg>
                    )}
                    {cluster.motionType === 'chart' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <path d="M8 35 L 24 27 L 38 30 L 54 16 L 72 9" fill="none" stroke="#A3E635" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
                        <circle cx="72" cy="9" r="3.2" fill="#A3E635" />
                      </svg>
                    )}
                    {cluster.motionType === 'radar' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <circle cx="40" cy="22" r="14" fill="none" stroke="rgba(45,212,191,0.3)" strokeWidth="1" />
                        <circle cx="40" cy="22" r="8" fill="none" stroke="#2DD4BF" strokeWidth="1.5" />
                        <circle cx="40" cy="22" r="3" fill="#2DD4BF" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Frosted Micro-Chips Grid (zero per-chip JS animation loops!) */}
                <div className="relative z-10 flex flex-wrap gap-1 sm:gap-2">
                  {cluster.items.map((tool) => (
                    <div
                      key={tool.name}
                      onMouseEnter={() => soundEffects.playHudBeep()}
                      className="px-1.5 sm:px-3 py-1 sm:py-1.5 rounded-lg sm:rounded-xl bg-white/[0.06] hover:bg-white/[0.14] border border-white/15 hover:border-white/35 flex items-center gap-1 sm:gap-2 cursor-default transition-colors"
                    >
                      <span className="text-[9px] sm:text-xs font-bold text-white whitespace-nowrap">{tool.name}</span>
                      <span className={`hidden sm:inline text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${cluster.badgeColor} whitespace-nowrap`}>
                        {tool.role}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* GLASS WIDGET 3: Animated Segmented Filter */}
        <div className="flex items-center gap-1 sm:gap-2 mb-5 sm:mb-8 p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-white/[0.04] backdrop-blur-md border border-white/10 w-full sm:w-fit overflow-x-auto">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  soundEffects.playHudBeep();
                }}
                className={`relative px-2.5 sm:px-4 py-1.5 sm:py-2 text-[10px] sm:text-xs font-mono font-semibold rounded-lg sm:rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="hulkGlassTabHighlight"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-600/90 to-teal-500/90 border border-emerald-300/40"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Frosted Glass Skill Grid — 2 Columns Side-by-Side on Mobile! */}
        <motion.div layout className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5">
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill, idx) => (
              <GlassSkillCard
                key={skill.name}
                skill={skill}
                index={idx}
                gammaBoost={gammaLevel}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        {/* GLASS WIDGET 4: Hardware IoT Research Panel */}
        <div className="mt-6 sm:mt-10 p-3.5 sm:p-7 rounded-2xl sm:rounded-3xl bg-white/[0.048] backdrop-blur-md border border-emerald-400/25 shadow-[0_16px_40px_-12px_rgba(0,0,0,0.65)] flex flex-row items-center justify-between gap-3 sm:gap-6 relative overflow-hidden">
          <div className="flex items-start gap-2.5 sm:gap-4 relative z-10 min-w-0">
            <div className="p-2 sm:p-3.5 rounded-xl sm:rounded-2xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 shrink-0">
              <Radio className="w-4 h-4 sm:w-6 sm:h-6" />
            </div>
            <div className="min-w-0">
              <span className="text-[8px] sm:text-xs font-mono text-emerald-300 font-bold uppercase block truncate">
                EMBEDDED &amp; WOMEN SAFETY IOT
              </span>
              <h4 className="text-xs sm:text-lg font-bold text-white mt-0.5 leading-tight">
                ESP8266 Telemetry &amp; Panic Alert Engine
              </h4>
              <p className="hidden sm:block text-xs sm:text-sm text-zinc-300 mt-1 max-w-xl">
                ESP8266 + GPS safety prototype with instant cloud panic alerts.
              </p>
            </div>
          </div>

          <a
            href="#projects"
            onClick={() => soundEffects.playWebThwip()}
            className="relative z-10 px-2.5 sm:px-5 py-2 sm:py-2.5 rounded-lg sm:rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 text-[10px] sm:text-xs font-black whitespace-nowrap shrink-0 transition-colors"
          >
            <span className="sm:hidden">View IoT →</span>
            <span className="hidden sm:inline">Inspect IoT Hardware Orbit →</span>
          </a>
        </div>
      </div>
    </section>
  );
};
