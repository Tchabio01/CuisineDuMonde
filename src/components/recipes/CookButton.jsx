import React, { useState } from 'react';
import { ChefHat, Check } from 'lucide-react';
import { useGamification } from '../../context/GamificationContext';

export function CookButton({ recipe, variant = 'default' }) {
  const { markRecipeCooked, isCooked } = useGamification();
  const [justCooked, setJustCooked] = useState(false);
  const cooked = isCooked(recipe.id);

  const handleClick = (e) => {
    e.stopPropagation();
    const newBadges = markRecipeCooked(recipe);
    setJustCooked(true);
    setTimeout(() => setJustCooked(false), 2000);
    if (newBadges && newBadges.length > 0) {
      // Petit feedback : on utilise une alert simple pour rester léger
      // Tu pourras remplacer par un toast plus tard
      console.log('Nouveaux badges :', newBadges.map(b => b.label).join(', '));
    }
  };

  if (variant === 'compact') {
    return (
      <button
        onClick={handleClick}
        disabled={cooked}
        className={`text-[11px] font-bold px-2 py-1 rounded-lg flex items-center gap-1 transition-all ${
          cooked
            ? 'bg-emerald-100 text-emerald-700 cursor-default'
            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 active:scale-95'
        }`}
        title={cooked ? 'Déjà cuisinée' : 'Marquer comme cuisinée'}
      >
        {cooked || justCooked ? (
          <>
            <Check className="w-3 h-3" />
            Cuisinée
          </>
        ) : (
          <>
            <ChefHat className="w-3 h-3" />
            J'ai cuisiné
          </>
        )}
      </button>
    );
  }

  return (
    <button
      onClick={handleClick}
      disabled={cooked}
      className={`w-full px-4 py-2.5 rounded-2xl text-sm font-bold flex items-center justify-center gap-2 transition-all ${
        cooked
          ? 'bg-emerald-100 text-emerald-700 cursor-default'
          : 'bg-amber-600 hover:bg-amber-700 text-white shadow-xs active:scale-95'
      }`}
    >
      {cooked || justCooked ? (
        <>
          <Check className="w-4 h-4" />
          Déjà cuisinée
        </>
      ) : (
        <>
          <ChefHat className="w-4 h-4" />
          J'ai cuisiné cette recette
        </>
      )}
    </button>
  );
}
