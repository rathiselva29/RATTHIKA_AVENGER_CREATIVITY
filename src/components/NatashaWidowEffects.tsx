import React, { useState } from 'react';
import { ShieldAlert, Crosshair, Zap, Eye, Radio } from 'lucide-react';
import { soundEffects } from '../utils/audio';

export const NatashaWidowPose: React.FC = () => {
  const [isEmpActive, setIsEmpActive] = useState<boolean>(false);

  const handleTriggerEmp = () => {
    soundEffects.playHudBeep();
    setIsEmpActive(true);
    setTimeout(() => setIsEmpActive(false), 1200);
  };

  return (
    <div className="relative w-full rounded-2xl bg-gradient-to-r from-zinc-950 via-rose-950/20 to-zinc-950 border-2 border-rose-900/40 p-6 sm:p-8 overflow-hidden shadow-2xl mb-10 group">
      {/* Covert Radar Grid Background */}
      <div className="absolute inset-0 hud-grid opacity-30 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-1/2 bg-gradient-to-l from-rose-600/10 to-transparent pointer-events-none" />

      {/* Target Reticles in Corners */}
      <div className="absolute top-3 left-4 text-[10px] font-mono text-rose-500/80 flex items-center gap-1.5">
        <Crosshair className="w-3.5 h-3.5 text-rose-500 animate-spin" style={{ animationDuration: '8s' }} />
        <span>AGENT ROMANOFF // COVERT DOSSIER ACQUIRED</span>
      </div>

      <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
        {/* Left: Natasha Romanoff Full Tactical Action Pose */}
        <div className="md:col-span-5 flex flex-col items-center justify-center">
          <div
            onClick={handleTriggerEmp}
            className="relative cursor-pointer group/pose"
            title="Click to trigger Natasha's Widow's Bite Shockwave!"
          >
            {/* Electric EMP Burst Aura */}
            <div
              className={`absolute -inset-4 rounded-full bg-cyan-400/20 blur-xl transition-all duration-300 ${
                isEmpActive ? 'scale-125 opacity-90' : 'opacity-40 group-hover/pose:opacity-75'
              }`}
            />

            {/* Natasha Tactical Silhouette Vector Art */}
            <div className="relative w-48 sm:w-56 h-64 sm:h-72 flex flex-col items-center justify-end select-none">
              {/* Electric Shock Batons Glowing */}
              <div className="absolute top-10 left-3 w-1.5 h-36 bg-cyan-300 rounded-full shadow-[0_0_15px_#22d3ee] transform -rotate-25 animate-pulse" />
              <div className="absolute top-10 right-3 w-1.5 h-36 bg-cyan-300 rounded-full shadow-[0_0_15px_#22d3ee] transform rotate-25 animate-pulse" />

              {/* Natasha Figure */}
              <div className="relative flex flex-col items-center z-10">
                {/* Hair & Head with Auburn Highlights */}
                <div className="relative w-14 h-16 bg-gradient-to-b from-amber-700 via-rose-900 to-black rounded-full border border-rose-500/60 shadow-lg flex items-center justify-center">
                  <div className="w-10 h-12 bg-zinc-950 rounded-full mt-2 flex flex-col items-center justify-center">
                    {/* Glowing Tactical Comm Headset */}
                    <div className="w-full flex justify-between px-1">
                      <span className="w-1.5 h-1.5 rounded-full bg-rose-500" />
                      <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    </div>
                  </div>
                </div>

                {/* Tactical Black Bodysuit with Widow Hourglass Emblem */}
                <div className="relative w-24 h-32 bg-zinc-900 rounded-t-3xl border-t border-rose-500/80 shadow-2xl flex flex-col items-center pt-2">
                  {/* Glowing Red Hourglass Emblem */}
                  <div className="relative my-1">
                    <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-t-[8px] border-t-rose-600 drop-shadow-[0_0_6px_#f43f5e]" />
                    <div className="w-0 h-0 border-l-[6px] border-l-transparent border-r-[6px] border-r-transparent border-b-[8px] border-b-rose-600 drop-shadow-[0_0_6px_#f43f5e]" />
                  </div>

                  {/* Tactical Holsters & Belts */}
                  <div className="w-full h-1 bg-rose-700 mt-2" />
                  <div className="flex gap-4 mt-2">
                    <div className="w-3 h-8 bg-zinc-800 rounded-sm border border-zinc-700" />
                    <div className="w-3 h-8 bg-zinc-800 rounded-sm border border-zinc-700" />
                  </div>
                </div>

                {/* Action Crouch Legs Base */}
                <div className="w-40 h-10 bg-zinc-950 rounded-full border-t border-zinc-800 flex justify-between px-6">
                  <div className="w-8 h-8 bg-zinc-900 rounded-full transform -rotate-12 border-b-2 border-rose-600" />
                  <div className="w-8 h-8 bg-zinc-900 rounded-full transform rotate-12 border-b-2 border-rose-600" />
                </div>
              </div>

              {/* Click interactive prompt */}
              <div className="absolute -bottom-2 bg-rose-600 text-white text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full shadow-lg">
                CLICK TO FIRE WIDOW'S BITE ⚡
              </div>
            </div>
          </div>
        </div>

        {/* Right: Tactical Mission Telemetry & Dossier */}
        <div className="md:col-span-7 flex flex-col justify-center">
          <div className="inline-flex items-center gap-2 text-xs font-mono text-rose-400 font-bold uppercase tracking-wider mb-2">
            <Radio className="w-4 h-4 text-rose-500 animate-pulse" />
            <span>COVERT OPERATIONS & GROWTH ARCHITECTURE</span>
          </div>

          <h3 className="text-2xl sm:text-3xl font-black text-white leading-tight">
            "Red in My Ledger? We Wipe It Out with Tactical Traffic."
          </h3>

          <p className="text-xs sm:text-sm text-zinc-300 mt-2 leading-relaxed">
            Just like Natasha Romanoff in the field, every digital presence campaign is executed with tactical precision, absolute stealth, and zero wasted motion. From indexing on Google Search Console to engineering high-converting WhatsApp lead funnels.
          </p>

          {/* Tactical Specs Strip */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-4 pt-4 border-t border-zinc-800">
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <span className="text-[10px] font-mono text-zinc-400 block">STEALTH PROTOCOL</span>
              <span className="text-xs font-bold text-rose-400">Organic White-Hat SEO</span>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <span className="text-[10px] font-mono text-zinc-400 block">TACTICAL CONVERSION</span>
              <span className="text-xs font-bold text-rose-400">1-Click WhatsApp Funnels</span>
            </div>
            <div className="p-2.5 rounded-xl bg-zinc-900/60 border border-zinc-800">
              <span className="text-[10px] font-mono text-zinc-400 block">FIELD EVIDENCE</span>
              <span className="text-xs font-bold text-rose-400">VY Enterprises B2B</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
