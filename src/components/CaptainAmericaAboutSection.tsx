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
    <section id="about" className="relative py-24 bg-gradient-to-b from-[#090b10] via-blue-950/20 to-[#090b10] border-t border-zinc-900 overflow-hidden">
      {/* Subtle Captain America PNG Cutout Backdrop */}
      <img
        src={capCutout}
        alt=""
        aria-hidden="true"
        className="pointer-events-none select-none hidden md:block absolute -right-12 lg:right-0 bottom-0 w-[300px] lg:w-[380px] opacity-[0.20] object-contain drop-shadow-[0_0_35px_rgba(59,130,246,0.4)]"
      />
      {/* Background star shield glow */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-80 h-80 bg-red-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-950/50 border border-blue-600/40 text-xs font-mono text-blue-300 mb-3">
              <Shield className="w-3.5 h-3.5 text-blue-400" />
              <span className="font-bold tracking-wider uppercase">02 // {heroData.name} Protocol</span>
              <span className="text-zinc-500">·</span>
              <span className="text-blue-200 font-semibold">About Me & Academic Foundation</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Discipline, Leadership & Academic Foundation
            </h2>
          </div>
          <p className="text-sm sm:text-base text-zinc-400 max-w-sm">
            Strong CS roots, clear execution, and reliable teamwork.
          </p>
        </div>

        {/* Famous Captain America Dialogue Popping Bubble */}
        <div className="mb-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <ComicDialogueBubble
            character="Steve Rogers · Captain America"
            heroEmoji="🛡️"
            primaryQuote="I CAN DO THIS ALL DAY."
            subQuote="Whatever it takes. Built upon an 8.2 CGPA Computer Science foundation and athletic team leadership."
            accentColor="#3B82F6"
            bgGradient="from-blue-950/90 via-zinc-950 to-slate-950"
            onAudioPlay={() => soundEffects.playShieldClink()}
          />
          <CaptainAmericaShieldRicochet />
        </div>

        {/* Main Content Grid: Left Column User Portrait + Right Column Foundations */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: User's Uploaded Portrait Image with Vibranium Shield Framing */}
          <div className="lg:col-span-5 flex flex-col items-center">
            <div className="relative w-full max-w-sm">
              {/* Circular Vibranium Shield Background Ring */}
              <div className="absolute -inset-2 rounded-3xl bg-gradient-to-tr from-blue-600 via-zinc-400 to-red-600 opacity-30 blur-md" />

              <div className="relative rounded-2xl bg-zinc-950 border-2 border-blue-600/40 p-3 shadow-2xl overflow-hidden group">
                {/* User Portrait Image */}
                <div className="relative aspect-[3/4] w-full rounded-xl overflow-hidden bg-zinc-900">
                  <img
                    src={PORTFOLIO_DATA.profile.avatar}
                    alt="Cillian Murply - Digital Marketer, Freelancer & Web Developer"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-top filter brightness-105 group-hover:scale-105 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.style.display = 'none';
                    }}
                  />
                  {/* Subtle HUD scrim on bottom of photo */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent flex flex-col justify-end p-4">
                    <span className="text-[10px] font-mono text-emerald-400 font-bold tracking-wider uppercase">
                      ACTIVE SEEKER · REAL-TIME ENVIRONMENT JOB
                    </span>
                    <h3 className="text-lg font-bold text-white">
                      Digital Marketer & Modern Web Developer
                    </h3>
                    <div className="flex items-center gap-2 text-xs text-zinc-300 mt-1">
                      <GraduationCap className="w-3.5 h-3.5 text-blue-400" />
                      <span>8.2 CGPA · MAM College CSE</span>
                    </div>
                  </div>
                </div>

                {/* HUD Biometrics strip */}
                <div className="mt-3 p-2.5 rounded-lg bg-zinc-900/80 border border-zinc-800 flex items-center justify-between text-xs font-mono">
                  <div className="flex items-center gap-1.5 text-zinc-300">
                    <MapPin className="w-3.5 h-3.5 text-red-400" />
                    <span>Neyveli, Tamil Nadu</span>
                  </div>
                  <span className="text-emerald-400 font-semibold">STATUS: ACTIVE</span>
                </div>
              </div>
            </div>

            {/* Captain's Moral Quote Card */}
            <div className="w-full max-w-sm mt-4 p-4 rounded-xl bg-blue-950/30 border border-blue-900/50 backdrop-blur-sm">
              <p className="text-xs text-zinc-300 italic font-medium leading-relaxed">
                "{PORTFOLIO_DATA.profile.philosophy}"
              </p>
              <div className="mt-2 flex items-center justify-between text-[11px] font-mono text-blue-400">
                <span>SoRa INNOVATIVE SOLUTION</span>
                <span>CO-FOUNDER</span>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Foundation & Journey Dossier */}
          <div className="lg:col-span-7 flex flex-col">
            {/* Dossier Tabs */}
            <div className="flex items-center gap-2 p-1.5 bg-zinc-900/90 rounded-xl border border-zinc-800 mb-6">
              <button
                onClick={() => {
                  setActiveTab('bio');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'bio'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Core Dossier & Honors
              </button>
              <button
                onClick={() => {
                  setActiveTab('journey');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'journey'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Career Milestones
              </button>
              <button
                onClick={() => {
                  setActiveTab('certifications');
                  soundEffects.playShieldClink();
                }}
                className={`flex-1 py-2 text-xs font-bold rounded-lg transition-all ${
                  activeTab === 'certifications'
                    ? 'bg-blue-600 text-white shadow-md shadow-blue-950'
                    : 'text-zinc-400 hover:text-white'
                }`}
              >
                Certifications & Sports
              </button>
            </div>

            {/* Tab 1: Bio & Core Pillars */}
            {activeTab === 'bio' && (
              <div className="space-y-6 animate-in fade-in duration-200">
                <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800">
                  <h3 className="text-xl font-bold text-white mb-3">
                    Engineering Logic Meets High-Growth Marketing
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    CSE graduate (<strong className="text-white">8.2 CGPA</strong>, Anna University) and Co-Founder of <strong className="text-white">SoRa Innovative Solution</strong>. I turn business goals into clean websites and growth campaigns.
                  </p>

                  <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-xs font-mono text-blue-400 font-bold uppercase">
                        Core CS Strength
                      </div>
                      <p className="text-xs text-zinc-300 mt-1">
                        Data Structures, OOP, Algorithms &amp; SQL Databases.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
                      <div className="text-xs font-mono text-red-400 font-bold uppercase">
                        SoRa Founder
                      </div>
                      <p className="text-xs text-zinc-300 mt-1">
                        Client websites, branding &amp; digital growth delivery.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Key Honors & Athletic Disciplines */}
                <div className="p-6 rounded-2xl bg-zinc-950/80 border border-zinc-800">
                  <h4 className="text-sm font-bold text-zinc-200 uppercase tracking-wider mb-4 font-mono">
                    Captain's Hall of Disciplines
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <Trophy className="w-5 h-5 text-amber-400 mb-2" />
                      <div className="text-xs font-bold text-white">Zone Handball Champion</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">Under-17 School Zone Board</div>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <FileCheck className="w-5 h-5 text-blue-400 mb-2" />
                      <div className="text-xs font-bold text-white">English Typewriting Junior</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">High Keyboard Accuracy</div>
                    </div>

                    <div className="p-3 rounded-xl bg-zinc-900/70 border border-zinc-800 flex flex-col justify-between">
                      <Plane className="w-5 h-5 text-emerald-400 mb-2" />
                      <div className="text-xs font-bold text-white">Drone UAV Avionics</div>
                      <div className="text-[11px] text-zinc-400 mt-0.5">Jet Aerospace Certified</div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Tab 2: Career Journey Milestones */}
            {activeTab === 'journey' && (
              <div className="space-y-4 animate-in fade-in duration-200">
                {PORTFOLIO_DATA.journey.map((item, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800 hover:border-blue-700/50 transition-colors">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="text-xs font-mono font-bold text-blue-400">
                        {item.period}
                      </span>
                      <span className="text-xs text-zinc-400">
                        {item.location}
                      </span>
                    </div>

                    <h4 className="text-base font-bold text-white">
                      {item.title}
                    </h4>
                    <div className="text-xs text-zinc-300 font-semibold mb-3">
                      {item.organization}
                    </div>

                    <ul className="space-y-1.5 text-xs text-zinc-400 mb-3">
                      {item.points.map((pt, pIdx) => (
                        <li key={pIdx} className="flex items-start gap-2">
                          <CheckCircle className="w-3.5 h-3.5 text-blue-500 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Clean unboxed tags with typographic separators */}
                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-zinc-400 pt-2 border-t border-zinc-800/80">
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
              <div className="space-y-4 animate-in fade-in duration-200">
                {PORTFOLIO_DATA.profile.certifications.map((cert, idx) => (
                  <div key={idx} className="p-5 rounded-2xl bg-zinc-950/80 border border-zinc-800">
                    <div className="flex items-center gap-3 mb-2">
                      <Award className="w-5 h-5 text-amber-400" />
                      <div>
                        <h4 className="text-sm font-bold text-white">{cert.title}</h4>
                        <div className="text-xs text-blue-400 font-mono">{cert.issuer}</div>
                      </div>
                    </div>
                    <p className="text-xs text-zinc-300 mt-2 leading-relaxed">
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
