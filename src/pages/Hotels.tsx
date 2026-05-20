import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';
import { Star, MapPin, Search } from 'lucide-react';
import { Link } from 'react-router-dom';
import { HOTELS_DATA } from '../data/hotels';

const CITIES = ['ALL', 'TIRANA', 'VLORA', 'SARANDA', 'SHKODER', 'GJIROKASTER'];

export default function Hotels() {
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const filteredHotels = HOTELS_DATA.filter(hotel => {
    const matchesFilter = activeFilter === 'ALL' || hotel.city.toUpperCase() === activeFilter;
    const matchesSearch = hotel.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          hotel.city.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilter && matchesSearch;
  });

  return (
    <div className="pt-page-under-nav pb-24 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header Section */}
        <div className="flex flex-col items-center text-center mb-20 gap-10">
          <div className="space-y-4">
            <h1 className="text-4xl sm:text-6xl md:text-8xl font-display font-black text-slate-950 tracking-tighter">
              Hotels
            </h1>
            <p className="text-slate-500 font-medium text-lg max-w-xl mx-auto leading-relaxed">
              Discover exceptional stays and unique hospitality across the most beautiful locations in Albania.
            </p>
          </div>

          {/* Search Bar */}
          <div className="relative w-full max-w-md">
            <Search className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
            <input 
              type="text"
              placeholder="Search hotels or cities..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-slate-50 border-none rounded-3xl py-5 pl-14 pr-7 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-blue-500 transition-all placeholder:text-slate-300 shadow-sm"
            />
          </div>
        </div>

        {/* Filters */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-16">
          {CITIES.map(city => (
            <button
              key={city}
              onClick={() => setActiveFilter(city)}
              className={`px-6 py-2.5 rounded-full text-[10px] font-black tracking-[0.2em] uppercase transition-all duration-300 ${
                activeFilter === city 
                ? 'bg-slate-950 text-white shadow-lg scale-105' 
                : 'bg-white text-slate-400 hover:text-slate-900 hover:bg-slate-50 border border-slate-100'
              }`}
            >
              {city}
            </button>
          ))}
        </div>

        {/* Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredHotels.map((hotel) => (
              <Link to={`/hotels/${hotel.id}`} key={hotel.id}>
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.3 }}
                  className="group cursor-pointer bg-white rounded-[2.5rem] p-4 shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-50 hover:shadow-[0_20px_50px_rgba(0,0,0,0.1)] transition-all duration-500"
                >
                  {/* Image Container */}
                  <div className="relative aspect-[16/11] rounded-[2rem] overflow-hidden mb-6">
                    <img 
                      src={hotel.image} 
                      alt={hotel.name}
                      className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-md px-3 py-1.5 rounded-2xl flex items-center space-x-1 shadow-sm">
                      <span className="text-xs font-black text-slate-900">{hotel.rating}</span>
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    </div>
                    <div className="absolute bottom-4 left-4">
                      <span className="px-3 py-1 bg-slate-950/20 backdrop-blur-sm text-white text-[9px] font-black uppercase tracking-widest rounded-lg">
                        {hotel.type}
                      </span>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="px-2 pb-2">
                    <div className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-2">
                      {hotel.city}
                    </div>
                    <h3 className="text-2xl font-black text-slate-950 mb-3 tracking-tighter leading-tight group-hover:text-blue-600 transition-colors">
                      {hotel.name}
                    </h3>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center text-slate-400">
                        <MapPin className="w-3.5 h-3.5 mr-1.5" />
                        <span className="text-sm font-bold">{hotel.city}, Albania</span>
                      </div>
                      <div className="text-right">
                        <span className="text-2xl font-black text-slate-950 block">€{hotel.price}</span>
                        <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">per night</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Empty State */}
        {filteredHotels.length === 0 && (
          <div className="py-32 text-center">
            <div className="w-16 h-16 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
              <Search className="w-8 h-8 text-slate-300" />
            </div>
            <h3 className="text-2xl font-black text-slate-900 mb-2 tracking-tight">No hotels found</h3>
            <p className="text-slate-500 font-medium tracking-tight">Try adjusting your filters or search keywords.</p>
          </div>
        )}
      </div>
    </div>
  );
}
