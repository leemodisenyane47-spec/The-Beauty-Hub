import React from 'react';
import { Category } from '../types';
import { cn } from '../lib/utils';

interface CategoryTabsProps {
  categories: Category[];
  active: Category;
  onChange: (category: Category) => void;
}

export const CategoryTabs: React.FC<CategoryTabsProps> = ({ categories, active, onChange }) => {
  return (
    <div className="w-full border-b border-brand-accent/10 whitespace-nowrap overflow-x-auto no-scrollbar scroll-smooth">
      <div className="max-w-7xl mx-auto px-6 flex justify-center min-w-max">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => onChange(cat)}
            className="relative px-8 py-6 text-[11px] uppercase font-semibold tracking-widest transition-colors outline-none"
          >
            <span className={cn(
              "transition-all duration-500",
              active === cat ? "text-slate-900" : "text-slate-400 hover:text-slate-600"
            )}>
              {cat}
            </span>
            {active === cat && (
              <div 
                className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-[3px] bg-brand-accent rounded-full"
              />
            )}
          </button>
        ))}
      </div>
    </div>
  );
};
