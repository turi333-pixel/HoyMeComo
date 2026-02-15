
import React from 'react';
import { Recipe } from '../types';
import { Clock, ShieldCheck, Zap, Target } from 'lucide-react';

interface Props {
  recipe: Recipe;
  onClick: () => void;
}

const RecipeCard: React.FC<Props> = ({ recipe, onClick }) => {
  const getMatchColor = (score: number) => {
    if (score >= 90) return 'text-emerald-500 bg-emerald-50 border-emerald-100';
    if (score >= 75) return 'text-amber-500 bg-amber-50 border-amber-100';
    return 'text-red-500 bg-red-50 border-red-100';
  };

  return (
    <div 
      onClick={onClick}
      className="bg-white rounded-[2rem] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer group flex flex-col h-full border border-gray-100"
    >
      <div className="relative h-48 overflow-hidden">
        <img 
          src={recipe.image} 
          alt={recipe.title} 
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-4 left-4 flex flex-col gap-2">
          <div className="bg-white/90 backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm">
            <ShieldCheck size={14} className="text-emerald-500" />
            <span className="text-[10px] font-bold text-gray-700 uppercase">{recipe.confidence}% Trusted</span>
          </div>
          {recipe.matchScore !== undefined && (
            <div className={`backdrop-blur-md px-3 py-1 rounded-full flex items-center gap-1 shadow-sm border ${getMatchColor(recipe.matchScore)}`}>
              <Target size={14} />
              <span className="text-[10px] font-bold uppercase">{recipe.matchScore}% Match</span>
            </div>
          )}
        </div>
      </div>
      
      <div className="p-5 flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-bold text-gray-800 leading-tight group-hover:text-emerald-600 transition-colors">
            {recipe.title}
          </h3>
        </div>
        
        <p className="text-xs text-gray-500 mb-4 line-clamp-2 italic">
          "{recipe.description}"
        </p>

        <div className="grid grid-cols-2 gap-2 mb-4">
          <div className="bg-red-50 p-2 rounded-xl border border-red-100">
            <p className="text-[9px] text-red-400 font-bold uppercase">Protein</p>
            <p className="font-bold text-red-600">{recipe.macros.protein}g</p>
          </div>
          <div className="bg-blue-50 p-2 rounded-xl border border-blue-100">
            <p className="text-[9px] text-blue-400 font-bold uppercase">Carbs</p>
            <p className="font-bold text-blue-600">{recipe.macros.carbs}g</p>
          </div>
          <div className="bg-amber-50 p-2 rounded-xl border border-amber-100">
            <p className="text-[9px] text-amber-400 font-bold uppercase">Fat</p>
            <p className="font-bold text-amber-600">{recipe.macros.fat}g</p>
          </div>
          <div className="bg-purple-50 p-2 rounded-xl border border-purple-100">
            <p className="text-[9px] text-purple-400 font-bold uppercase">Kcal</p>
            <p className="font-bold text-purple-600">{recipe.macros.calories}</p>
          </div>
        </div>

        <div className="mt-auto flex items-center justify-between pt-4 border-t border-gray-50">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1 text-gray-500">
              <Clock size={14} />
              <span className="text-xs font-medium">{recipe.time}m</span>
            </div>
            <div className="flex items-center gap-1 text-gray-500">
              <Zap size={14} />
              <span className="text-xs font-medium">{recipe.difficulty || 'Easy'}</span>
            </div>
          </div>
          <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md uppercase max-w-[80px] truncate">
            {recipe.sourceName}
          </span>
        </div>
      </div>
    </div>
  );
};

export default RecipeCard;
