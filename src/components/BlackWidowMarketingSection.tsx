import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Target, Search, Check, Palette, Layers, Bot, Globe, Zap } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import thorOdinPng from '../assets/images/thor_odin_png.png';
import thorThunderPng from '../assets/images/thor_thunder_png.png';

export const BlackWidowMarketingSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'all' | 'marketing' | 'webdev' | 'tools'>('all');
  const [thunderPulse, setThunderPulse] = useState<number>(0);
  const heroData = PORTFOLIO_DATA.avengers.find((h) => h.id === 'thor') || PORTFOLIO_DATA.avengers[3]; // Thor

  const services = [
    {
      category: 'marketing',
      icon: <Palette className="w-5 h-5 text-amber-400" />,
      title: "Brand Identity & Graphic Assets",
      badge: "From Icon to Brand",
      points: [
        "Custom vector logo design & modern brandmarks",
        "Mobile & PWA app icon design with grid precision",
        "High-converting social media creatives & ad banners",
        "Digital brochures, service matrices & client pitch decks"
      ]
    },
    {
      category: 'marketing',
      icon: <Search className="w-5 h-5 text-amber-400" />,
      title: "SEO, AEO & GEO Search Dominance",
      badge: "Next-Gen AI Search",
      points: [
        "SEO: Google Search Console setup, sitemaps & on-page keywords",
        "AEO: Answer Engine Optimization for ChatGPT & Gemini queries",
        "GEO: Generative Engine Optimization for AI search citations",
        "Sub-second page speeds for guaranteed search visibility"
      ]
    },
    {
      category: 'marketing',
      icon: <Target className="w-5 h-5 text-amber-400" />,
      title: "Paid Ads & Social Media Marketing",
      badge: "High-ROI Funnels",
      points: [
        "Meta Ads: Facebook & Instagram sponsored lead generation funnels",
        "Google Ads: High-intent Search & Display network campaigns",
        "1-Click WhatsApp direct chat & lead capture triggers",
        "Audience retargeting, custom UTM tracking & CTR optimization"
      ]
    },
    {
      category: 'marketing',
      icon: <Globe className="w-5 h-5 text-amber-400" />,
      title: "Meesho, Justdial & B2B Listings",
      badge: "Local & E-Commerce",
      points: [
        "Meesho seller account setup & product catalog uploads",
        "Justdial verified business onboarding & local lead capture",
        "Google Business Profile & Google Maps Local Pack dominance",
        "Regional B2B wholesale directories for export inquiries"
      ]
    },
    {
      category: 'webdev',
      icon: <Layers className="w-5 h-5 text-cyan-300" />,
      title: "Premium & Animated Websites",
      badge: "Modern Web Dev",
      points: [
        "Animation Sites: 60fps micro-animations & parallax depth",
        "Premium corporate & business showcase portals",
        "Offline-ready PWAs with Android APK builds",
        "100% mobile-responsive edge deployment on Vercel"
      ]
    },
    {
      category: 'tools',
      icon: <Bot className="w-5 h-5 text-amber-300" />,
      title: "AI Tools Suite & Hands-on Code",
      badge: "AI + VS Code",
      points: [
        "Extensive AI tools: ChatGPT, Gemini, Midjourney, Canva AI",
        "Hands-on daily coding in VS Code with Git & GitHub",
        "Modern clean architecture in React 19 & Tailwind CSS",
        "Rapid prototyping from concept to production in days"
      ]
    }
  ];

  const filteredServices = activeTab === 'all'
    ? services
    : services.filter(s => s.category === activeTab);

  const triggerThunder = () => {
    soundEffects.playArcPulse();
    setThunderPulse((n) => n + 1);
  };

  return (
    <section
      id="marketing"
      className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-amber-950/20 to-[#090b10] border-t border-amber-500/20 overflow-hidden"
    >
      {/* Thor Odin-Force PNG Background Layer */}
      <img
        src={thorOdinPng}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none absolute -right-10 sm:right-4 top-8 w-[240px] sm:w-[440px] opacity-[0.18] mix-blend-screen object-contain"
      />

      {/* Static lightweight Odin-Force ambient glows */}
      <div className="absolute top-1/3 left-1/4 w-[320px] sm:w-[520px] h-[320px] sm:h-[520px] bg-radial from-amber-500/12 to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[280px] sm:w-[420px] h-[280px] sm:h-[420px] bg-radial from-cyan-400/10 to-transparent rounded-full pointer-events-none" />

      {/* Interactive Lightning Flash Overlay */}
      {thunderPulse > 0 && (
        <motion.div
          key={thunderPulse}
          aria-hidden="true"
          initial={{ opacity: 0.55 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 0.65 }}
          className="absolute inset-0 bg-gradient-to-b from-amber-300/20 via-cyan-300/15 to-transparent pointer-events-none z-0"
        />
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 gap-3 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-amber-950/50 border border-amber-500/45 text-[10px] sm:text-xs font-mono text-amber-300 mb-2 sm:mb-3">
              <Zap className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 animate-pulse" />
              <span className="font-bold tracking-wider uppercase">04 // {heroData.name} Protocol</span>
              <span className="text-zinc-500 hidden sm:inline">·</span>
              <span className="text-amber-200 font-semibold hidden sm:inline">Digital Marketing &amp; Web Development</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Digital Marketing &amp; Modern Web Development
            </h2>
          </div>

          {/* Real-time job seeker alert badge (preserved intact!) */}
          <div className="p-3 rounded-xl bg-zinc-900/90 border border-emerald-500/40 flex items-center gap-3">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
            <div>
              <span className="text-[10px] font-mono text-emerald-400 font-bold block uppercase">
                CAREER TARGET // REAL-TIME ENVIRONMENT JOB
              </span>
              <span className="text-xs font-bold text-white">
                Seeking Full-Time Roles &amp; Freelance Projects
              </span>
            </div>
          </div>
        </div>

        {/* Famous Thor Dialogue Popping Bubble */}
        <div className="mb-8">
          <ComicDialogueBubble
            character="Thor · God of Thunder"
            heroEmoji="⚡"
            primaryQuote="BRING ME THANOS!"
            subQuote="Odin-Force execution from logos to animated websites, paid Meta/Google ads, and SEO/AEO/GEO growth."
            accentColor="#F59E0B"
            bgGradient="from-amber-950/90 via-zinc-950 to-yellow-950/50"
            onAudioPlay={triggerThunder}
          />
        </div>

        {/* Cinematic Thor God of Thunder PNG Banner (4th attached image) */}
        <motion.div
          onClick={triggerThunder}
          whileHover={{ scale: 1.01 }}
          className="relative mb-10 rounded-3xl bg-zinc-950/80 border border-amber-400/35 overflow-hidden cursor-pointer shadow-[0_20px_50px_-14px_rgba(245,158,11,0.28)] group"
          title="Click to summon Odin-Force Thunder!"
        >
          <div className="relative h-36 sm:h-56 w-full flex items-center justify-center overflow-hidden">
            <img
              src={thorThunderPng}
              alt="Thor God of Thunder"
              loading="lazy"
              decoding="async"
              className="w-full h-full object-contain sm:object-cover object-center mix-blend-screen scale-105 group-hover:scale-110 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-zinc-950/90 via-transparent to-zinc-950/90" />

            {/* Live animated lightning bolt arc */}
            <svg viewBox="0 0 900 220" preserveAspectRatio="none" className="absolute inset-0 w-full h-full pointer-events-none">
              <motion.path
                d="M 40 160 L 180 110 L 290 140 L 450 65 L 610 135 L 740 85 L 860 120"
                fill="none"
                stroke="#FDE68A"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0.2 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
                transition={{ duration: 2.2, repeat: Infinity, repeatDelay: 1.6 }}
              />
            </svg>

            <div className="absolute bottom-4 left-5 right-5 flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-[10px] font-mono font-bold text-amber-300 uppercase tracking-widest flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5 text-amber-400" />
                  ODIN-FORCE GROWTH ENGINE
                </span>
                <div className="text-base sm:text-xl font-black text-white">
                  Thunder-Fast Sites · High-Impact Ads · AI Search Rank
                </div>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-500/20 border border-amber-400/50 text-[10px] font-mono text-amber-200 font-bold">
                Tap for Thunder Strike ⚡
              </span>
            </div>
          </div>
        </motion.div>

        {/* Interactive Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          {[
            { id: 'all', label: 'All Services (Logo to Website)' },
            { id: 'marketing', label: 'Ads, SEO, AEO & Platforms' },
            { id: 'webdev', label: 'Premium & Animated Web Dev' },
            { id: 'tools', label: 'AI Tools & Hands-on VS Code' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveTab(tab.id as 'all' | 'marketing' | 'webdev' | 'tools');
                soundEffects.playHudBeep();
              }}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-zinc-950 shadow-md shadow-amber-950'
                  : 'bg-zinc-900/90 hover:bg-zinc-800 text-zinc-300 border border-zinc-800'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* 6 High-Impact Main Points Grid — 2 Columns Side-by-Side on Mobile! */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-5 lg:gap-6 mb-8 sm:mb-12">
          {filteredServices.map((srv, idx) => (
            <div
              key={idx}
              className="p-3 sm:p-6 rounded-xl sm:rounded-2xl bg-zinc-950/88 backdrop-blur-md border border-zinc-800 hover:border-amber-400/60 transition-colors flex flex-col justify-between shadow-xl min-w-0"
            >
              <div>
                <div className="flex items-center justify-between gap-1.5 mb-2.5 sm:mb-4">
                  <div className="p-1.5 sm:p-2.5 rounded-lg sm:rounded-xl bg-amber-500/10 border border-amber-400/30 shrink-0">
                    {srv.icon}
                  </div>
                  <span className="text-[8px] sm:text-[10px] font-mono px-1.5 sm:px-2 py-0.5 rounded-full bg-amber-950/70 text-amber-300 border border-amber-500/40 font-bold truncate">
                    {srv.badge}
                  </span>
                </div>

                <h3 className="text-xs sm:text-base font-bold text-white mb-2 sm:mb-3 leading-snug">
                  {srv.title}
                </h3>

                <ul className="space-y-1.5 sm:space-y-2 text-[10px] sm:text-xs text-zinc-300 leading-tight sm:leading-normal">
                  {srv.points.map((pt, pIdx) => (
                    <li key={pIdx} className="flex items-start gap-1.5 sm:gap-2">
                      <Check className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-amber-400 shrink-0 mt-0.5" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2.5 sm:pt-4 mt-2.5 sm:mt-4 border-t border-zinc-800/80 flex items-center justify-between text-[8px] sm:text-[11px] font-mono text-zinc-400 gap-1">
                <span className="hidden sm:inline">VERIFIED DELIVERABLE</span>
                <span className="text-amber-300 font-bold truncate">READY TO DEPLOY</span>
              </div>
            </div>
          ))}
        </div>

        {/* Real-Time Environment Role & Freelance Collaboration Callout (side-by-side on mobile!) */}
        <div className="p-3.5 sm:p-8 rounded-2xl sm:rounded-3xl bg-gradient-to-r from-zinc-950 via-zinc-900 to-amber-950/40 border border-amber-500/35 relative overflow-hidden">
          <div className="grid grid-cols-12 gap-3 sm:gap-6 items-center">
            <div className="col-span-7 md:col-span-8 min-w-0">
              <span className="text-[8px] sm:text-xs font-mono text-amber-400 font-bold tracking-wider uppercase block mb-1 truncate">
                AVAILABLE // REAL-TIME ROLE
              </span>
              <h4 className="text-xs sm:text-xl lg:text-2xl font-black text-white leading-tight">
                Hiring for Digital Marketing &amp; Web Dev?
              </h4>
              <p className="hidden sm:block text-xs sm:text-sm text-zinc-300 mt-2 max-w-xl">
                Ready for real-time roles in marketing and web dev — skilled in VS Code, GitHub, Meta/Google Ads, Meesho, Justdial, and AI tools.
              </p>
            </div>

            <div className="col-span-5 md:col-span-4 flex flex-col gap-1.5 sm:gap-2.5">
              <a
                href="#contact"
                onClick={() => soundEffects.playAssembleFanfare()}
                className="px-2.5 sm:px-5 py-2 sm:py-3 rounded-lg sm:rounded-xl bg-gradient-to-r from-amber-500 to-yellow-400 hover:from-amber-400 hover:to-yellow-300 text-zinc-950 text-[10px] sm:text-xs font-black text-center transition-colors shadow-lg shadow-amber-950"
              >
                Hire Me →
              </a>
              <a
                href="https://wa.me/917397732494?text=Hi%20Cillian%20Murply!%20We%20are%20interested%20in%20interviewing%20you%20for%20a%20digital%20marketing%20/%20web%20development%20job%20role."
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => soundEffects.playArrowLock()}
                className="px-2 sm:px-4 py-1.5 sm:py-2.5 rounded-lg sm:rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-200 text-[9px] sm:text-xs font-semibold text-center border border-zinc-700 transition-colors"
              >
                WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
