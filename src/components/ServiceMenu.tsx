import React, { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Scissors, Feather, Sparkles, Eye, Flower2 } from 'lucide-react';
import { MENU_CATEGORIES } from '../constants';
import { cn, formatCurrency } from '../lib/utils';

const ServiceIcon = ({ category }: { category?: string }) => {
  const cat = category?.toUpperCase() || '';
  if (cat.includes('HAIR') || cat.includes('BRAID') || cat.includes('WIG')) return <Scissors size={20} strokeWidth={1.5} />;
  if (cat.includes('MASSAGE') || cat.includes('FEET')) return <Feather size={20} strokeWidth={1.5} />;
  if (cat.includes('NAIL')) return <Sparkles size={20} strokeWidth={1.5} />;
  if (cat.includes('BROW') || cat.includes('EYELASH') || cat.includes('FACIAL')) return <Eye size={20} strokeWidth={1.5} />;
  return <Flower2 size={20} strokeWidth={1.5} />;
};

interface ServiceMenuProps {
  onAddToCart: (item: any) => void;
}

export const ServiceMenu: React.FC<ServiceMenuProps> = ({ onAddToCart }) => {
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (title: string) => {
    setExpandedCategories(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-20">
      <div className="text-center mb-16">
        <span className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-semibold block mb-4">
          Complete Price List
        </span>
        <h2 className="text-4xl md:text-5xl font-serif text-brand-dark mb-6">
          The Beauty Hub Menu
        </h2>
        <div className="w-20 h-px bg-brand-accent mx-auto opacity-30" />
      </div>

      <div className="space-y-4">
        {MENU_CATEGORIES.map((category) => {
          const isExpanded = expandedCategories.includes(category.title);
          
          return (
            <div 
              key={category.title}
              className="border border-brand-accent/20 rounded-sm overflow-hidden bg-slate-50/95 backdrop-blur-sm shadow-sm"
            >
              <button
                onClick={() => toggleCategory(category.title)}
                className="w-full px-6 py-5 flex items-center justify-between group hover:bg-brand-accent/5 transition-colors text-left"
              >
                <h3 className="text-sm font-bold uppercase tracking-[0.2em] text-brand-dark group-hover:text-brand-accent transition-colors leading-relaxed">
                  {category.title}
                </h3>
                <div className="flex items-center gap-4 text-brand-accent/30 group-hover:text-brand-accent transition-colors">
                  <ServiceIcon category={category.title} />
                  {isExpanded ? (
                    <ChevronUp size={20} />
                  ) : (
                    <ChevronDown size={20} />
                  )}
                </div>
              </button>

              {isExpanded && (
                <div className="px-6 pb-6 pt-2 divide-y divide-brand-accent/5">
                  {category.items.map((item) => (
                    <div 
                      key={item.id}
                      className="py-4 flex items-center justify-between group/item"
                    >
                      <div className="flex-1 pr-4">
                        <p className="text-sm text-brand-dark font-medium leading-relaxed">{item.name}</p>
                        <p className="text-xs text-brand-accent mt-1">{formatCurrency(item.price)}</p>
                      </div>
                      <button
                        onClick={() => onAddToCart({
                          ...item,
                          description: `From ${category.title}`,
                          duration: 'Varies',
                          category: category.title,
                          image: '' // No longer using image here
                        })}
                        className="p-2 rounded-full border border-brand-accent/20 text-brand-accent hover:bg-brand-accent hover:text-white transition-all flex-shrink-0"
                      >
                        <Plus size={16} />
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
