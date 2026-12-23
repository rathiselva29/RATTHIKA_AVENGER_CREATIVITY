import React, { useState } from 'react';
import { ArrowUp, Zap } from 'lucide-react';
import { soundEffects } from '../utils/audio';
import { ThorBannerThunder } from './ThorBannerThunder';

export const AvengersFooter: React.FC = () => {
  const [thunderStrike, setThunderStrike] = useState<number>(0);

  const scrollToTop = () => {
    soundEffects.playArcPulse();
    setThunderStrike((s) => s + 1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative overflow-hidden border-t border-cyan-500/25 bg-black text-zinc-400 py-12">
      {/* Flying Mjolnir Hammer & Thunder Lightning Effect across Footer */}
      <ThorBannerThunder variant="footer" strikeSeed={thunderStrike} />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <span className="w-8 h-8 rounded-lg bg-red-600 text-white font-black text-xs flex items-center justify-center font-mono">
              C
            </span>
            <div>
              <span className="text-white font-bold text-sm block">
                CILLIAN MURPLY
              </span>
              <span className="text-xs text-zinc-400">
                SoRa Innovative Solution · Neyveli, India
              </span>
            </div>
          </div>

          <button
            onClick={() => {
              soundEffects.playArcPulse();
              setThunderStrike((s) => s + 1);
            }}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-cyan-950/50 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-semibold transition-colors cursor-pointer"
          >
            <Zap className="w-3.5 h-3.5" />
            <span>Summon Mjolnir Thunder</span>
          </button>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-zinc-300 hover:text-white text-xs font-mono transition-colors border border-zinc-800 cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-cyan-400" />
          </button>
        </div>

        <div className="mt-8 pt-6 border-t border-zinc-900 flex flex-col sm:flex-row items-center justify-between text-xs text-zinc-500 gap-2">
          <span>© {new Date().getFullYear()} Cillian Murply</span>
          <div className="flex items-center gap-4">
            <a href="https://github.com/rathiselva29" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">GitHub</a>
            <span>·</span>
            <a href="https://linkedin.com/in/ratthika-s29" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">LinkedIn</a>
            <span>·</span>
            <a href="https://instagram.com/rathii__selva" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">Instagram</a>
            <span>·</span>
            <a href="https://wa.me/917397732494" target="_blank" rel="noopener noreferrer" className="hover:text-zinc-200">WhatsApp</a>
          </div>
        </div>
      </div>
    </footer>
  );
};
