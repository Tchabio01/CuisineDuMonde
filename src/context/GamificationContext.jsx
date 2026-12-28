import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  loadGamification,
  saveGamification,
  markRecipeCooked as markRecipeCookedPure
} from '../utils/gamification';

const GamificationContext = createContext();

export const GamificationProvider = ({ children }) => {
  const [state, setState] = useState(() => loadGamification());

  useEffect(() => {
    saveGamification(state);
  }, [state]);

  const markRecipeCooked = (recipe) => {
    const result = markRecipeCookedPure(recipe, state);
    setState(result.state);
    return result.newBadges;
  };

  return (
    <GamificationContext.Provider
      value={{
        streak: state.streak,
        cookedRecipeIds: state.cookedRecipeIds,
        badgesUnlocked: state.badgesUnlocked,
        markRecipeCooked,
        isCooked: (recipeId) => state.cookedRecipeIds.includes(recipeId)
      }}
    >
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => useContext(GamificationContext);
