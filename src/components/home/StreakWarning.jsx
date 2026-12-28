import React, { useState, useMemo } from 'react';
import { Flame, X } from 'lucide-react';
import { useGamification } from '../../context/GamificationContext';
import { dateKey } from '../../utils/gamification';
import { shouldShowStreakWarning, dismissStreakWarning } from '../../utils/reminders';

export function StreakWarning({ onNavigate }) {
  const { streak } = useGamification();
  const todayKey = useMemo(() => dateKey(), []);
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;
  if (!shouldShowStreakWarning(streak, todayKey)) return null;

  const handleDismiss = () => {
    dismissStreakWarning(todayKey);
    setDismissed(true);
  };

  return (
    <div className="rounded-3xl border border-amber-300 bg-gradient-to-r from-amber-50 to-orange-50 p-4 flex items-start gap-3 shadow-sm">
      <div className="rounded-2xl bg-amber-500/15 p-2.5 flex-shrink-0">
        <Flame className="w-5 h-5 text-amber-700" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-bold text-stone-900 text-sm">
          🔥 Ta série de {streak.current} jour{streak.current > 1 ? 's' : ''} est en danger
        </div>
        <p className="text-xs text-stone-600 mt-0.5">
          Cuisine une recette ce soir pour ne pas la perdre !
        </p>
        <button
          onClick={() => onNavigate && onNavigate('explore')}
          className="mt-2 text-xs font-bold text-amber-700 hover:underline"
        >
          Choisir une recette →
        </button>
      </div>
      <button
        onClick={handleDismiss}
        className="p-1 rounded-lg hover:bg-amber-100 text-amber-600"
        aria-label="Masquer"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
