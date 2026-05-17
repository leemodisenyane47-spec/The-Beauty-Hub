/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CategoryTabs } from './components/CategoryTabs';
import { ServiceCarousel } from './components/ServiceCarousel';
import { CartDrawer } from './components/CartDrawer';
import { BookingModal } from './components/BookingModal';
import { SERVICES, SALON_INFO } from './constants';
import { Service, Category, CartItem } from './types';
import { format } from 'date-fns';
import { ServiceMenu } from './components/ServiceMenu';
import { bookingService } from './services/bookingService';

export default function App() {
  const [categories] = useState<Category[]>(['All', 'Facial', 'Massage', 'Nails', 'Hair']);
  const [activeCategory, setActiveCategory] = useState<Category>('All');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isBookingOpen, setIsBookingOpen] = useState(false);

  useEffect(() => {
    bookingService.testConnection();
  }, []);

  const handleAddToCart = (service: Service) => {
    setCartItems(prev => {
      const exists = prev.find(item => item.id === service.id);
      if (exists) {
        return prev.map(item => 
          item.id === service.id 
            ? { ...item, quantity: Math.min(5, item.quantity + 1) }
            : item
        );
      }
      return [...prev, { ...service, quantity: 1 }];
    });
    setIsBookingOpen(true);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems(prev => 
      prev.map(item => {
        if (item.id === id) {
          const newQty = Math.max(1, Math.min(5, item.quantity + delta));
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const handleRemoveFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.id !== id));
  };

  const handleProceedToBooking = () => {
    setIsCartOpen(false);
    setIsBookingOpen(true);
  };

  const handleConfirmBooking = async (date: Date, time: string, personalData: { name: string; surname: string; phone: string }) => {
    const formattedDate = format(date, 'EEEE, MMMM do, yyyy');
    const serviceList = cartItems.map(item => `- ${item.name} x${item.quantity} (${item.duration})`).join('%0A');
    const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    
    // Save to Firestore
    try {
      await bookingService.createBooking({
        customerName: personalData.name,
        customerSurname: personalData.surname,
        customerPhone: personalData.phone,
        date: date.toISOString(),
        time: time,
        items: cartItems.map(item => ({
          id: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalPrice
      });
    } catch (err) {
      console.error("Failed to record booking in Firebase, but proceeding with WhatsApp.", err);
    }
    
    const message = `Hello The Beauty Hub & Spa!%0A%0A*Booking Request*%0A%0A*Name:* ${personalData.name} ${personalData.surname}%0A*Phone:* ${personalData.phone}%0A%0A*Services:*%0A${serviceList}%0A%0A*Preferred Date:* ${formattedDate}%0A*Preferred Time:* ${time}%0A*Estimated Total:* R${totalPrice}%0A%0APlease confirm if this slot is available. Thank you!`;
    
    const whatsappUrl = `https://wa.me/${SALON_INFO.whatsapp}?text=${message}`;
    window.open(whatsappUrl, '_blank');
    
    setCartItems([]);
    setIsBookingOpen(false);
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-brand-primary selection:bg-brand-accent/30 selection:text-brand-dark">
      <Navbar 
        cartCount={cartCount} 
        onBookingClick={() => setIsBookingOpen(true)}
      />
      
      <main className="pt-20">
        <Hero onBookingClick={() => setIsBookingOpen(true)} />
        
        <div id="services" className="bg-white/50 py-20 pb-0">
          <section className="max-w-7xl mx-auto px-6 mb-12 text-center">
            <span 
              className="text-[10px] uppercase tracking-[0.4em] text-brand-accent font-semibold block mb-4"
            >
              Curated Services
            </span>
            <h2 
              className="text-4xl md:text-5xl font-serif text-brand-dark mb-6"
            >
              Indulge in Artistry
            </h2>
            <p 
              className="max-w-2xl mx-auto text-brand-dark/60 font-light leading-relaxed"
            >
              Explore our range of artisanal beauty treatments designed to nourish your body and soul.
            </p>
          </section>
 
          <CategoryTabs 
            categories={categories} 
            active={activeCategory} 
            onChange={setActiveCategory} 
          />
 
          <ServiceCarousel 
            services={SERVICES}
            activeCategory={activeCategory}
            onAddToCart={handleAddToCart}
            cartItems={cartItems}
          />
        </div>
 
        <div id="menu" className="bg-white/50">
          <ServiceMenu onAddToCart={handleAddToCart} />
        </div>
 
        <footer className="bg-black text-white py-24 px-6 overflow-hidden">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="space-y-8">
              <div className="flex flex-col">
                <h1 className="text-3xl font-serif tracking-widest uppercase text-brand-accent">The Beauty Hub</h1>
                <span className="text-[10px] tracking-[0.3em] uppercase text-brand-accent -mt-1 ml-1 opacity-80">& Spa</span>
              </div>
              <p className="text-white/50 text-sm font-light leading-relaxed max-w-xs">
                A sanctuary dedicated to the pursuit of beauty, health, and holistic well-being.
              </p>
            </div>
            
            <div className="space-y-6">
              <h4 className="uppercase text-[10px] tracking-[0.4em] text-brand-accent font-semibold">Location</h4>
              <p className="text-sm font-light text-white/70 italic">{SALON_INFO.address}</p>
              <div className="pt-4 space-y-2">
                <p className="text-xs tracking-widest uppercase text-white/40">Opening Hours</p>
                <p className="text-sm font-light text-white/70">Mon - Sat: 09:00 AM - 06:00 PM</p>
                <p className="text-sm font-light text-white/70">Sun: Closed</p>
              </div>
            </div>
 
            <div className="space-y-6">
              <h4 className="uppercase text-[10px] tracking-[0.4em] text-brand-accent font-semibold">Contact</h4>
              <p className="text-sm font-light text-white/70">{SALON_INFO.phone}</p>
              <div className="flex gap-6 pt-4">
                <a 
                  href={`https://wa.me/${SALON_INFO.whatsapp}`} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                >
                  WhatsApp
                </a>
                <a 
                  href={SALON_INFO.facebook} 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="text-xs uppercase tracking-widest text-white/40 hover:text-white transition-colors"
                >
                  Facebook
                </a>
              </div>
            </div>
          </div>
          
          <div className="max-w-7xl mx-auto mt-24 pt-12 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] uppercase tracking-widest text-white/20">© 2026 The Beauty Hub & Spa. All rights reserved.</p>
            <div className="flex gap-8">
              <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-[10px] uppercase tracking-widest text-white/20 hover:text-white transition-colors">Terms</a>
            </div>
          </div>
        </footer>
      </main>
 
      <BookingModal 
        isOpen={isBookingOpen}
        onClose={() => setIsBookingOpen(false)}
        onConfirm={handleConfirmBooking}
        onAddToCart={handleAddToCart}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
      />
    </div>

  );
}
