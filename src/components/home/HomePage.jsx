import React from 'react';
import { HeroGreeting } from './HeroGreeting';
import { QuickActions } from './QuickActions';
import { StatsCards } from './StatsCards';
import { PantryPreview } from './PantryPreview';
import { DailyRecipes } from './DailyRecipes';

export function HomePage({
  recipes,
  onSelectRecipe,
  onOpenPremium,
  onNavigate
}) {
  return (
    <div className="space-y-6 pb-4">
      <HeroGreeting onNavigate={onNavigate} />
      <QuickActions onNavigate={onNavigate} />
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
