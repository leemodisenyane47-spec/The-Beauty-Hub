import React, { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight, Check, ShoppingBag, List, Calendar, User, Trash2, Plus, Minus, Scissors, Feather, Sparkles, Eye, Flower2, ChevronDown } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isPast, isToday } from 'date-fns';
import { TIME_SLOTS, MENU_CATEGORIES, SALON_INFO } from '../constants';
import { cn, formatCurrency } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';
import { CartItem } from '../types';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: Date, time: string, personalData: { name: string; surname: string; phone: string }) => Promise<void> | void;
  onAddToCart: (item: any) => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveFromCart: (id: string) => void;
}

type Step = 'personal' | 'schedule' | 'menu_cart';

const ServiceIcon = ({ category }: { category?: string }) => {
  const cat = category?.toUpperCase() || '';
  if (cat.includes('HAIR') || cat.includes('BRAID') || cat.includes('WIG')) return <Scissors size={20} strokeWidth={1.5} />;
  if (cat.includes('MASSAGE') || cat.includes('FEET')) return <Feather size={20} strokeWidth={1.5} />;
  if (cat.includes('NAIL')) return <Sparkles size={20} strokeWidth={1.5} />;
  if (cat.includes('BROW') || cat.includes('EYELASH') || cat.includes('FACIAL')) return <Eye size={20} strokeWidth={1.5} />;
  return <Flower2 size={20} strokeWidth={1.5} />;
};

export const BookingModal: React.FC<BookingModalProps> = ({ 
  isOpen, 
  onClose, 
  onConfirm, 
  onAddToCart,
  cartItems,
  onUpdateQuantity,
  onRemoveFromCart
}) => {
  // Lock body scroll when modal is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const today = startOfToday();
  const [currentMonth, setCurrentMonth] = useState(today);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);
  const [personalData, setPersonalData] = useState({ name: '', surname: '', phone: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [currentStep, setCurrentStep] = useState<Step>('personal');
  const [scheduleView, setScheduleView] = useState<'calendar' | 'timeslots'>('calendar');
  const [menuOrCart, setMenuOrCart] = useState<'menu' | 'cart'>('cart');
  const [expandedCategories, setExpandedCategories] = useState<string[]>([]);

  const toggleCategory = (title: string) => {
    setExpandedCategories(prev =>
      prev.includes(title)
        ? prev.filter(t => t !== title)
        : [...prev, title]
    );
  };

  const isPersonalValid = personalData.name.length >= 2 && personalData.surname.length >= 2 && personalData.phone.length >= 10;
  const isScheduleValid = selectedDate && selectedTime;
  const isCartNotEmpty = cartItems.length > 0;

  const totalPrice = cartItems.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleConfirm = async () => {
    if (isSubmitting || !isPersonalValid || !isScheduleValid || !isCartNotEmpty) return;
    setIsSubmitting(true);
    try {
      await onConfirm(selectedDate!, selectedTime!, personalData);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center">
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-brand-dark/40 backdrop-blur-md"
      />
      
      <motion.div 
        initial={{ opacity: 0, y: 20, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.98 }}
        className="relative bg-brand-primary w-full max-w-5xl md:h-[85vh] h-[100dvh] shadow-2xl flex flex-col md:flex-row overflow-hidden md:rounded-sm"
      >
        {/* Navigation Sidebar (Desktop) / Header (Mobile) */}
        <div className="md:w-20 w-full bg-brand-dark flex md:flex-col items-center justify-between md:py-8 py-3 px-5 md:px-0 border-r border-white/10 flex-shrink-0">
          <div className="flex md:flex-col gap-6 items-center">
            <button 
              onClick={() => setCurrentStep('personal')}
              className={cn("p-2 transition-all rounded-full", currentStep === 'personal' ? "bg-brand-accent text-white" : "text-white/40 hover:text-white")}
            >
              <User size={20} />
            </button>
            <button 
              onClick={() => setCurrentStep('schedule')}
              className={cn("p-2 transition-all rounded-full", currentStep === 'schedule' ? "bg-brand-accent text-white" : "text-white/40 hover:text-white")}
            >
              <Calendar size={20} />
            </button>
            <button 
              onClick={() => setCurrentStep('menu_cart')}
              className={cn("p-2 transition-all rounded-full", currentStep === 'menu_cart' ? "bg-brand-accent text-white" : "text-white/40 hover:text-white")}
            >
              <ShoppingBag size={20} />
            </button>
          </div>
          <button onClick={onClose} className="text-white/40 hover:text-white p-2">
            <X size={20} />
          </button>
        </div>

        {/* Content Area */}
        <div className="flex-1 flex flex-col min-w-0 bg-slate-50/50 overflow-hidden">
          <div className="p-5 md:p-10 flex-1 min-h-0 overflow-hidden flex flex-col">
            <AnimatePresence mode="wait">
              {currentStep === 'personal' && (
                <motion.div 
                  key="personal"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 flex flex-col max-w-xl mx-auto w-full justify-center overflow-y-auto custom-scrollbar pr-1"
                >
                  <h2 className="text-2xl md:text-3xl font-serif text-brand-dark mb-1">Personal Details</h2>
                  <p className="text-xs md:text-sm text-brand-dark/40 mb-6 md:mb-8 font-light italic">Let's get to know you better</p>
                  
                  <div className="space-y-5 md:space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-dark/40 font-bold ml-1">First Name</label>
                        <input 
                          type="text" 
                          value={personalData.name}
                          onChange={(e) => setPersonalData(p => ({ ...p, name: e.target.value }))}
                          placeholder="Jane"
                          className="w-full bg-white border border-brand-accent/10 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-accent/40"
                        />
                      </div>
                      <div className="space-y-2">
                        <label className="text-[10px] uppercase tracking-widest text-brand-dark/40 font-bold ml-1">Surname</label>
                        <input 
                          type="text" 
                          value={personalData.surname}
                          onChange={(e) => setPersonalData(p => ({ ...p, surname: e.target.value }))}
                          placeholder="Doe"
                          className="w-full bg-white border border-brand-accent/10 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-accent/40"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <label className="text-[10px] uppercase tracking-widest text-brand-dark/40 font-bold ml-1">Phone Number</label>
                      <input 
                        type="tel" 
                        value={personalData.phone}
                        onChange={(e) => setPersonalData(p => ({ ...p, phone: e.target.value.replace(/[^0-9+]/g, '') }))}
                        placeholder="+27 (0) 71 234 5678"
                        className="w-full bg-white border border-brand-accent/10 rounded-sm px-4 py-3 text-sm focus:outline-none focus:border-brand-accent/40"
                      />
                    </div>
                    <button 
                      onClick={() => setCurrentStep('schedule')}
                      disabled={!isPersonalValid}
                      className="w-full py-4 bg-brand-dark text-white rounded-sm text-[10px] font-bold uppercase tracking-widest hover:brightness-110 disabled:opacity-30 transition-all"
                    >
                      Continue to Schedule
                    </button>
                  </div>
                </motion.div>
              )}

              {currentStep === 'schedule' && (
                <motion.div 
                  key="schedule"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 flex flex-col md:flex-row gap-6 md:gap-10 min-h-0 overflow-hidden"
                >
                  <AnimatePresence mode="wait">
                    {scheduleView === 'calendar' ? (
                      <motion.div 
                        key="calendar-view"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        className="flex-1 flex flex-col min-h-0 pr-2"
                      >
                        <div className="flex items-center justify-between mb-4 md:mb-8">
                          <h2 className="text-2xl md:text-3xl font-serif text-brand-dark">Date</h2>
                          <div className="flex gap-3 items-center">
                            <button onClick={handlePrevMonth} className="p-1 hover:text-brand-accent transition-colors"><ChevronLeft size={18} /></button>
                            <span className="text-[10px] font-bold uppercase tracking-widest min-w-[90px] text-center">{format(currentMonth, 'MMM yyyy')}</span>
                            <button onClick={handleNextMonth} className="p-1 hover:text-brand-accent transition-colors"><ChevronRight size={18} /></button>
                          </div>
                        </div>

                        <div className="grid grid-cols-7 gap-1 text-center text-[10px] font-bold uppercase tracking-[0.2em] text-brand-dark/20 mb-4">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((d, i) => <div key={`${d}-${i}`}>{d}</div>)}
                        </div>
                        
                        <div className="grid grid-cols-7 gap-1 flex-1 content-start">
                          {days.map((day, idx) => {
                            const isSelected = selectedDate && isSameDay(day, selectedDate);
                            const isDisabled = (isPast(day) && !isToday(day)) || day.getDay() === 0;

                            return (
                              <button
                                key={idx}
                                disabled={isDisabled}
                                onClick={() => {
                                  setSelectedDate(day);
                                  setSelectedTime(null); // Reset time when date changes
                                }}
                                style={{ gridColumnStart: idx === 0 ? day.getDay() || 7 : 'auto' }}
                                className={cn(
                                  "aspect-square flex items-center justify-center rounded-sm text-xs transition-all relative font-serif",
                                  isSelected ? "bg-brand-accent text-white" : isDisabled ? "text-brand-dark/10 ring-1 ring-inset ring-brand-dark/5" : "hover:bg-brand-accent/5 text-brand-dark"
                                )}
                              >
                                {format(day, 'd')}
                                {isToday(day) && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-brand-accent rounded-full" />}
                              </button>
                            );
                          })}
                        </div>
                        
                        <button 
                          onClick={() => setScheduleView('timeslots')}
                          disabled={!selectedDate}
                          className="mt-6 w-full py-4 bg-brand-dark text-white rounded-sm text-[10px] font-bold uppercase tracking-widest disabled:opacity-30 flex items-center justify-center gap-2"
                        >
                          Continue to Time <ChevronRight size={14} />
                        </button>
                      </motion.div>
                    ) : (
                      <motion.div 
                        key="time-view"
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        className="flex-1 flex flex-col md:max-w-md mx-auto w-full"
                      >
                        <div className="flex items-center justify-between mb-6">
                           <button 
                            onClick={() => setScheduleView('calendar')}
                            className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-brand-dark/40 hover:text-brand-dark transition-colors"
                          >
                            <ChevronLeft size={14} /> Back to Date
                          </button>
                          <div className="text-right">
                             <p className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">{selectedDate ? format(selectedDate, 'EEEE, MMM do') : ''}</p>
                          </div>
                        </div>

                        <h2 className="text-2xl md:text-3xl font-serif text-brand-dark mb-8">Time</h2>

                        <div className="grid grid-cols-2 gap-2 overflow-y-auto pr-2 custom-scrollbar flex-1 pb-4">
                          {TIME_SLOTS.map(slot => (
                            <button
                              key={slot}
                              onClick={() => setSelectedTime(slot)}
                              className={cn(
                                "py-4 px-4 rounded-sm text-[10px] font-bold tracking-widest transition-all text-center",
                                selectedTime === slot ? "bg-brand-accent text-white shadow-lg" : "bg-white border border-brand-accent/10 text-brand-dark hover:border-brand-accent"
                              )}
                            >
                              {slot}
                            </button>
                          ))}
                        </div>

                        <button 
                          onClick={() => setCurrentStep('menu_cart')}
                          disabled={!selectedTime}
                          className="mt-6 w-full py-4 bg-brand-dark text-white rounded-sm text-[10px] font-bold uppercase tracking-widest hover:brightness-110 disabled:opacity-30 transition-all"
                        >
                          Build Your Menu
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )}

              {currentStep === 'menu_cart' && (
                <motion.div 
                  key="menu_cart"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  className="flex-1 flex flex-col overflow-hidden"
                >
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-serif text-brand-dark">The Beauty Hub Menu</h2>
                    <div className="flex bg-white rounded-full p-1 border border-brand-accent/10 shadow-sm">
                      <button 
                        onClick={() => setMenuOrCart('menu')}
                        className={cn("px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2", menuOrCart === 'menu' ? "bg-brand-accent text-white shadow-md" : "text-brand-dark/40")}
                      >
                        <List size={14} /> Menu
                      </button>
                      <button 
                        onClick={() => setMenuOrCart('cart')}
                        className={cn("px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-2", menuOrCart === 'cart' ? "bg-brand-accent text-white shadow-md" : "text-brand-dark/40")}
                      >
                        <ShoppingBag size={14} /> My Cart ({cartItems.length})
                      </button>
                    </div>
                  </div>

                  <div className="flex-1 min-h-0 overflow-hidden flex flex-col">
                    <AnimatePresence mode="wait">
                      {menuOrCart === 'menu' ? (
                        <motion.div 
                          key="full-menu"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex-1 min-h-0 overflow-y-auto pr-2 md:pr-4 custom-scrollbar space-y-3 pb-10"
                        >
                          {MENU_CATEGORIES.map(category => {
                            const isExpanded = expandedCategories.includes(category.title);
                            return (
                              <div key={category.title} className="border border-brand-accent/10 rounded-sm overflow-hidden bg-slate-100/50">
                                <button 
                                  onClick={() => toggleCategory(category.title)}
                                  className="w-full flex items-center justify-between p-4 px-5 text-left hover:bg-brand-accent/5 transition-all group"
                                >
                                  <h3 className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-dark group-hover:text-brand-accent transition-colors">{category.title}</h3>
                                  <div className="flex items-center gap-4 text-brand-accent/40 group-hover:text-brand-accent">
                                    <ServiceIcon category={category.title} />
                                    <ChevronDown size={14} className={cn("transition-transform duration-300", isExpanded ? "rotate-180" : "")} />
                                  </div>
                                </button>
                                
                                <AnimatePresence>
                                  {isExpanded && (
                                    <motion.div 
                                      initial={{ height: 0 }}
                                      animate={{ height: "auto" }}
                                      exit={{ height: 0 }}
                                      className="overflow-hidden bg-white/50"
                                    >
                                      <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-3">
                                        {category.items.map(service => (
                                          <button
                                            key={service.id}
                                            onClick={() => onAddToCart({ ...service, category: category.title, duration: 'Varies' })}
                                            className="p-4 bg-white border border-brand-accent/5 rounded-sm flex items-center justify-between hover:border-brand-accent/30 transition-all text-left shadow-sm group"
                                          >
                                            <div className="flex items-center gap-4">
                                              <div className="w-10 h-10 bg-brand-accent/5 rounded-full flex items-center justify-center text-brand-accent/30 group-hover:text-brand-accent transition-colors">
                                                <ServiceIcon category={category.title} />
                                              </div>
                                              <div>
                                                <p className="text-[11px] font-serif uppercase tracking-tight text-brand-dark">{service.name}</p>
                                                <p className="text-[10px] text-brand-accent font-medium mt-0.5">{formatCurrency(service.price)}</p>
                                              </div>
                                            </div>
                                            <Plus size={16} className="text-brand-accent/30 group-hover:text-brand-accent" />
                                          </button>
                                        ))}
                                      </div>
                                    </motion.div>
                                  )}
                                </AnimatePresence>
                              </div>
                            );
                          })}
                        </motion.div>
                      ) : (
                        <motion.div 
                          key="review-cart"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          className="flex-1 min-h-0 flex flex-col"
                        >
                          {cartItems.length === 0 ? (
                            <div className="flex-1 flex flex-col items-center justify-center text-center opacity-30">
                              <ShoppingBag size={48} strokeWidth={1} className="mb-4" />
                              <p className="font-serif italic">Your cart is empty</p>
                              <button 
                                onClick={() => setMenuOrCart('menu')}
                                className="mt-4 text-[10px] uppercase tracking-widest font-bold underline"
                              >
                                Browse Services
                              </button>
                            </div>
                          ) : (
                            <div className="flex-1 min-h-0 overflow-y-auto pr-2 md:pr-4 custom-scrollbar space-y-4 pb-10">
                              {cartItems.map(item => (
                                <div key={item.id} className="p-4 bg-white border border-brand-accent/5 rounded-sm flex items-center gap-6 shadow-sm">
                                  <div className="w-12 h-12 bg-brand-accent/5 rounded-sm flex items-center justify-center text-brand-accent/40 flex-shrink-0">
                                    <ServiceIcon category={item.category} />
                                  </div>
                                  <div className="flex-1 min-w-0">
                                    <p className="text-xs font-serif uppercase text-brand-dark truncate">{item.name}</p>
                                    <p className="text-[10px] text-brand-accent/60 mt-1">{formatCurrency(item.price)} each</p>
                                  </div>
                                  <div className="flex items-center gap-4">
                                    <div className="flex items-center gap-3 bg-slate-50 px-2 py-1 rounded-full text-xs font-bold">
                                      <button onClick={() => onUpdateQuantity(item.id, -1)} className="p-1 hover:text-brand-accent"><Minus size={12} /></button>
                                      <span className="w-4 text-center">{item.quantity}</span>
                                      <button onClick={() => onUpdateQuantity(item.id, 1)} className="p-1 hover:text-brand-accent" disabled={item.quantity >= 5}><Plus size={12} /></button>
                                    </div>
                                    <button onClick={() => onRemoveFromCart(item.id)} className="text-brand-dark/20 hover:text-red-400 transition-colors">
                                      <Trash2 size={16} />
                                    </button>
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
               )}
            </AnimatePresence>
          </div>

          {/* Footer Bar */}
          <div className="bg-white border-t border-brand-accent/10 p-5 md:px-10 flex md:flex-row flex-col justify-between items-center gap-4 md:gap-6 flex-shrink-0">
            <div className="flex items-center gap-6 md:gap-8 md:text-left text-center w-full md:w-auto justify-between md:justify-start">
              <div>
                <p className="text-[8px] uppercase tracking-[0.2em] text-brand-dark/30 font-bold mb-1">Status</p>
                <div className="flex gap-1.5">
                  <div className={cn("w-1.5 h-1.5 rounded-full shadow-sm", isPersonalValid ? "bg-green-500" : "bg-slate-200")} />
                  <div className={cn("w-1.5 h-1.5 rounded-full shadow-sm", isScheduleValid ? "bg-green-500" : "bg-slate-200")} />
                  <div className={cn("w-1.5 h-1.5 rounded-full shadow-sm", isCartNotEmpty ? "bg-green-500" : "bg-slate-200")} />
                </div>
              </div>
              <div>
                <p className="text-[8px] uppercase tracking-[0.2em] text-brand-dark/30 font-bold mb-1">Estimated Total</p>
                <p className="text-lg md:text-xl font-light text-brand-accent">{formatCurrency(totalPrice)}</p>
              </div>
            </div>

            <div className="flex gap-3 w-full md:w-auto">
               {currentStep === 'menu_cart' && (
                 <button 
                   onClick={() => setMenuOrCart(menuOrCart === 'menu' ? 'cart' : 'menu')}
                   className="flex-1 md:flex-none px-6 py-4 border border-brand-accent/20 text-brand-accent rounded-sm text-[10px] font-bold uppercase tracking-widest hover:bg-brand-accent/5 transition-all flex items-center justify-center gap-2"
                 >
                   {menuOrCart === 'menu' ? <><ShoppingBag size={14} /> My Selections</> : <><List size={14} /> Back to Menu</>}
                 </button>
               )}
               <button 
                 disabled={!isPersonalValid || !isScheduleValid || !isCartNotEmpty || isSubmitting}
                 onClick={handleConfirm}
                 className="flex-1 md:px-10 py-4 bg-whatsapp text-white rounded-sm text-[10px] font-bold uppercase tracking-[0.3em] hover:brightness-110 disabled:opacity-30 flex items-center justify-center gap-3 shadow-lg transition-all"
               >
                 <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.72.94 3.659 1.437 5.634 1.437h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                 {isSubmitting ? 'Finalizing...' : 'Book via WhatsApp'}
               </button>
            </div>
          </div>
        </div>
      </motion.div>
    </div>
  );
};
