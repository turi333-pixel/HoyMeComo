
export interface Macros {
  protein: number;
  carbs: number;
  fat: number;
  calories: number;
}

export interface Recipe {
  id: string;
  title: string;
  image: string;
  macros: Macros;
  time: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  allergens: string[];
  tags: string[];
  confidence: number;
  matchScore?: number; // How well it matches the user's specific macro targets
  sourceName: string;
  sourceUrl: string;
  ingredients: { name: string; amount: string; unit: string }[];
  instructions: string[];
  description: string;
}

export type MealType = 'Snack' | 'Breakfast' | 'Lunch' | 'Dinner';

export interface Filters {
  macros: Macros;
  mealType: MealType;
  maxTime: number;
  isKeto: boolean;
  isLowCarb: boolean;
  isHighProtein: boolean;
  isVegetarian: boolean;
  isNoDairy: boolean;
  isNoGluten: boolean;
  budget: 'Low' | 'Medium' | 'High';
}
