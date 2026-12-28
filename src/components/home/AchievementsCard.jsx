import React, { useState } from 'react';
import { Flame, Lock, Bell } from 'lucide-react';
import { BADGES } from '../../utils/gamification';
import { useGamification } from '../../context/GamificationContext';
import { ReminderSettings } from './ReminderSettings';

export function AchievementsCard() {
  const { streak, badgesUnlocked, cookedRecipeIds } = useGamification();
  const [showReminders, setShowReminders] = useState(false);

  const unlockedCount = badgesUnlocked.length;
  const totalCount = BADGES.length;

  return (
    <>
      <section>
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-400 mb-3 px-1">
          Mes exploits
        </h2>
        <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-amber-950 rounded-3xl p-5 text-white shadow-lg space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-2xl bg-white/10 p-2.5">
                <Flame className="w-6 h-6 text-orange-400" />
              </div>
              <div>
                <div className="text-2xl font-black leading-none">
                  {streak.current}
                  <span className="text-sm font-bold text-stone-400 ml-1">
                    jour{streak.current > 1 ? 's' : ''}
                  </span>
                </div>
                <div className="text-[11px] text-stone-300 mt-0.5">
                  Série en cours · Record : {streak.best}
                </div>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setShowReminders(true)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
                aria-label="Configurer les rappels"
                title="Configurer les rappels"
              >
                <Bell className="w-4 h-4" />
              </button>
              <div className="text-right">
                <div className="text-xs text-stone-400">Recettes cuisinées</div>
                <div className="text-lg font-black">{cookedRecipeIds.length}</div>
              </div>
            </div>
          </div>

          <div>
            <div className="flex items-center justify-between text-xs text-stone-300 mb-2">
              <span>Badges débloqués</span>
              <span className="font-bold">
                {unlockedCount}/{totalCount}
              </span>
            </div>
            <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-orange-500 to-amber-400 rounded-full transition-all"
                style={{ width: `${(unlockedCount / totalCount) * 100}%` }}
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2">
            {BADGES.map((badge) => {
              const unlocked = badgesUnlocked.includes(badge.id);
              return (
                <div
                  key={badge.id}
                  title={badge.desc}
                  className={`relative rounded-xl px-2.5 py-1.5 text-xs font-bold flex items-center gap-1.5 transition-all ${
                    unlocked
                      ? 'bg-white/20 text-white'
                      : 'bg-white/5 text-stone-500'
                  }`}
                >
                  {unlocked ? (
                    <span className="text-base leading-none">{badge.emoji}</span>
                  ) : (
                    <Lock className="w-3 h-3" />
                  )}
                  <span className="hidden sm:inline">{badge.label}</span>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {showReminders && (
        <ReminderSettings onClose={() => setShowReminders(false)} />
      )}
    </>
  );
}
