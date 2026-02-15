
import React from 'react';
import { Macros } from '../types';
import { COLORS } from '../constants';

interface Props {
  macros: Macros;
  onChange: (macros: Macros, changedField: keyof Macros) => void;
}

const MacroSliders: React.FC<Props> = ({ macros, onChange }) => {
  const handleChange = (key: keyof Macros, val: number) => {
    onChange({ ...macros, [key]: val }, key);
  };

  return (
    <div className="space-y-6 bg-white p-6 rounded-3xl shadow-sm">
      <div>
        <div className="flex justify-between items-center mb-2">
          <label className="text-sm font-semibold text-gray-600">Target Meal Calories</label>
          <span className="text-xl font-bold" style={{ color: COLORS.calories }}>{macros.calories} kcal</span>
        </div>
        <input
          type="range"
          min="100"
          max="2000"
          step="25"
          value={macros.calories}
          onChange={(e) => handleChange('calories', parseInt(e.target.value))}
          className="w-full h-3 bg-gray-100 rounded-lg appearance-none cursor-pointer slider-thumb"
          style={{ color: COLORS.calories } as any}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Protein</label>
            <span className="font-bold" style={{ color: COLORS.protein }}>{macros.protein}g</span>
          </div>
          <input
            type="range"
            min="0"
            max="150"
            value={macros.protein}
            onChange={(e) => handleChange('protein', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{ color: COLORS.protein } as any}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Carbs</label>
            <span className="font-bold" style={{ color: COLORS.carbs }}>{macros.carbs}g</span>
          </div>
          <input
            type="range"
            min="0"
            max="250"
            value={macros.carbs}
            onChange={(e) => handleChange('carbs', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{ color: COLORS.carbs } as any}
          />
        </div>

        <div>
          <div className="flex justify-between items-center mb-2">
            <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Fat</label>
            <span className="font-bold" style={{ color: COLORS.fat }}>{macros.fat}g</span>
          </div>
          <input
            type="range"
            min="0"
            max="100"
            value={macros.fat}
            onChange={(e) => handleChange('fat', parseInt(e.target.value))}
            className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer slider-thumb"
            style={{ color: COLORS.fat } as any}
          />
        </div>
      </div>
    </div>
  );
};

export default MacroSliders;
