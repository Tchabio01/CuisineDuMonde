import React, { useState, useMemo, useEffect } from 'react';
import { Header } from './components/layout/Header';
import { BottomNav } from './components/layout/BottomNav';
import { FilterBar } from './components/recipes/FilterBar';
import { RecipeCard } from './components/recipes/RecipeCard';
import { RecipeDetailModal } from './components/recipes/RecipeDetailModal';
import { PantryAssistant } from './components/assistant/PantryAssistant';
import { ShoppingListView } from './components/shopping/ShoppingListView';
import { FavoritesView } from './components/favorites/FavoritesView';
import { MealPlanner } from './components/planner/MealPlanner';
import { HomePage } from './components/home/HomePage';
import { SponsoredCard } from './components/monetization/SponsoredCard';
import { PremiumModal } from './components/monetization/PremiumModal';
import { RECIPES } from './data/recipesData';
import { normalizeText } from './utils/recipeMatcher';
import { scheduleFromSettings } from './utils/reminders';
import { Sparkles, Compass, Flame, ChefHat } from 'lucide-react';

export function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [selectedRecipe, setSelectedRecipe] = useState(null);
  const [premiumModalRecipe, setPremiumModalRecipe] = useState(null);

  useEffect(() => {
    scheduleFromSettings();
  }, []);

  // Filters State
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContinent, setSelectedContinent] = useState('all');
  const [selectedCountry, setSelectedCountry] = useState('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedDiet, setSelectedDiet] = useState('all');

  // Filtered recipes
  const filteredRecipes = useMemo(() => {
    return RECIPES.filter(recipe => {
      // Search text filter
      if (searchQuery.trim()) {
        const query = normalizeText(searchQuery);
        const inTitle = normalizeText(recipe.title).includes(query);
        const inCountry = normalizeText(recipe.country).includes(query);
        const inContinent = normalizeText(recipe.continent).includes(query);
        const inIngredients = recipe.ingredients.some(ing =>
          normalizeText(ing.name).includes(query)
        );
        if (!inTitle && !inCountry && !inContinent && !inIngredients) {
          return false;
        }
      }

      // Continent filter
      if (selectedContinent !== 'all' && recipe.continent !== selectedContinent) {
        return false;
      }

      // Country filter
      if (selectedCountry !== 'all' && recipe.country !== selectedCountry) {
        return false;
      }

      // Meal type filter
      if (selectedCategory !== 'all' && recipe.category !== selectedCategory) {
        return false;
      }

      // Diet filter
      if (selectedDiet !== 'all' && (!recipe.diet || !recipe.diet.includes(selectedDiet))) {
        return false;
      }

      return true;
    });
  }, [searchQuery, selectedContinent, selectedCountry, selectedCategory, selectedDiet]);

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 flex flex-col font-sans">
      {/* Top Header */}
      <Header onOpenFridge={() => setActiveTab('fridge')} />

      {/* Main Container */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-3.5 sm:px-6 pt-4 pb-24">
        {/* VIEW 1: ACCUEIL */}
        {activeTab === 'home' && (
          <HomePage
            recipes={RECIPES}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
            onOpenPremium={(rec) => setPremiumModalRecipe(rec)}
            onNavigate={setActiveTab}
          />
        )}

        {/* VIEW 2: EXPLORER (PAYS & CONTINENTS) */}
        {activeTab === 'explore' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-stone-900 tracking-tight">
                Explorer les cuisines du monde
              </h2>
              <p className="text-xs text-stone-500 mt-0.5">
                Filtrer par continent, pays d'origine et spécialités locales.
              </p>
            </div>

            <FilterBar
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              selectedContinent={selectedContinent}
              setSelectedContinent={setSelectedContinent}
              selectedCountry={selectedCountry}
              setSelectedCountry={setSelectedCountry}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              selectedDiet={selectedDiet}
              setSelectedDiet={setSelectedDiet}
              totalResults={filteredRecipes.length}
            />

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {filteredRecipes.map(recipe => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onSelect={(rec) => setSelectedRecipe(rec)}
                  onOpenPremium={(rec) => setPremiumModalRecipe(rec)}
                />
              ))}
            </div>
          </div>
        )}

        {/* VIEW 3: PLANNING HEBDOMADAIRE */}
        {activeTab === 'planner' && (
          <MealPlanner
            recipes={RECIPES}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
          />
        )}

        {/* VIEW 3: ASSISTANT MON FRIGO */}
        {activeTab === 'fridge' && (
          <PantryAssistant
            recipes={RECIPES}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
          />
        )}

        {/* VIEW 4: LISTE DE COURSES */}
        {activeTab === 'cart' && (
          <ShoppingListView />
        )}

        {/* VIEW 5: FAVORIS */}
        {activeTab === 'favorites' && (
          <FavoritesView
            recipes={RECIPES}
            onSelectRecipe={(rec) => setSelectedRecipe(rec)}
            onExploreClick={() => setActiveTab('explore')}
          />
        )}
      </main>

      {/* Recipe Detail Modal */}
      {selectedRecipe && (
        <RecipeDetailModal
          recipe={selectedRecipe}
          onClose={() => setSelectedRecipe(null)}
        />
      )}

      {/* Premium Preview Modal */}
      {premiumModalRecipe && (
        <PremiumModal
          recipe={premiumModalRecipe}
          onClose={() => setPremiumModalRecipe(null)}
          onUnlockPreview={(rec) => {
            setSelectedRecipe(rec);
            setPremiumModalRecipe(null);
          }}
        />
      )}

      {/* Bottom Mobile Navigation */}
      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
}

export default App;
