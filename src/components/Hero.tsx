import React from 'react';
import heroImage from '@/src/assets/images/regenerated_image_1778971622451.png';

interface HeroProps {
  onBookingClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onBookingClick }) => {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage}
          alt="Salon Interior"
          className="w-full h-full object-cover grayscale-[0.2]"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-dark/30" />
      </div>

      <div className="relative z-10 text-center text-white px-6">
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-serif mb-4 tracking-tight text-[#fff662] leading-tight">
            Elevate Your <br />
            Natural Beauty
          </h2>
          <p className="text-sm md:text-xl font-light tracking-wide max-w-2xl mx-auto opacity-90 uppercase text-[10px] md:text-[12px] md:tracking-[0.2em] tracking-[0.1em]">
            A sanctuary of serenity and precision
          </p>
          <div className="mt-12">
            <button 
              onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
              className="group relative px-10 py-4 bg-transparent border border-white/40 hover:border-white transition-colors"
            >
              <span className="relative z-10 uppercase text-xs tracking-[0.3em]">Explore Services</span>
              <div className="absolute inset-0 bg-white scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-500 opacity-10" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-40">
        <div className="w-[1px] h-12 bg-white" />
      </div>
    </section>
  );
};
