import React from 'react';
import { stats } from '../data/firmData';
import { Award, Briefcase, TrendingUp, Users } from 'lucide-react';

const icons = [Award, Briefcase, TrendingUp, Users];

export default function StatsBar() {
  return (
    <div className="relative -mt-8 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 bg-white rounded-2xl shadow-xl border border-slate-200/80 p-6 sm:p-8">
        {stats.map((item, index) => {
          const Icon = icons[index % icons.length];
          return (
            <div 
              key={index} 
              className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-navy-950 flex items-center justify-center text-gold-400 flex-shrink-0 shadow-md">
                <Icon className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-extrabold text-navy-950 tracking-tight">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-semibold text-slate-800">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-500 hidden sm:block">
                  {item.sub}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
