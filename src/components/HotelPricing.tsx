import { motion } from 'motion/react';
import { Star, MapPin, ChevronLeft, ChevronRight } from 'lucide-react';
import { useRef, useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HOTELS_DATA } from '../data/hotels';

export default function HotelPricing() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  
  // Show first 6 hotels
  const displayHotels = HOTELS_DATA.slice(0, 6);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / (clientWidth * 0.8)); 
      setActiveIndex(Math.min(displayHotels.length - 1, index));
    }
  };

  useEffect(() => {
    const el = scrollRef.current;
    if (el) {
      el.addEventListener('scroll', handleScroll);
      return () => el.removeEventListener('scroll', handleScroll);
    }
  }, []);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const scrollToSection = (index: number) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: index * (clientWidth * 0.8), behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-slate-50/50 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6 text-center md:text-left">
          <div>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight"
            >
              Homes guests love
            </motion.h2>
            <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">Discover the best places to stay in Albania</p>
          </div>
          <Link 
            to="/hotels" 
            className="inline-flex items-center space-x-2 text-blue-600 font-black text-sm uppercase tracking-widest hover:opacity-70 transition-opacity"
          >
            <span>See all hotels</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-8 scroll-smooth"
        >
          {displayHotels.map((hotel, index) => (
            <motion.div
              key={hotel.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex-none w-[85vw] max-w-[320px] sm:w-[280px] md:w-[320px] snap-start"
            >
              <Link to={`/hotels/${hotel.id}`} className="group cursor-pointer block">
                {/* Image Container */}
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden mb-4 shadow-sm group-hover:shadow-xl transition-shadow">
                  <img 
                    src={hotel.image} 
                    alt={hotel.name}
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-3 right-3 bg-slate-900/90 backdrop-blur-md text-white px-2.5 py-1.5 rounded-lg flex items-center space-x-1 shadow-lg">
                    <span className="text-xs font-bold">{hotel.rating}</span>
                    <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                  </div>
                </div>

                {/* Hotel Details */}
                <div className="space-y-1.5 px-1">
                  <h3 className="text-lg md:text-xl font-black text-slate-950 group-hover:text-blue-600 transition-colors line-clamp-1 tracking-tight">
                    {hotel.name}
                  </h3>
                  <div className="flex items-center text-slate-400">
                    <MapPin className="w-3.5 h-3.5 mr-1" />
                    <span className="text-sm font-bold">{hotel.city}</span>
                  </div>

                  <div className="flex items-end justify-between pt-4">
                    <div className="text-[11px] text-slate-300 font-bold uppercase tracking-wider">
                      {(Math.floor(hotel.rating * 100)).toLocaleString()} reviews
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-400 font-black uppercase tracking-[0.15em] block mb-1">Starting from</span>
                      <span className="text-2xl font-black text-slate-950">€{hotel.price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Controls Below Cards */}
        <div className="flex items-center justify-center space-x-12 mt-4 max-w-fit mx-auto">
          <button 
            onClick={() => scroll('left')}
            className="p-1 text-slate-300 hover:text-slate-900 transition-colors active:scale-90"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-8 h-8 stroke-[1.5]" />
          </button>

          <div className="flex items-center space-x-2">
            {displayHotels.map((_, i) => (
              <button
                key={i}
                onClick={() => scrollToSection(i)}
                className={`h-1.5 transition-all duration-300 rounded-full ${activeIndex === i ? 'w-10 bg-slate-900' : 'w-2.5 bg-slate-200 hover:bg-slate-300'}`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>

          <button 
            onClick={() => scroll('right')}
            className="p-1 text-slate-300 hover:text-slate-900 transition-colors active:scale-90"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-8 h-8 stroke-[1.5]" />
          </button>
        </div>
      </div>
    </section>
  );
}
