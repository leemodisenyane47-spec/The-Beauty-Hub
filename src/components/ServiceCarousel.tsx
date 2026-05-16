import React, { useRef } from 'react';
import { Service, Category } from '../types';
import { ServiceCard } from './ServiceCard';
import { ChevronRight, ChevronLeft } from 'lucide-react';

interface ServiceCarouselProps {
  services: Service[];
  activeCategory: Category;
  onAddToCart: (service: Service) => void;
  cartItems: Service[];
}

export const ServiceCarousel: React.FC<ServiceCarouselProps> = ({ 
  services, 
  activeCategory, 
  onAddToCart,
  cartItems 
}) => {
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const filteredServices = activeCategory === 'All' 
    ? services 
    : services.filter(s => s.category === activeCategory);

  const scrollLeft = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: -350, behavior: 'smooth' });
    }
  };

  const scrollRight = () => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: 350, behavior: 'smooth' });
    }
  };

  return (
    <div className="relative group py-12">
      <div className="flex items-center justify-between px-6 mb-8 max-w-7xl mx-auto">
        <h3 className="text-3xl font-serif text-brand-dark">Our Collections</h3>
        <div className="flex gap-2">
          <button 
            onClick={scrollLeft}
            className="p-2 border border-brand-accent/20 rounded-full hover:bg-brand-accent hover:text-white transition-all disabled:opacity-30"
          >
            <ChevronLeft size={20} />
          </button>
          <button 
            onClick={scrollRight}
            className="p-2 border border-brand-accent/20 rounded-full hover:bg-brand-accent hover:text-white transition-all"
          >
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      <div 
        ref={scrollRef}
        className="flex gap-8 overflow-x-auto px-6 lg:px-[max(1.5rem,calc((100vw-80rem)/2))] no-scrollbar snap-x snap-mandatory"
      >
        {filteredServices.map((service) => (
          <div key={service.id} className="snap-start">
            <ServiceCard 
              service={service} 
              onAddToCart={onAddToCart}
              isInCart={cartItems.some(item => item.id === service.id)}
            />
          </div>
        ))}
      </div>
    </div>
  );
};
