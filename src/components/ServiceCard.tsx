import React from 'react';
import { Service, CartItem } from '../types';
import { formatCurrency, cn } from '../lib/utils';
import { Plus, Clock } from 'lucide-react';

interface ServiceCardProps {
  service: Service;
  onAddToCart: (service: Service) => void;
  isInCart: boolean;
}

export const ServiceCard: React.FC<ServiceCardProps> = ({ service, onAddToCart, isInCart }) => {
  return (
    <div 
      className="flex-shrink-0 w-[280px] sm:w-80 group cursor-pointer"
    >
      <div className="relative aspect-[4/5] overflow-hidden rounded-sm mb-4">
        <img 
          src={service.image} 
          alt={service.name}
          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/0 group-hover:bg-brand-dark/10 transition-colors" />
        
        <button 
          onClick={(e) => {
            e.stopPropagation();
            onAddToCart(service);
          }}
          className={cn(
            "absolute bottom-4 right-4 w-12 h-12 rounded-full flex items-center justify-center transition-all duration-300",
            isInCart ? "bg-brand-dark text-white" : "bg-white text-brand-dark hover:scale-110"
          )}
        >
          <Plus size={20} className={cn("transition-transform", isInCart && "rotate-45")} />
        </button>
      </div>

      <div className="space-y-1">
        <div className="flex justify-between items-baseline">
          <h3 className="text-xl font-serif text-brand-dark uppercase tracking-tight">{service.name}</h3>
          <span className="text-brand-dark font-semibold">{formatCurrency(service.price)}</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] uppercase tracking-widest text-slate-400 font-bold">
          <Clock size={12} />
          {service.duration}
        </div>
        <p className="text-xs text-slate-500 leading-relaxed font-light line-clamp-2 pt-2">
          {service.description}
        </p>
      </div>
    </div>
  );
};
