
import React, { useState, useEffect, useCallback, useMemo } from 'react';
import { Filters, Recipe, Macros, MealType } from './types';
import { INITIAL_MACROS, MEAL_TYPES, COLORS } from './constants';
import MacroSliders from './components/MacroSliders';
import StatsDashboard from './components/StatsDashboard';
import RecipeCard from './components/RecipeCard';
import RecipeDetail from './components/RecipeDetail';
import { fetchRecipes } from './services/geminiService';
import { Sparkles, Loader2, ChefHat, Heart, RotateCcw, Search } from 'lucide-react';

const App: React.FC = () => {
  const [filters, setFilters] = useState<Filters>({
    macros: INITIAL_MACROS,
    mealType: 'Lunch',
    maxTime: 30,
    isKeto: false,
    isLowCarb: false,
    isHighProtein: true,
    isVegetarian: false,
    isNoDairy: false,
    isNoGluten: false,
    budget: 'Medium'
  });

  const [rawRecipes, setRawRecipes] = useState<Recipe[]>([]);
  const [loading, setLoading] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Function to handle slider changes with improved syncing logic
  const handleMacroChange = (newMacros: Macros, changedField: keyof Macros) => {
    let updated = { ...newMacros };

    if (changedField === 'calories') {
      // If calories changed, scale P/C/F proportionally to match the new calorie target
      const currentSum = (filters.macros.protein * 4) + (filters.macros.carbs * 4) + (filters.macros.fat * 9);
      if (currentSum > 0) {
        const ratio = updated.calories / currentSum;
        updated.protein = Math.round(filters.macros.protein * ratio);
        updated.carbs = Math.round(filters.macros.carbs * ratio);
        updated.fat = Math.round(filters.macros.fat * ratio);
      }
    } else {
      // If a specific macro changed, update the calorie total to match the sum
      updated.calories = (updated.protein * 4) + (updated.carbs * 4) + (updated.fat * 9);
    }

    setFilters(prev => ({ ...prev, macros: updated }));
  };

  const handleFetch = useCallback(async () => {
    setLoading(true);
    try {
      const results = await fetchRecipes(filters);
      setRawRecipes(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [filters]);

  useEffect(() => {
    const timer = setTimeout(() => {
      handleFetch();
    }, 1000);
    return () => clearTimeout(timer);
  }, [filters.macros, filters.mealType, filters.isKeto, filters.isVegetarian]);

  const processedRecipes = useMemo(() => {
    return rawRecipes.map(recipe => {
      const { macros: target } = filters;
      const { macros: actual } = recipe;

      const calcDev = (a: number, t: number) => {
        if (t === 0) return a === 0 ? 1 : 0;
        return Math.max(0, 1 - Math.abs(a - t) / t);
      };

      const scores = [
        calcDev(actual.protein, target.protein) * 0.3,
        calcDev(actual.carbs, target.carbs) * 0.25,
        calcDev(actual.fat, target.fat) * 0.25,
        calcDev(actual.calories, target.calories) * 0.2
      ];

      const matchScore = Math.round(scores.reduce((a, b) => a + b, 0) * 100);
      return { ...recipe, matchScore };
    }).sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0));
  }, [rawRecipes, filters.macros]);

  const toggleFilter = (key: keyof Filters) => {
    setFilters(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const surpriseMe = () => {
    const p = Math.floor(Math.random() * 60) + 10;
    const c = Math.floor(Math.random() * 100) + 10;
    const f = Math.floor(Math.random() * 50) + 5;
    const kcal = (p * 4) + (c * 4) + (f * 9);
    setFilters(prev => ({ 
      ...prev, 
      macros: { protein: p, carbs: c, fat: f, calories: kcal } 
    }));
  };

  return (
    <div className="min-h-screen bg-[#fdfdfd] text-gray-900 pb-12">
      <header className="sticky top-0 z-40 bg-white/80 backdrop-blur-xl border-b border-gray-100 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <ChefHat size={24} />
          </div>
          <div>
            <h1 className="text-xl font-black tracking-tight text-gray-800">HoyMeComo</h1>
            <p className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">Powered by Gemini</p>
          </div>
        </div>
        <button className="relative w-10 h-10 bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center justify-center text-gray-400">
          <Heart size={20} />
          {favorites.length > 0 && (
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white">
              {favorites.length}
            </span>
          )}
        </button>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-6 space-y-8">
        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black text-gray-800">Your Target</h2>
            <button 
              onClick={surpriseMe}
              className="flex items-center gap-2 bg-emerald-50 text-emerald-600 px-4 py-2 rounded-2xl font-bold text-xs hover:bg-emerald-100 transition-colors"
            >
              <Sparkles size={14} />
              Surprise Me
            </button>
          </div>

          <StatsDashboard macros={filters.macros} />
          
          <MacroSliders 
            macros={filters.macros} 
            onChange={handleMacroChange} 
          />
        </section>

        <section className="space-y-4">
          <div className="flex gap-2 overflow-x-auto pb-2 no-scrollbar">
            {MEAL_TYPES.map((type) => (
              <button
                key={type}
                onClick={() => setFilters({...filters, mealType: type as MealType})}
                className={`flex-shrink-0 px-6 py-3 rounded-2xl font-bold text-sm transition-all ${
                  filters.mealType === type 
                  ? 'bg-gray-900 text-white shadow-xl shadow-gray-200 scale-105' 
                  : 'bg-white text-gray-500 border border-gray-100'
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {[
              { label: 'Keto', key: 'isKeto' },
              { label: 'Veggie', key: 'isVegetarian' },
              { label: 'Dairy Free', key: 'isNoDairy' },
              { label: 'Gluten Free', key: 'isNoGluten' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => toggleFilter(f.key as keyof Filters)}
                className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                  (filters as any)[f.key]
                  ? 'bg-emerald-500 border-emerald-500 text-white'
                  : 'bg-white border-gray-100 text-gray-500'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </section>

        <section className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-black text-gray-800">
              {loading ? 'Finding Best Matches...' : 'Closest Macro Matches'}
            </h2>
            {!loading && (
              <button onClick={handleFetch} className="text-emerald-500 p-2 rounded-xl hover:bg-emerald-50">
                <RotateCcw size={20} />
              </button>
            )}
          </div>

          {loading ? (
            <div className="flex flex-col items-center justify-center py-20 space-y-4">
              <Loader2 size={48} className="text-emerald-500 animate-spin" />
              <p className="text-gray-400 font-bold animate-pulse">Scanning reputable sources for macros...</p>
            </div>
          ) : processedRecipes.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {processedRecipes.map((recipe) => (
                <RecipeCard 
                  key={recipe.id} 
                  recipe={recipe} 
                  onClick={() => setSelectedRecipe(recipe)} 
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-20 bg-gray-50 rounded-[3rem] border-2 border-dashed border-gray-200">
              <h3 className="text-lg font-bold text-gray-400">No strict matches found.</h3>
              <p className="text-sm text-gray-300">Try loosening your macro constraints slightly.</p>
            </div>
          )}
        </section>
      </main>

      {selectedRecipe && (
        <RecipeDetail 
          recipe={selectedRecipe} 
          onClose={() => setSelectedRecipe(null)} 
          onSwap={() => {
            setSelectedRecipe(null);
            handleFetch();
          }}
        />
      )}
    </div>
  );
};

export default App;
