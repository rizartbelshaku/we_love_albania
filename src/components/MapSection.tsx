import { motion, AnimatePresence } from 'motion/react';
import { cities } from '../data/cities';
import { useState, useEffect } from 'react';
import { ChevronRight } from 'lucide-react';
import stylizedMapImage from '../assets/images/albania_stylized_3d_map_1779182790276.png';

interface MapCoordinate {
  x: number;
  y: number;
  labelOffset?: { x: number; y: number };
}

const CITY_COORDS: Record<string, MapCoordinate> = {
  tirana: { x: 45, y: 35, labelOffset: { x: -60, y: -40 } },
  elbasan: { x: 52, y: 42, labelOffset: { x: 80, y: -20 } },
  vlora: { x: 38, y: 62, labelOffset: { x: -80, y: 20 } },
  saranda: { x: 50, y: 88, labelOffset: { x: 0, y: 60 } },
  gjirokaster: { x: 58, y: 78, labelOffset: { x: 80, y: 40 } },
  korca: { x: 72, y: 66, labelOffset: { x: 60, y: -60 } },
};

export default function MapSection() {
  const [activeCity, setActiveCity] = useState(cities[0].id);

  const handleCityScroll = (cityId: string) => {
    setActiveCity(cityId);
    const element = document.getElementById(`city-scroll-${cityId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const options = {
      root: document.querySelector('.city-scroll-container'),
      rootMargin: '-50% 0px -50% 0px',
      threshold: 0,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const cityId = entry.target.getAttribute('data-city-id');
          if (cityId) {
            setActiveCity(cityId);
          }
        }
      });
    }, options);

    const sections = document.querySelectorAll('.city-scroll-section');
    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="flex flex-col lg:flex-row h-screen overflow-hidden bg-[#FFD98E]" id="map-explorer">
      {/* Left Column: Static/Sticky Map Info */}
      <div className="w-full lg:w-1/2 h-full p-8 lg:p-24 flex flex-col justify-between relative overflow-hidden">
        <div className="relative z-10">
          <motion.span 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-slate-900 font-bold uppercase tracking-[0.2em] text-sm block mb-4"
          >
            Destinations
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-5xl lg:text-7xl font-serif text-slate-900 mb-8 leading-tight font-medium"
          >
            Little gems of <br /> Albania
          </motion.h2>
          <motion.button 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="px-8 py-3 border-2 border-slate-900 rounded-full text-slate-900 font-bold text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-xl shadow-slate-900/10"
          >
            Find Out More
          </motion.button>
        </div>

        {/* The Stylized 3D Map */}
        <div className="absolute inset-0 top-1/4 lg:top-auto lg:bottom-0 h-3/4 lg:h-4/5 flex items-center justify-center p-4">
          <div className="relative w-full h-full max-w-lg lg:max-w-xl perspective-1000">
            <motion.div 
              initial={{ rotateX: 45, rotateZ: -10, opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              className="relative w-full h-full"
            >
              <img 
                src={stylizedMapImage} 
                className="w-full h-full object-contain filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)]"
                alt="3D Albania Map"
                referrerPolicy="no-referrer"
              />
              
              {/* City Markers and Leader Lines */}
              {cities.map((city) => {
                const coords = CITY_COORDS[city.id] || { x: 50, y: 50 };
                const isActive = activeCity === city.id;
                
                return (
                  <div 
                    key={city.id}
                    className="absolute"
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  >
                    {/* Marker Dot */}
                    <motion.button
                      onClick={() => handleCityScroll(city.id)}
                      className="relative z-20 group"
                    >
                      <div className={`w-3 h-3 rounded-full border-2 border-white shadow-lg transition-all duration-500 scale-125 ${isActive ? 'bg-slate-900 scale-[2]' : 'bg-slate-400 opacity-60'}`} />
                      
                      {/* Leader Line and Label */}
                      <AnimatePresence>
                        {isActive && coords.labelOffset && (
                          <motion.div 
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: Math.abs(coords.labelOffset.y) }}
                            exit={{ opacity: 0 }}
                            className="absolute z-10 pointer-events-none"
                            style={{ 
                              width: '1px',
                              background: 'rgba(15, 23, 42, 0.4)',
                              left: '50%',
                              bottom: coords.labelOffset.y < 0 ? '100%' : 'auto',
                              top: coords.labelOffset.y > 0 ? '100%' : 'auto',
                              transformOrigin: coords.labelOffset.y < 0 ? 'bottom' : 'top'
                            }}
                          >
                            <div className={`absolute whitespace-nowrap px-3 py-1.5 rounded-lg bg-slate-950 text-white text-[10px] font-black uppercase tracking-widest shadow-xl
                              ${coords.labelOffset.y < 0 ? 'bottom-full mb-2' : 'top-full mt-2'}
                              ${coords.labelOffset.x < 0 ? 'right-0' : 'left-0'}
                            `}>
                              {city.name}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </motion.button>
                  </div>
                );
              })}
            </motion.div>
          </div>
        </div>
      </div>

      {/* Right Column: Scrollable Content */}
      <div className="w-full lg:w-1/2 h-full bg-white overflow-y-auto snap-y snap-mandatory scroll-smooth hide-scrollbar p-8 lg:p-12 lg:pr-24 city-scroll-container">
        {cities.map((city) => (
          <div 
            key={city.id}
            id={`city-scroll-${city.id}`}
            data-city-id={city.id}
            className="min-h-screen py-12 lg:py-24 snap-start flex flex-col justify-center city-scroll-section"
          >
            <div className="w-[85%] aspect-[4/5] overflow-hidden rounded-[2.5rem] mb-10 group mx-auto shadow-2xl shadow-slate-200">
              <img 
                src={city.heroImage} 
                alt={city.name} 
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="text-center px-4">
              <h3 className="text-3xl lg:text-4xl font-serif text-slate-950 mb-6 font-medium uppercase tracking-tight">
                {city.name}
              </h3>
              <p className="text-slate-600 text-lg leading-relaxed mb-8 max-w-sm mx-auto">
                {city.description}
              </p>
              <a 
                href={`/cities/${city.id}`}
                className="inline-flex items-center space-x-2 text-slate-950 font-bold uppercase tracking-widest text-xs border-b border-slate-950 pb-1 hover:opacity-70 transition-opacity"
              >
                <span>Read Story</span>
                <ChevronRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
