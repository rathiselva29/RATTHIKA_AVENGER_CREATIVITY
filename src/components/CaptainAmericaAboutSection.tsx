import React, { useState } from 'react';
import { Shield, Award, GraduationCap, MapPin, CheckCircle, Trophy, Plane, FileCheck, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { soundEffects } from '../utils/audio';
import { ComicDialogueBubble } from './ComicDialogueBubble';
import { CaptainAmericaShieldRicochet } from './AvengerCharacterEffects';
import capCutout from '../assets/images/cap_cutout.png';

export const CaptainAmericaAboutSection: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bio' | 'journey' | 'certifications'>('bio');
  const heroData = PORTFOLIO_DATA.avengers[1]; // Captain America

  return (
    <section id="about" className="relative py-14 sm:py-24 bg-gradient-to-b from-[#090b10] via-blue-950/20 to-[#090b10] border-t border-zinc-900 overflow-hidden">
      {/* Subtle Captain America PNG Cutout Backdrop */}
      <img
        src={capCutout}
        alt=""
        aria-hidden="true"
        loading="lazy"
        decoding="async"
        className="pointer-events-none select-none hidden md:block absolute -right-12 lg:right-0 bottom-0 w-[290px] lg:w-[370px] opacity-[0.18] object-contain"
      />
      {/* Static soft ambient glows */}
      <div className="absolute top-1/2 left-0 w-72 sm:w-96 h-72 sm:h-96 bg-radial from-blue-600/12 to-transparent rounded-full pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-64 sm:w-80 h-64 sm:h-80 bg-radial from-red-600/12 to-transparent rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-5 sm:mb-8 gap-2 sm:gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-blue-950/50 border border-blue-600/40 text-[10px] sm:text-xs font-mono text-blue-300 mb-2 sm:mb-3">
              <Shield className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-400" />
              <span className="font-bold tracking-wider uppercase">02 // {heroData.name} Protocol</span>
              <span className="text-zinc-500 hidden sm:inline">·</span>
              <span className="text-blue-200 font-semibold hidden sm:inline">About Me &amp; Academic Foundation</span>
            </div>
            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Discipline, Leadership &amp; Academic Foundation
            </h2>
          </div>
          <p className="text-xs sm:text-base text-zinc-400 max-w-sm">
            Strong CS roots, clear execution, and reliable teamwork.
          </p>
        </div>

        {/* Famous Captain America Dialogue Popping Bubble */}
        <div className="mb-5 sm:mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4">
          <ComicDialogueBubble
            character="Steve Rogers · Captain America"
            heroEmoji="🛡️"
            primaryQuote="I CAN DO THIS ALL DAY."
            subQuote="Whatever it takes. Built upon an 8.2 CGPA Computer Science foundation and athletic team leadership."
            accentColor="#3B82F6"
            bgGradient="from-blue-950/90 via-zinc-950 to-slate-950"
            className="!my-1 sm:!my-4"
            onAudioPlay={() => soundEffects.playShieldClink()}
          />
          <div className="hidden sm:block">
            <CaptainAmericaShieldRicochet />
          </div>
        </div>

        {/* Main Content Grid: Side-by-Side Profile Picture + Foundations on Mobile AND Desktop */}
        <div className="grid grid-cols-12 gap-2.5 sm:gap-6 lg:gap-10 items-start">
          {/* Left Column: Portrait Image (5 cols on both mobile & desktop) */}
          <div className="col-span-5 flex flex-col items-center min-w-0">
            <div className="relative w-full max-w-sm">
              <div className="relative rounded-xl sm:rounded-2xl bg-zinc-950 border border-blue-600/45 p-1.5 sm:p-3 shadow-2xl overflow-hidden group">
                <div className="relative aspect-[3/4] w-full rounded-lg sm:rounded-xl overflow-hidden bg-zinc-900">
                  <img
                    src={PORTFOLIO_DATA.profile.avatar}
                    alt="Cillian Murply - Digital Marketer, Freelancer & Web Developer"
                    loading="lazy"
                    decoding="async"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter brightness-105 group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Subtle HUD scrim on bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/25 to-transparent flex flex-col justify-end p-2 sm:p-4">
                    <span className="text-[7px] sm:text-[10px] font-mono text-emerald-400 font-bold tracking-wider uppercase truncate">
                      ACTIVE SEEKER
                    </span>
                    <h3 className="text-[10px] sm:text-base lg:text-lg font-bold text-white leading-tight">
                      Digital Marketer &amp; Web Dev
                    </h3>
                    <div className="flex items-center gap-1 text-[8px] sm:text-xs text-zinc-300 mt-0.5 sm:mt-1 truncate">
                      <GraduationCap className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-blue-400 shrink-0" />
                      <span className="truncate">8.2 CGPA · CSE</span>
                    </div>
                  </div>
                </div>

                {/* HUD Biometrics strip */}
                <div className="mt-1.5 sm:mt-3 p-1.5 sm:p-2.5 rounded-md sm:rounded-lg bg-zinc-900/80 border border-zinc-800 flex items-center justify-between gap-1 text-[8px] sm:text-xs font-mono">
                  <div className="flex items-center gap-1 text-zinc-300 min-w-0 truncate">
                    <MapPin className="w-2.5 h-2.5 sm:w-3.5 sm:h-3.5 text-red-400 shrink-0" />
                    <span className="truncate">Neyveli, TN</span>
                  </div>
                  <span className="text-emerald-400 font-semibold hidden sm:inline">ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Captain's Moral Quote Card */}
            <div className="w-full max-w-sm mt-2 sm:mt-4 p-2 sm:p-4 rounded-lg sm:rounded-xl bg-blue-950/30 border border-blue-900/50">
              <p className="text-[9px] sm:text-xs text-zinc-300 italic font-medium leading-snug sm:leading-relaxed">
                &ldquo;{PORTFOLIO_DATA.profile.philosophy}&rdquo;
              </p>
              <div className="mt-1 sm:mt-2 flex items-center justify-between text-[7px] sm:text-[11px] font-mono text-blue-400">
                <span className="truncate">SoRa</span>
                <span>CO-FOUNDER</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Foundation & Journey Dossier (7 cols on both mobile & desktop) */}
          <div className="col-span-7 flex flex-col min-w-0">
            {/* Dossier Tabs */}
            <div className="flex items-center gap-1 sm:gap-2 p-1 sm:p-1.5 bg-zinc-900/90 rounded-lg sm:rounded-xl border border-zinc-800 mb-3 sm:mb-6">
              <button
                onClick={() => {
                  setActiveTab('bio');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-1.5 sm:py-2 px-1 text-[9px] sm:text-xs font-bold rounded-md sm:rounded-lg transition-colors cursor-pointer truncate ${
                  activeTab === 'bio'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="sm:hidden">Dossier</span>
                <span className="hidden sm:inline">Core Dossier &amp; Honors</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('journey');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-1.5 sm:py-2 px-1 text-[9px] sm:text-xs font-bold rounded-md sm:rounded-lg transition-colors cursor-pointer truncate ${
                  activeTab === 'journey'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="sm:hidden">Journey</span>
                <span className="hidden sm:inline">Career Milestones</span>
              </button>
              <button
                onClick={() => {
                  setActiveTab('certifications');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-1.5 sm:py-2 px-1 text-[9px] sm:text-xs font-bold rounded-md sm:rounded-lg transition-colors cursor-pointer truncate ${
                  activeTab === 'certifications'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                <span className="sm:hidden">Certs</span>
                <span className="hidden sm:inline">Certifications &amp; Sports</span>
              </button>
            </div>

            {/* Tab 1: Bio & Core Pillars */}
            {activeTab === 'bio' && (
              <div className="space-y-2.5 sm:space-y-6">
                <div className="p-3 sm:p-6 rounded-xl sm:rounded-2xl bg-zinc-950/85 border border-zinc-800">
                  <h3 className="text-xs sm:text-xl font-bold text-white mb-1.5 sm:mb-3 leading-snug">
                    Engineering Logic Meets High-Growth Marketing
                  </h3>
                  <p className="text-[10px] sm:text-sm text-zinc-300 leading-snug sm:leading-relaxed">
                    CSE graduate (<strong className="text-white">8.2 CGPA</strong>, Anna University) and Co-Founder of <strong className="text-white">SoRa Innovative Solution</strong>. I turn business goals into clean websites and growth campaigns.
                  </p>

                  <div className="mt-2.5 sm:mt-6 grid grid-cols-2 gap-1.5 sm:gap-4">
                    <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-[8px] sm:text-xs font-mono text-blue-400 font-bold uppercase">
                        Core CS
                      </div>
                      <p className="text-[9px] sm:text-xs text-zinc-300 mt-0.5 sm:mt-1 leading-tight">
                        DSA, OOP, Algorithms &amp; SQL.
                      </p>
                    </div>

                    <div className="p-2 sm:p-3.5 rounded-lg sm:rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-[8px] sm:text-xs font-mono text-red-400 font-bold uppercase">
                        SoRa Founder
                      </div>
                      <p className="text-[9px] sm:text-xs text-zinc-300 mt-0.5 sm:mt-1 leading-tight">
                        Websites, branding &amp; growth.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Honors & Athletic Disciplines */}
                <div className="p-3 sm:p-6 rounded-xl sm:rounded-2xl bg-zinc-950/85 border border-zinc-800">
                  <h4 className="text-[9px] sm:text-sm font-bold text-zinc-200 uppercase tracking-wider mb-2 sm:mb-4 font-mono">
                    Hall of Disciplines
                  </h4>
                  <div className="grid grid-cols-3 gap-1.5 sm:gap-3">
                    <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <Trophy className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-amber-400 mb-1 sm:mb-2" />
                      <div className="text-[9px] sm:text-xs font-bold text-white leading-tight">Handball Champ</div>
                      <div className="hidden sm:block text-[11px] text-zinc-400 mt-0.5">Under-17 Zone Board</div>
                    </div>

                    <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <FileCheck className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-blue-400 mb-1 sm:mb-2" />
                      <div className="text-[9px] sm:text-xs font-bold text-white leading-tight">Typewriting Jr</div>
                      <div className="hidden sm:block text-[11px] text-zinc-400 mt-0.5">High Accuracy</div>
                    </div>

                    <div className="p-2 sm:p-3 rounded-lg sm:rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <Plane className="w-3.5 h-3.5 sm:w-5 sm:h-5 text-emerald-400 mb-1 sm:mb-2" />
                      <div className="text-[9px] sm:text-xs font-bold text-white leading-tight">Drone UAV</div>
                      <div className="hidden sm:block text-[11px] text-zinc-400 mt-0.5">Jet Aerospace</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Career Journey Milestones */}
            {activeTab === 'journey' && (
              <div className="space-y-2.5 sm:space-y-4">
                {PORTFOLIO_DATA.journey.map((item, idx) => (
                  <div key={idx} className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-zinc-950/85 border border-zinc-800 hover:border-blue-700/50 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-1 mb-1 sm:mb-2">
                      <span className="text-[9px] sm:text-xs font-mono font-bold text-blue-400">
                        {item.period}
                      </span>
                      <span className="text-[9px] sm:text-xs text-zinc-400 hidden sm:inline">
                        {item.location}
                      </span>
                    </div>

                    <h4 className="text-xs sm:text-base font-bold text-white leading-snug">
                      {item.title}
                    </h4>
                    <div className="text-[10px] sm:text-xs text-zinc-300 font-semibold mb-1.5 sm:mb-3">
                      {item.organization}
                    </div>

                    <ul className="space-y-1 text-[10px] sm:text-xs text-zinc-400 mb-2">
                      {item.points.slice(0, 3).map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-1.5">
                          <CheckCircle className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="hidden sm:flex flex-wrap items-center gap-2 text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/80">
                      {item.tags.map((tag, tIdx) => (
                        <React.Fragment key={tIdx}>
                          {tIdx > 0 && <span>·</span>}
                          <span className="hover:text-white transition-colors">{tag}</span>
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Tab 3: Detailed Certifications */}
            {activeTab === 'certifications' && (
              <div className="space-y-2.5 sm:space-y-4">
                {PORTFOLIO_DATA.profile.certifications.map((cert, idx) => (
                  <div key={idx} className="p-3 sm:p-5 rounded-xl sm:rounded-2xl bg-zinc-950/85 border border-zinc-800">
                    <div className="flex items-center gap-2 sm:gap-3 mb-1 sm:mb-2">
                      <Award className="w-4 h-4 sm:w-5 sm:h-5 text-amber-400 shrink-0" />
                      <div className="min-w-0">
                        <h4 className="text-xs sm:text-sm font-bold text-white leading-tight">{cert.title}</h4>
                        <div className="text-[9px] sm:text-xs text-blue-400 font-mono truncate">{cert.issuer}</div>
                      </div>
                    </div>
                    <p className="text-[10px] sm:text-xs text-zinc-300 mt-1 leading-snug sm:leading-relaxed">
                      {cert.description}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
