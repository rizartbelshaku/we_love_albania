import { Calendar, Users, MapPin, Search } from 'lucide-react';
import { motion } from 'motion/react';

interface BookingWidgetProps {
  currentThemeClass: string;
  defaultDestination?: string;
}

export default function BookingWidget({ currentThemeClass, defaultDestination }: BookingWidgetProps) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{ delay: 0.4, duration: 0.8 }}
      className="bg-white/95 backdrop-blur-md rounded-3xl p-5 sm:p-6 shadow-2xl border border-white/20 w-full max-w-full sm:max-w-[320px] mx-auto"
    >
      <div className="space-y-4">
        <div className="text-slate-900 mb-6 font-sans">
          <h3 className="text-xl font-bold tracking-tight mb-1">Book Your Escape</h3>
          <p className="text-[10px] text-slate-500 font-black tracking-[0.2em] uppercase">ALBANIA IS CALLING</p>
        </div>

        {/* Destination */}
        <div className="group border-b border-slate-100 pb-3 hover:border-slate-300 transition-colors">
          <label 
            style={{ color: 'var(--theme-accent, #2563eb)' }}
            className="flex items-center text-[10px] font-black uppercase tracking-widest mb-2"
          >
            <MapPin className="w-3 h-3 mr-1.5" />
            Destination
          </label>
          <input 
            type="text" 
            defaultValue={defaultDestination}
            placeholder="Where are you going?" 
            className="w-full bg-transparent text-sm font-bold text-slate-900 outline-none placeholder:text-slate-300"
          />
        </div>

        {/* Dates */}
        <div className="group border-b border-slate-100 pb-3 hover:border-slate-300 transition-colors">
          <label 
            style={{ color: 'var(--theme-accent)' }}
            className="flex items-center text-[10px] font-black uppercase tracking-widest mb-2"
          >
            <Calendar className="w-3 h-3 mr-1.5" />
            Dates
          </label>
          <div className="text-sm font-bold text-slate-900 cursor-pointer">
            May 15 - May 22, 2026
          </div>
        </div>

        {/* Travelers */}
        <div className="group border-b border-slate-100 pb-3 hover:border-slate-300 transition-colors">
          <label 
            style={{ color: 'var(--theme-accent)' }}
            className="flex items-center text-[10px] font-black uppercase tracking-widest mb-2"
          >
            <Users className="w-3 h-3 mr-1.5" />
            Travelers
          </label>
          <div className="text-sm font-bold text-slate-900 cursor-pointer">
            2 Adults • 1 Room
          </div>
        </div>

        {/* Search Button */}
        <button 
          className={`w-full ${currentThemeClass} text-white py-3.5 rounded-2xl font-bold text-sm shadow-lg shadow-blue-600/20 transition-all flex items-center justify-center space-x-2 mt-4 hover:scale-[1.02] active:scale-95`}
        >
          <span>Search Trip</span>
          <Search className="w-4 h-4" />
        </button>
      </div>
    </motion.div>
  );
}
