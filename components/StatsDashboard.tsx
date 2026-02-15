
import React, { useMemo } from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts';
import { Macros } from '../types';
import { COLORS } from '../constants';

interface Props {
  macros: Macros;
}

const StatsDashboard: React.FC<Props> = ({ macros }) => {
  const pieData = useMemo(() => [
    { name: 'Protein', value: Math.max(0, macros.protein * 4), color: COLORS.protein },
    { name: 'Carbs', value: Math.max(0, macros.carbs * 4), color: COLORS.carbs },
    { name: 'Fat', value: Math.max(0, macros.fat * 9), color: COLORS.fat },
  ], [macros.protein, macros.carbs, macros.fat]);

  const currentTotal = pieData.reduce((acc, curr) => acc + curr.value, 0);

  return (
    <div className="w-full">
      <div className="bg-white p-6 rounded-3xl shadow-sm h-72 flex flex-col items-center justify-center relative transition-all duration-300">
        <h3 className="text-sm font-bold text-gray-400 uppercase mb-2 absolute top-6">Macro Balance</h3>
        
        <div className="w-full h-full pt-8">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={pieData}
                innerRadius={70}
                outerRadius={95}
                paddingAngle={4}
                dataKey="value"
                stroke="none"
                isAnimationActive={false} // Disable animation for instant feedback while dragging
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                formatter={(value: number) => [`${value.toFixed(0)} kcal`, '']}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="absolute flex flex-col items-center justify-center pt-8 pointer-events-none">
          <span className="text-3xl font-black text-gray-800 transition-all duration-75">
            {currentTotal.toFixed(0)}
          </span>
          <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Kcal Total</span>
        </div>
      </div>
    </div>
  );
};

export default StatsDashboard;
