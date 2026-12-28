import React from 'react';
import { HeroGreeting } from './HeroGreeting';
import { StreakWarning } from './StreakWarning';
import { QuickActions } from './QuickActions';
import { StatsCards } from './StatsCards';
import { PantryPreview } from './PantryPreview';
import { DailyRecipes } from './DailyRecipes';
import { AchievementsCard } from './AchievementsCard';

export function HomePage({
  recipes,
  onSelectRecipe,
  onOpenPremium,
  onNavigate
}) {
  return (
    <div className="space-y-6 pb-4">
      <StreakWarning onNavigate={onNavigate} />
      <HeroGreeting onNavigate={onNavigate} />
      <QuickActions onNavigate={onNavigate} />
      <AchievementsCard />
      <StatsCards totalRecipes={recipes.length} />
      <PantryPreview
        recipes={recipes}
        onNavigate={onNavigate}
        onSelectRecipe={onSelectRecipe}
      />
      <DailyRecipes
        recipes={recipes}
        onSelectRecipe={onSelectRecipe}
        onNavigate={onNavigate}
      />
    </div>
  );
}
