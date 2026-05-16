import React, { useState } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { format, addDays, startOfToday, isSameDay, addMonths, subMonths, startOfMonth, endOfMonth, eachDayOfInterval, isPast, isToday } from 'date-fns';
import { TIME_SLOTS } from '../constants';
import { cn } from '../lib/utils';

interface BookingModalProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (date: Date, time: string) => void;
}

export const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, onConfirm }) => {
  const today = startOfToday();
  const [currentMonth, setCurrentMonth] = useState(today);
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const days = eachDayOfInterval({
    start: startOfMonth(currentMonth),
    end: endOfMonth(currentMonth),
  });

  const handleNextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const handlePrevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleSelectDate = (date: Date) => {
    if (isPast(date) && !isToday(date)) return;
    setSelectedDate(date);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        onClick={onClose}
        className="absolute inset-0 bg-brand-dark/60 backdrop-blur-md"
      />
      
      <div 
        className="relative bg-brand-primary w-full max-w-2xl rounded-sm shadow-2xl overflow-hidden flex flex-col md:flex-row"
      >
        {/* Calendar Section */}
        <div className="flex-1 p-8 border-r border-slate-100">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900 border-b border-slate-100 pb-1">Select Date</h3>
            <div className="flex gap-4">
              <button onClick={handlePrevMonth} className="p-1 hover:text-brand-accent transition-colors"><ChevronLeft size={18} /></button>
              <span className="text-xs font-bold min-w-[100px] text-center text-slate-800">{format(currentMonth, 'MMMM yyyy')}</span>
              <button onClick={handleNextMonth} className="p-1 hover:text-brand-accent transition-colors"><ChevronRight size={18} /></button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-2 text-center text-[9px] font-bold uppercase tracking-widest text-slate-300 mb-4">
            {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => <div key={d}>{d}</div>)}
          </div>
          
          <div className="grid grid-cols-7 gap-2">
            {days.map((day, idx) => {
              const isSelected = selectedDate && isSameDay(day, selectedDate);
              const isDisabled = (isPast(day) && !isToday(day)) || day.getDay() === 0;

              return (
                <button
                  key={idx}
                  disabled={isDisabled}
                  onClick={() => handleSelectDate(day)}
                  style={{ gridColumnStart: idx === 0 ? day.getDay() || 7 : 'auto' }}
                  className={cn(
                    "aspect-square flex items-center justify-center rounded text-xs transition-all relative group font-medium",
                    isSelected && "bg-brand-accent text-white",
                    !isSelected && !isDisabled && "hover:bg-slate-50 text-slate-700",
                    isDisabled && "text-slate-200 cursor-not-allowed"
                  )}
                >
                  {format(day, 'd')}
                  {isToday(day) && !isSelected && <div className="absolute bottom-1 w-1 h-1 bg-brand-accent rounded-full" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots Section */}
        <div className="w-full md:w-72 p-8 bg-white flex flex-col">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-slate-900 border-b border-slate-100 pb-1">Availability</h3>
            <button onClick={onClose} className="md:hidden"><X size={20} /></button>
          </div>

          <div className="flex-1 space-y-2 overflow-y-auto pr-2 custom-scrollbar">
            {selectedDate ? (
              <div className="grid grid-cols-2 gap-2">
                {TIME_SLOTS.map(slot => (
                  <button
                    key={slot}
                    onClick={() => setSelectedTime(slot)}
                    className={cn(
                      "py-2 px-3 rounded border text-[10px] font-bold tracking-wider transition-all",
                      selectedTime === slot 
                        ? "bg-brand-accent border-brand-accent text-white" 
                        : "bg-slate-50 border-slate-100 text-slate-600 hover:border-brand-accent/50"
                    )}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            ) : (
              <div className="h-full flex items-center justify-center text-center py-10 opacity-30">
                <p className="text-[9px] uppercase tracking-widest font-bold">Select a date first</p>
              </div>
            )}
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <button 
              disabled={!selectedDate || !selectedTime}
              onClick={() => selectedDate && selectedTime && onConfirm(selectedDate, selectedTime)}
              className="w-full py-4 bg-whatsapp text-white uppercase text-[10px] font-bold tracking-[0.3em] hover:brightness-95 transition-all shadow-lg shadow-green-100 rounded-md flex items-center justify-center gap-2 disabled:opacity-30 disabled:grayscale"
            >
               Confirm & Book
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
