
import React, { useState } from 'react';
import { Recipe } from '../types';
import { X, Users, Printer, Share2, ShoppingCart, ArrowLeft, RefreshCw, Star } from 'lucide-react';

interface Props {
  recipe: Recipe;
  onClose: () => void;
  onSwap: () => void;
}

const RecipeDetail: React.FC<Props> = ({ recipe, onClose, onSwap }) => {
  const [servings, setServings] = useState(2);
  const [isSaved, setIsSaved] = useState(false);

  const scale = (amount: string) => {
    const num = parseFloat(amount);
    if (isNaN(num)) return amount;
    return (num * (servings / 2)).toFixed(1);
  };

  return (
    <div className="fixed inset-0 z-50 bg-white overflow-y-auto animate-in slide-in-from-bottom duration-300">
      <div className="relative h-80">
        <img src={recipe.image} className="w-full h-full object-cover" />
        <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
          <button 
            onClick={onClose}
            className="p-2 bg-white/90 backdrop-blur rounded-full shadow-lg"
          >
            <ArrowLeft size={24} />
          </button>
          <div className="flex gap-2">
            <button 
              onClick={() => setIsSaved(!isSaved)}
              className={`p-2 bg-white/90 backdrop-blur rounded-full shadow-lg ${isSaved ? 'text-pink-500' : 'text-gray-400'}`}
            >
              <Star size={24} fill={isSaved ? "currentColor" : "none"} />
            </button>
            <button className="p-2 bg-white/90 backdrop-blur rounded-full shadow-lg text-gray-600">
              <Share2 size={24} />
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-3xl mx-auto px-6 py-8 -mt-12 bg-white rounded-t-[3rem] relative z-10">
        <div className="flex justify-between items-start mb-4">
          <div>
            <span className="inline-block px-3 py-1 bg-emerald-100 text-emerald-700 text-[10px] font-bold uppercase rounded-full mb-2">
              {recipe.difficulty} • {recipe.time} mins
            </span>
            <h1 className="text-3xl font-extrabold text-gray-900 leading-tight">
              {recipe.title}
            </h1>
          </div>
          <button 
            onClick={onSwap}
            className="flex flex-col items-center gap-1 text-emerald-500 p-2 hover:bg-emerald-50 rounded-2xl transition-colors"
          >
            <RefreshCw size={24} />
            <span className="text-[10px] font-bold uppercase">Swap</span>
          </button>
        </div>

        <div className="flex items-center gap-6 mb-8 overflow-x-auto pb-4 scrollbar-hide">
          <div className="flex-shrink-0 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase">Kcal</p>
            <p className="text-xl font-black text-gray-800">{recipe.macros.calories}</p>
          </div>
          <div className="flex-shrink-0 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase">Protein</p>
            <p className="text-xl font-black text-red-500">{recipe.macros.protein}g</p>
          </div>
          <div className="flex-shrink-0 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase">Carbs</p>
            <p className="text-xl font-black text-blue-500">{recipe.macros.carbs}g</p>
          </div>
          <div className="flex-shrink-0 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase">Fat</p>
            <p className="text-xl font-black text-amber-500">{recipe.macros.fat}g</p>
          </div>
        </div>

        <div className="bg-gray-50 rounded-3xl p-6 mb-8 flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Users className="text-gray-400" />
            <div>
              <p className="text-xs font-bold text-gray-400 uppercase">Servings</p>
              <div className="flex items-center gap-3">
                <button onClick={() => setServings(Math.max(1, servings-1))} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold">-</button>
                <span className="font-bold text-lg">{servings}</span>
                <button onClick={() => setServings(servings+1)} className="w-8 h-8 rounded-full border border-gray-300 flex items-center justify-center font-bold">+</button>
              </div>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-emerald-500 text-white px-5 py-3 rounded-2xl font-bold text-sm shadow-lg shadow-emerald-200">
            <ShoppingCart size={18} />
            Add to List
          </button>
        </div>

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h2 className="text-xl font-extrabold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-emerald-500 rounded-full"></span>
              Ingredients
            </h2>
            <ul className="space-y-4">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between items-center pb-4 border-b border-gray-50">
                  <span className="text-gray-700 font-medium">{ing.name}</span>
                  <span className="bg-emerald-50 px-3 py-1 rounded-full text-emerald-700 font-bold text-xs">
                    {scale(ing.amount)} {ing.unit}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-extrabold mb-6 flex items-center gap-2">
              <span className="w-2 h-8 bg-blue-500 rounded-full"></span>
              Instructions
            </h2>
            <div className="space-y-6">
              {recipe.instructions.map((step, idx) => (
                <div key={idx} className="flex gap-4">
                  <span className="flex-shrink-0 w-8 h-8 bg-gray-100 rounded-xl flex items-center justify-center font-black text-gray-400 text-sm">
                    {idx + 1}
                  </span>
                  <p className="text-gray-600 leading-relaxed font-medium">
                    {step}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-gray-100 flex flex-col items-center">
          <p className="text-xs text-gray-400 font-bold uppercase mb-4">Original Source</p>
          <a 
            href={recipe.sourceUrl} 
            target="_blank" 
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-emerald-600 font-bold hover:underline"
          >
            {recipe.sourceName} <Share2 size={16} />
          </a>
          <p className="text-[10px] text-gray-400 mt-2 italic text-center max-w-xs">
            "HoyMeComo uses Gemini AI to aggregate recipes from trusted sources. Verify nutrition before cooking."
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetail;
