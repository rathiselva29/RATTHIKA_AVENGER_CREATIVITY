import React from 'react';
import { Volume2, Sparkles, MessageCircle } from 'lucide-react';

interface ComicDialogueBubbleProps {
  character: string;
  heroEmoji: string;
  primaryQuote: string;
  quoteNode?: React.ReactNode;
  subQuote?: string;
  accentColor: string; // e.g. '#EF4444'
  bgGradient: string; // e.g. 'from-red-950 via-zinc-950 to-black'
  className?: string;
  onAudioPlay?: () => void;
}

export const ComicDialogueBubble: React.FC<ComicDialogueBubbleProps> = ({
  character,
  heroEmoji,
  primaryQuote,
  quoteNode,
  subQuote,
  accentColor,
  bgGradient,
  className = '',
  onAudioPlay
}) => {
  return (
    <div
      onClick={onAudioPlay}
      className={`relative inline-block my-5 cursor-pointer group transition-transform hover:scale-[1.02] active:scale-[0.98] ${className}`}
    >
      {/* Outer Comic Pop Aura */}
      <div
        className="absolute -inset-1 rounded-2xl blur-md opacity-40 group-hover:opacity-75 transition-opacity"
        style={{ backgroundColor: accentColor }}
      />

      {/* Comic Speech Bubble Box with 3D drop */}
      <div
        className={`relative px-5 py-4 sm:px-6 sm:py-5 rounded-2xl bg-gradient-to-r ${bgGradient} border-2 text-left shadow-2xl overflow-hidden`}
        style={{ borderColor: accentColor }}
      >
        {/* Halftone / scanline subtle pattern */}
        <div className="absolute inset-0 hud-grid opacity-25 pointer-events-none" />

        {/* Top Tagline with Speaker */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-1.5">
          <div className="inline-flex items-center gap-1.5 text-[11px] font-mono font-black uppercase tracking-wider text-zinc-300">
            <span className="text-sm">{heroEmoji}</span>
            <span style={{ color: accentColor }}>{character}</span>
            <span className="text-zinc-600">·</span>
            <span className="text-zinc-400">ICONIC MARVEL DIALOGUE</span>
          </div>

          <span
            className="flex items-center gap-1 text-[10px] font-mono px-2 py-0.5 rounded-full border border-white/10 text-zinc-300 bg-black/40 group-hover:border-white/30 transition-colors"
          >
            <Sparkles className="w-3 h-3 text-amber-300 animate-spin" style={{ animationDuration: '4s' }} />
            <span>POP QUOTE</span>
          </span>
        </div>

        {/* Primary Punchy Famous Dialogue */}
        <div className="relative z-10">
          <p className="text-xl sm:text-2xl md:text-3xl font-black uppercase tracking-tight text-white leading-tight font-display drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">
            "{quoteNode ?? primaryQuote}"
          </p>

          {subQuote && (
            <p className="mt-1.5 text-xs sm:text-sm text-zinc-300 font-medium italic">
              — {subQuote}
            </p>
          )}
        </div>

        {/* Bottom speech bubble triangle tail pointer */}
        <div
          className="absolute -bottom-2.5 left-8 w-5 h-5 rotate-45 border-r-2 border-b-2 bg-zinc-950"
          style={{ borderColor: accentColor }}
        />
      </div>
    </div>
  );
};
