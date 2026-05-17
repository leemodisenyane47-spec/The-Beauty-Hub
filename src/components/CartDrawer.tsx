import React from 'react';
import { X, Trash2, CalendarDays, Plus, Minus, Scissors, Feather, Sparkles, Eye, Flower2 } from 'lucide-react';
import { CartItem } from '../types';
import { formatCurrency, cn } from '../lib/utils';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onRemove: (id: string) => void;
  onUpdateQuantity: (id: string, delta: number) => void;
  onProceed: () => void;
}

const ServiceIcon = ({ category }: { category?: string }) => {
  const cat = category?.toUpperCase() || '';
  
  if (cat.includes('HAIR') || cat.includes('BRAID') || cat.includes('WIG')) {
    return <Scissors className="text-brand-accent/40" size={32} strokeWidth={1} />;
  }
  if (cat.includes('MASSAGE') || cat.includes('FEET')) {
    return <Feather className="text-brand-accent/40" size={32} strokeWidth={1} />;
  }
  if (cat.includes('NAIL')) {
    return <Sparkles className="text-brand-accent/40" size={32} strokeWidth={1} />;
  }
  if (cat.includes('BROW') || cat.includes('EYELASH') || cat.includes('FACIAL')) {
    return <Eye className="text-brand-accent/40" size={32} strokeWidth={1} />;
  }
  
  return <Flower2 className="text-brand-accent/40" size={32} strokeWidth={1} />;
};

export const CartDrawer: React.FC<CartDrawerProps> = ({ 
  isOpen, 
  onClose, 
  items, 
  onRemove,
  onUpdateQuantity,
  onProceed 
}) => {
  const totalPrice = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  if (!isOpen) return null;

  return (
    <>
      <div 
        onClick={onClose}
        className="fixed inset-0 bg-brand-dark/40 backdrop-blur-sm z-[60]"
      />
      <div 
        className="fixed top-0 right-0 h-full w-full max-w-md bg-brand-primary z-[70] shadow-2xl flex flex-col"
      >
        <div className="p-6 border-b border-brand-accent/10 flex items-center justify-between">
          <h2 className="text-2xl font-serif text-brand-dark uppercase tracking-tight">Your Selections</h2>
          <button onClick={onClose} className="p-2 hover:bg-brand-accent/10 rounded-full transition-colors">
            <X size={24} strokeWidth={1} />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
              <div className="w-16 h-16 bg-brand-subtle rounded-full flex items-center justify-center">
                <CalendarDays className="text-brand-accent/40" size={32} />
              </div>
              <p className="text-brand-dark/40 font-light italic">No services selected yet</p>
            </div>
          ) : (
            items.map((item) => (
              <div 
                key={item.id} 
                className="flex gap-4 items-start pb-6 border-b border-brand-accent/10 last:border-0"
              >
                <div className="w-16 h-20 bg-brand-subtle rounded-sm flex items-center justify-center flex-shrink-0 border border-brand-accent/5">
                  {item.image && item.image.startsWith('http') ? (
                    <img src={item.image} className="w-full h-full object-cover" />
                  ) : (
                    <ServiceIcon category={item.category} />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between items-start">
                    <h4 className="text-brand-dark font-serif uppercase tracking-tight truncate">{item.name}</h4>
                    <button onClick={() => onRemove(item.id)} className="text-brand-dark/30 hover:text-red-400 transition-colors">
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <p className="text-xs text-brand-dark/40 mt-1">{item.duration}</p>
                  
                  <div className="flex items-center justify-between mt-3">
                    <p className="text-brand-accent font-medium">{formatCurrency(item.price * item.quantity)}</p>
                    <div className="flex items-center gap-3 bg-brand-accent/5 rounded-full px-2 py-1">
                      <button 
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="p-1 hover:text-brand-accent transition-colors disabled:opacity-20"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs font-bold text-brand-dark min-w-[1rem] text-center">{item.quantity}</span>
                      <button 
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="p-1 hover:text-brand-accent transition-colors disabled:opacity-20"
                        disabled={item.quantity >= 5}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {items.length > 0 && (
          <div className="p-8 bg-white border-t border-slate-100 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-sm font-bold uppercase tracking-widest text-slate-900 border-b border-slate-100 pb-1">Total</span>
              <span className="text-2xl font-light text-brand-accent">{formatCurrency(totalPrice)}</span>
            </div>
            <button 
              onClick={onProceed}
              className="w-full py-5 bg-whatsapp text-white uppercase text-[10px] font-bold tracking-[0.3em] hover:brightness-95 transition-all duration-300 shadow-lg shadow-green-100 flex items-center justify-center gap-3 rounded-md"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
            Book via WhatsApp
          </button>
        </div>
      )}
    </div>
  </>
);
};
