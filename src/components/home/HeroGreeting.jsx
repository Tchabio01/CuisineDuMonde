import React, { useMemo } from 'react';
import { Sparkles, Compass, Flame } from 'lucide-react';
import { getGreeting, getTodayLabel } from '../../utils/homeHelpers';

export function HeroGreeting({ onNavigate }) {
  const greeting = useMemo(() => getGreeting(), []);
  const today = useMemo(() => getTodayLabel(), []);

  return (
    <div className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 text-white p-6 sm:p-8 shadow-xl">
      {/* Dégradé animé en arrière-plan */}
      <div
        className="absolute inset-0 opacity-30 pointer-events-none"
        style={{
          background:
            'conic-gradient(from 180deg at 50% 50%, rgba(234,88,12,0.3), rgba(180,83,9,0.2), rgba(120,53,15,0.3), rgba(234,88,12,0.3))',
          animation: 'hero-spin 20s linear infinite'
        }}
      />
      <div className="relative z-10 max-w-2xl">
        <div className="flex items-center gap-2 text-xs text-stone-300 mb-2">
          <Flame className="w-3.5 h-3.5 text-brand-400" />
          <span className="capitalize font-semibold tracking-wide">{today}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
          <span className="mr-2">{greeting.emoji}</span>
          {greeting.title}
        </h1>
        <p className="text-sm sm:text-base text-stone-300 mt-2 max-w-lg leading-relaxed">
          {greeting.sub}
        </p>
        <div className="pt-4 flex flex-wrap gap-2">
          <button
            onClick={() => onNavigate('fridge')}
            className="px-4 py-2.5 rounded-xl bg-brand-600 hover:bg-brand-500 text-white text-sm font-bold shadow-md active:scale-95 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-4 h-4" />
            Cuisiner avec mon frigo
          </button>
          <button
            onClick={() => onNavigate('explore')}
            className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-sm font-semibold backdrop-blur-md transition-all flex items-center gap-1.5"
          >
            <Compass className="w-4 h-4" />
            Explorer les recettes
          </button>
        </div>
      </div>
    </div>
  );
}
