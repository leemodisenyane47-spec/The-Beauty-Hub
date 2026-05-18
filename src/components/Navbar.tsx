import React from 'react';
import { ShoppingBag, Menu } from 'lucide-react';
import { cn } from '../lib/utils';
import logo from '@/src/assets/images/logo-header.png';

interface NavbarProps {
  cartCount: number;
  onBookingClick: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ cartCount, onBookingClick }) => {
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-black border-b border-brand-accent/20">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <button className="lg:hidden p-2 text-white">
          <Menu size={24} />
        </button>
        
        <div className="flex items-center gap-4">
          <img 
            src={logo} 
            alt="The Beauty Hub & Spa Logo" 
            className="h-[40px] md:h-[60px] lg:h-[82px] w-auto object-contain"
            referrerPolicy="no-referrer"
          />
          <div className="flex flex-col items-start hidden sm:flex lg:flex">
            <h1 className="text-sm md:text-lg lg:text-xl font-light tracking-widest text-brand-accent uppercase leading-none">
              The Beauty Hub <span className="text-brand-accent font-normal">& Spa</span>
            </h1>
            <p className="text-[7px] md:text-[9px] uppercase tracking-[0.2em] text-white/50 mt-1">Minimalist Wellness & Care</p>
          </div>
        </div>

        <div className="flex items-center gap-2 md:gap-8">
          <button 
            onClick={onBookingClick}
            className="px-4 md:px-6 py-2 border border-brand-accent text-brand-accent text-[9px] md:text-[10px] font-bold uppercase tracking-[0.1em] md:tracking-[0.2em] hover:bg-brand-accent hover:text-white transition-all rounded-sm"
          >
            Book Now
          </button>
          
          <button 
            onClick={onBookingClick}
            className="relative p-2 text-white hover:text-brand-accent transition-colors"
          >
            <ShoppingBag size={24} strokeWidth={1.5} />
            {cartCount > 0 && (
              <span 
                className="absolute top-0 right-0 bg-brand-accent text-white text-[10px] w-5 h-5 rounded-full flex items-center justify-center font-bold"
              >
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </nav>
  );
};
