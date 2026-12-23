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
      initial={{ opacity: 0, y: 20, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.92 }}
      transition={{ duration: 0.35, delay: index * 0.04, ease: [0.16, 1, 0.3, 1] }}
    >
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 3.6 + (index % 3) * 0.55,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: (index % 4) * 0.28,
        }}
        whileHover={{ y: -12, scale: 1.02 }}
        onMouseMove={handleMouseMove}
        onMouseLeave={() => setHoverSpot((prev) => ({ ...prev, active: false }))}
        className="relative group h-full p-5 rounded-3xl bg-white/[0.045] backdrop-blur-2xl border border-white/15 hover:border-emerald-400/50 shadow-[0_18px_42px_-10px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden transition-colors"
      >
      {/* Dynamic cursor-tracked specular glass reflection */}
      <div
        className="absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          opacity: hoverSpot.active ? 1 : 0,
          background: `radial-gradient(240px circle at ${hoverSpot.x}% ${hoverSpot.y}%, rgba(52, 211, 153, 0.18), rgba(56, 189, 248, 0.08) 45%, transparent 75%)`,
        }}
      />

      {/* Top Glass Sheen Diagonal Sweep */}
      <div className="pointer-events-none absolute -inset-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full group-hover:translate-x-[350%] transition-transform duration-1000 ease-out" />

      <div className="relative z-10 flex items-center justify-between gap-3 mb-3.5">
        <div>
          <span className="text-[10px] font-mono text-emerald-300/90 uppercase tracking-wider block">
            {skill.category}
          </span>
          <span className="text-sm sm:text-base font-bold text-white leading-snug">
            {skill.name}
          </span>
        </div>

        {/* Kinetic Radial SVG Progress Ring */}
        <div className="relative w-12 h-12 shrink-0 flex items-center justify-center">
          <svg className="w-12 h-12 -rotate-90" viewBox="0 0 44 44">
            <circle
              cx="22"
              cy="22"
              r={radius}
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="3"
              fill="none"
            />
            <motion.circle
              cx="22"
              cy="22"
              r={radius}
              stroke={`url(#${gradId})`}
              strokeWidth="3.2"
              strokeLinecap="round"
              fill="none"
              strokeDasharray={circumference}
              initial={{ strokeDashoffset: circumference }}
              whileInView={{ strokeDashoffset: circumference * (1 - displayLevel / 100) }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.9, delay: 0.1 + index * 0.04, ease: [0.16, 1, 0.3, 1] }}
            />
            <defs>
              <linearGradient id={gradId} x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#34D399" />
                <stop offset="100%" stopColor="#38BDF8" />
              </linearGradient>
            </defs>
          </svg>
          <span className="absolute text-[11px] font-mono font-bold text-emerald-300 tabular-nums">
            {displayLevel}%
          </span>
        </div>
      </div>

      {/* Liquid Glass Animated Progress Track */}
      <div className="relative z-10 w-full h-2 bg-white/10 rounded-full overflow-hidden mb-3 border border-white/10">
        <motion.div
          className="h-full bg-gradient-to-r from-emerald-400 via-lime-300 to-cyan-400 rounded-full relative overflow-hidden"
          initial={{ width: 0 }}
          whileInView={{ width: `${displayLevel}%` }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.85, delay: 0.1 + index * 0.04, ease: [0.16, 1, 0.3, 1] }}
        >
          {/* Animated internal shimmer beam */}
          <motion.div
            className="absolute inset-y-0 w-10 bg-gradient-to-r from-transparent via-white/60 to-transparent"
            animate={{ x: ['-40px', '280px'] }}
            transition={{ duration: 2.4, repeat: Infinity, ease: 'linear', delay: index * 0.2 }}
          />
        </motion.div>
      </div>

      <p className="relative z-10 text-xs text-zinc-300/90 leading-relaxed">
        {skill.description}
      </p>
      </motion.div>
    </motion.div>
  );
};

export const HulkSkillsSection: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [gammaLevel, setGammaLevel] = useState<number>(95);
  const heroData = PORTFOLIO_DATA.avengers[3]; // The Hulk

  const categories = ['All', 'Frontend', 'Backend', 'Programming', 'Design & SEO', 'AI & Tools'];

  const filteredSkills =
    selectedCategory === 'All'
      ? PORTFOLIO_DATA.skills
      : PORTFOLIO_DATA.skills.filter((s) => s.category === selectedCategory);

  const handleGammaChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = Number(e.target.value);
    setGammaLevel(val);
    if (val > 90) {
      soundEffects.playHudBeep();
    }
  };

  // Equalizer bars animated cleanly with gamma level intensity
  const eqBars = [0.55, 0.88, 0.65, 1, 0.72, 0.92, 0.6, 0.85, 0.7, 0.96, 0.68, 0.82];

  return (
    <section
      id="skills"
      className="relative py-24 bg-gradient-to-b from-[#090b10] via-emerald-950/25 to-[#090b10] border-t border-zinc-900 overflow-hidden"
    >
      {/* Subtle Roaring Hulk PNG Atmospheric Backdrop */}
      <img
        src={hulkCutout}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none absolute -right-12 top-28 w-[380px] sm:w-[480px] opacity-[0.14] mix-blend-screen object-contain"
      />

      {/* Floating Kinetic Gradient Orbs for Real Frosted Glass Refraction */}
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 65, -35, 0],
          y: [0, -45, 35, 0],
          scale: [1, 1.12, 0.94, 1],
        }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 left-[12%] w-[440px] h-[440px] bg-emerald-500/20 rounded-full blur-[110px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, -70, 40, 0],
          y: [0, 50, -30, 0],
          scale: [1, 0.92, 1.14, 1],
        }}
        transition={{ duration: 19, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-28 right-[10%] w-[480px] h-[480px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none"
      />
      <motion.div
        aria-hidden="true"
        animate={{
          x: [0, 40, -40, 0],
          y: [0, 30, -35, 0],
        }}
        transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[380px] h-[380px] bg-lime-400/12 rounded-full blur-[100px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4"
        >
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.06] backdrop-blur-xl border border-emerald-400/35 text-xs font-mono text-emerald-300 mb-3 shadow-inner">
              <Sparkles className="w-3.5 h-3.5 text-lime-300" />
              <span className="font-bold tracking-wider uppercase">04 // {heroData.name} Protocol</span>
              <span className="text-zinc-500">·</span>
              <span className="text-emerald-200 font-semibold">Glass Widget Stack &amp; Motion Tech</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight text-balance">
              Glass Widget Arsenal &amp; Gamma Tech Stack
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-300 max-w-sm">
            My core stack across code, AI tools, ads, and databases.
          </p>
        </motion.div>

        {/* Famous Hulk Dialogue Popping Bubble */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <ComicDialogueBubble
            character="Bruce Banner · The Incredible Hulk"
            heroEmoji="🧪"
            primaryQuote="THAT'S MY SECRET, CAP: I'M ALWAYS BUILDING."
            subQuote="HULK SMASH COMPUTE! Heavy data processing routines, machine learning classification algorithms, and ultra-scalable backend throughput."
            accentColor="#10B981"
            bgGradient="from-emerald-950/90 via-zinc-950 to-zinc-900"
            onAudioPlay={() => soundEffects.playHudBeep()}
          />
          <HulkGammaFissure />
        </div>

        {/* Interactive Bruce Banner into Hulk Transformation Glass Widget */}
        <BruceToHulkTransformation />

        {/* GLASS WIDGET 1: Interactive Gamma Overclock Regulator + Live Equalizer Motion Graphic */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            y: { duration: 5.2, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="relative p-6 rounded-3xl bg-white/[0.045] backdrop-blur-2xl border border-white/15 mb-10 shadow-[0_22px_54px_-12px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.2)] overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div>
              <div className="flex items-center gap-2 text-xs font-mono text-emerald-300 font-bold uppercase">
                <Sliders className="w-4 h-4 text-lime-300" />
                <span>Gamma Overclock Glass Widget</span>
                <span className="text-zinc-500">·</span>
                <span className="text-white font-bold tabular-nums">{gammaLevel}% Throughput</span>
              </div>
              <p className="text-xs text-zinc-300 mt-1">
                Slide to tune stack performance metrics.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
              {/* Live Kinetic Audio / Compute Waveform Equalizer */}
              <div className="flex items-end gap-1 h-9 px-3 py-1.5 rounded-2xl bg-black/30 border border-white/10">
                {eqBars.map((scale, bIdx) => (
                  <motion.div
                    key={bIdx}
                    className="w-1.5 rounded-full bg-gradient-to-t from-emerald-500 via-lime-400 to-cyan-300"
                    animate={{
                      height: [
                        `${Math.max(20, Math.round(scale * (gammaLevel * 0.22)))}px`,
                        `${Math.max(28, Math.round(scale * (gammaLevel * 0.28)))}px`,
                        `${Math.max(14, Math.round(scale * (gammaLevel * 0.16)))}px`,
                      ],
                    }}
                    transition={{
                      duration: 1.6 - (gammaLevel / 100) * 0.7,
                      repeat: Infinity,
                      repeatType: 'reverse',
                      delay: bIdx * 0.08,
                      ease: 'easeInOut',
                    }}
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

          {/* 4 Nested Glass Micro-Metric Widgets */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-white/10">
            {[
              { label: 'RENDER LATENCY', value: gammaLevel > 80 ? '< 0.8s Edge' : '1.2s Standard' },
              { label: 'TYPE SAFETY', value: '100% Strict TS' },
              { label: 'ML ACCURACY', value: 'NoviTech Tested' },
              { label: 'FRAME STABILITY', value: '60 FPS Zero Jitter' },
            ].map((item, mIdx) => (
              <motion.div
                key={mIdx}
                animate={{ y: [0, -5, 0] }}
                transition={{ duration: 3.4 + mIdx * 0.35, repeat: Infinity, ease: 'easeInOut', delay: mIdx * 0.22 }}
                whileHover={{ scale: 1.04, y: -8 }}
                className="p-3.5 rounded-2xl bg-white/[0.045] backdrop-blur-xl border border-white/15 shadow-[0_12px_28px_-8px_rgba(0,0,0,0.6),inset_0_1px_0_rgba(255,255,255,0.16)]"
              >
                <span className="text-[10px] font-mono text-zinc-400 block">{item.label}</span>
                <span className="text-lg sm:text-xl font-bold font-mono text-emerald-300 tabular-nums mt-0.5 block">
                  {item.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* GLASS WIDGET 2: Tools, Languages & Platforms Motion Bento Grid */}
        <div className="mb-12">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 className="text-xl sm:text-2xl font-black text-white tracking-tight">
                Languages, Tools &amp; Platform Glass Widgets
              </h3>
              <p className="text-xs sm:text-sm text-zinc-400 mt-0.5">
                Hover widgets for interactive glass light and motion.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {TOOL_CLUSTERS.map((cluster, cIdx) => (
              <motion.div
                key={cluster.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                animate={{ y: [0, -8, 0] }}
                transition={{
                  opacity: { duration: 0.45, delay: cIdx * 0.08 },
                  y: { duration: 4.4 + cIdx * 0.45, repeat: Infinity, ease: 'easeInOut', delay: cIdx * 0.35 },
                }}
                whileHover={{ y: -12, scale: 1.015 }}
                className="relative group p-6 rounded-3xl bg-white/[0.045] backdrop-blur-2xl border border-white/15 hover:border-emerald-400/50 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.72),inset_0_1px_0_rgba(255,255,255,0.22)] overflow-hidden"
              >
                {/* Frosted Interior Tint Mesh */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${cluster.accentFrom} ${cluster.accentTo} opacity-45 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none`}
                />

                {/* Glass Light Sheen */}
                <div className="pointer-events-none absolute -inset-full w-1/2 rotate-12 bg-gradient-to-r from-transparent via-white/12 to-transparent -translate-x-full group-hover:translate-x-[350%] transition-transform duration-1000 ease-out" />

                {/* Top Header + Custom Motion Graphic per Cluster */}
                <div className="relative z-10 flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3">
                    <motion.div
                      animate={{ rotate: [0, 4, -4, 0] }}
                      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                      className="p-3 rounded-2xl bg-white/[0.08] backdrop-blur-xl border border-white/20 shadow-inner"
                    >
                      {cluster.icon}
                    </motion.div>
                    <div>
                      <h4 className="text-base sm:text-lg font-black text-white">
                        {cluster.title}
                      </h4>
                      <span className="text-xs text-zinc-300 font-mono">
                        {cluster.subtitle}
                      </span>
                    </div>
                  </div>

                  {/* Unique Animated Motion Graphic SVG per Widget */}
                  <div className="w-20 h-11 rounded-xl bg-black/30 border border-white/10 flex items-center justify-center overflow-hidden shrink-0">
                    {cluster.motionType === 'orbit' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <ellipse cx="40" cy="22" rx="28" ry="11" fill="none" stroke="rgba(52,211,153,0.4)" strokeWidth="1" />
                        <ellipse cx="40" cy="22" rx="16" ry="15" fill="none" stroke="rgba(56,189,248,0.35)" strokeWidth="1" />
                        <motion.circle
                          cx="40"
                          cy="22"
                          r="4"
                          fill="#34D399"
                          animate={{ scale: [1, 1.35, 1] }}
                          transition={{ duration: 2.2, repeat: Infinity }}
                        />
                        <motion.circle
                          r="3"
                          fill="#38BDF8"
                          animate={{ cx: [12, 40, 68, 40, 12], cy: [22, 11, 22, 33, 22] }}
                          transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                        />
                      </svg>
                    )}

                    {cluster.motionType === 'wave' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <motion.path
                          d="M4 22 Q 16 8, 28 22 T 52 22 T 76 22"
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth="2"
                          strokeLinecap="round"
                          initial={{ pathLength: 0.2, pathOffset: 0 }}
                          animate={{ pathLength: [0.3, 0.9, 0.3], pathOffset: [0, 1] }}
                          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                        />
                        <motion.path
                          d="M4 26 Q 18 38, 32 22 T 60 22 T 76 26"
                          fill="none"
                          stroke="rgba(163,230,53,0.65)"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          animate={{ opacity: [0.4, 1, 0.4] }}
                          transition={{ duration: 2, repeat: Infinity }}
                        />
                      </svg>
                    )}

                    {cluster.motionType === 'chart' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <motion.path
                          d="M8 35 L 24 27 L 38 30 L 54 16 L 72 9"
                          fill="none"
                          stroke="#A3E635"
                          strokeWidth="2.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          initial={{ pathLength: 0 }}
                          whileInView={{ pathLength: 1 }}
                          transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 1.8 }}
                        />
                        <motion.circle
                          cx="72"
                          cy="9"
                          r="3.2"
                          fill="#A3E635"
                          animate={{ scale: [1, 1.6, 1], opacity: [0.7, 1, 0.7] }}
                          transition={{ duration: 1.4, repeat: Infinity }}
                        />
                      </svg>
                    )}

                    {cluster.motionType === 'radar' && (
                      <svg viewBox="0 0 80 44" className="w-full h-full">
                        <circle cx="40" cy="22" r="14" fill="none" stroke="rgba(45,212,191,0.3)" strokeWidth="1" />
                        <motion.circle
                          cx="40"
                          cy="22"
                          r="6"
                          fill="none"
                          stroke="#2DD4BF"
                          strokeWidth="1.5"
                          animate={{ r: [4, 18], opacity: [0.9, 0] }}
                          transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                        />
                        <circle cx="40" cy="22" r="3" fill="#2DD4BF" />
                      </svg>
                    )}
                  </div>
                </div>

                {/* Kinetic Frosted Micro-Chips Grid */}
                <div className="relative z-10 flex flex-wrap gap-2">
                  {cluster.items.map((tool, tIdx) => (
                    <motion.div
                      key={tool.name}
                      animate={{ y: [0, -3, 0] }}
                      transition={{
                        y: {
                          duration: 2.8 + (tIdx % 3) * 0.4,
                          repeat: Infinity,
                          ease: 'easeInOut',
                          delay: tIdx * 0.15,
                        },
                      }}
                      whileHover={{ scale: 1.09, y: -5 }}
                      whileTap={{ scale: 0.96 }}
                      onMouseEnter={() => soundEffects.playHudBeep()}
                      className="px-3 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.14] backdrop-blur-lg border border-white/15 hover:border-white/35 shadow-sm flex items-center gap-2 cursor-default transition-colors"
                    >
                      <span className="text-xs font-bold text-white whitespace-nowrap">{tool.name}</span>
                      <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded-md border ${cluster.badgeColor} whitespace-nowrap`}>
                        {tool.role}
                      </span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* GLASS WIDGET 3: Animated Segmented Filter & Core Skill Proficiency Glass Cards */}
        <div className="flex flex-wrap items-center gap-2 mb-8 p-1.5 rounded-2xl bg-white/[0.04] backdrop-blur-xl border border-white/10 w-fit">
          {categories.map((cat) => {
            const isActive = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => {
                  setSelectedCategory(cat);
                  soundEffects.playHudBeep();
                }}
                className={`relative px-4 py-2 text-xs font-mono font-semibold rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive ? 'text-white' : 'text-zinc-300 hover:text-white'
                }`}
              >
                {isActive && (
                  <motion.div
                    layoutId="hulkGlassTabHighlight"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 rounded-xl bg-gradient-to-r from-emerald-600/90 to-teal-500/90 border border-emerald-300/40 shadow-md shadow-emerald-950/60"
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </button>
            );
          })}
        </div>

        {/* Animated Frosted Glass Skill Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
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

        {/* GLASS WIDGET 4: Hardware IoT & Machine Learning Specialization Glass Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          animate={{ y: [0, -6, 0] }}
          transition={{
            opacity: { duration: 0.5 },
            y: { duration: 4.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          whileHover={{ y: -9 }}
          className="mt-10 p-6 sm:p-7 rounded-3xl bg-white/[0.045] backdrop-blur-2xl border border-emerald-400/25 shadow-[0_20px_48px_-12px_rgba(0,0,0,0.68),inset_0_1px_0_rgba(255,255,255,0.2)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6 relative overflow-hidden"
        >
          <div className="flex items-start gap-4 relative z-10">
            <motion.div
              animate={{ scale: [1, 1.08, 1] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
              className="p-3.5 rounded-2xl bg-emerald-500/15 backdrop-blur-xl border border-emerald-400/35 text-emerald-300"
            >
              <Radio className="w-6 h-6" />
            </motion.div>
            <div>
              <span className="text-xs font-mono text-emerald-300 font-bold uppercase">
                EMBEDDED SYSTEMS &amp; WOMEN SAFETY IOT RESEARCH
              </span>
              <h4 className="text-lg font-bold text-white mt-0.5">
                Microcontroller Hardware Telemetry &amp; Real-Time Alert Engine
              </h4>
              <p className="text-xs sm:text-sm text-zinc-300 mt-1 max-w-xl">
                ESP8266 + GPS safety prototype with instant cloud panic alerts.
              </p>
            </div>
          </div>

          <a
            href="#projects"
            onClick={() => soundEffects.playWebThwip()}
            className="relative z-10 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-zinc-950 text-xs font-black whitespace-nowrap shrink-0 transition-all shadow-lg shadow-emerald-950/60"
          >
            Inspect IoT Hardware Orbit →
          </a>
        </motion.div>
      </div>
    </section>
  );
};
