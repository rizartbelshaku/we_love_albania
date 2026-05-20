import { motion, AnimatePresence } from 'motion/react';
import { cities } from '../data/cities';
import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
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
  tepelena: { x: 42, y: 72, labelOffset: { x: -90, y: 24 } },
};

function useIsLargeScreen() {
  const [isLg, setIsLg] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsLg(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  return isLg;
}

export default function MapSection() {
  const [activeCity, setActiveCity] = useState(cities[0].id);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const isLargeScreen = useIsLargeScreen();

  const handleCityScroll = (cityId: string) => {
    setActiveCity(cityId);
    const element = document.getElementById(`city-scroll-${cityId}`);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  useEffect(() => {
    const root = isLargeScreen ? scrollContainerRef.current : null;
    const options: IntersectionObserverInit = {
      root,
      rootMargin: isLargeScreen ? '-50% 0px -50% 0px' : '-32% 0px -32% 0px',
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
  }, [isLargeScreen]);

  return (
    <div
      className="flex flex-col lg:flex-row lg:h-screen lg:min-h-0 lg:overflow-hidden bg-[#FFD98E]"
      id="map-explorer"
    >
      {/* Left: map + headline — full viewport height only on large screens */}
      <div className="relative w-full lg:w-1/2 shrink-0 min-h-[72svh] sm:min-h-[76svh] lg:min-h-0 lg:h-full overflow-hidden p-6 sm:p-8 lg:p-24 flex flex-col justify-between">
        <div className="relative z-10 max-w-xl">
          <motion.span
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="text-slate-900 font-bold uppercase tracking-[0.2em] text-xs sm:text-sm block mb-3 sm:mb-4"
          >
            Destinations
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl lg:text-7xl font-serif text-slate-900 mb-6 sm:mb-8 leading-tight font-medium"
          >
            Little gems of <br /> Albania
          </motion.h2>
          <motion.button
            type="button"
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            onClick={() => handleCityScroll(cities[0].id)}
            className="px-6 sm:px-8 py-2.5 sm:py-3 border-2 border-slate-900 rounded-full text-slate-900 font-bold text-xs sm:text-sm uppercase tracking-widest hover:bg-slate-900 hover:text-white transition-all shadow-xl shadow-slate-900/10 touch-manipulation"
          >
            Find Out More
          </motion.button>
        </div>

        {/* Stylized 3D map */}
        <div className="absolute inset-0 top-[38%] sm:top-1/3 lg:top-auto lg:bottom-0 h-[55%] sm:h-3/5 lg:h-4/5 flex items-center justify-center p-3 sm:p-4 pointer-events-none lg:pointer-events-auto">
          <div className="relative w-full max-h-full aspect-[4/3] max-w-md lg:max-w-xl perspective-1000 pointer-events-auto">
            <motion.div
              initial={{ rotateX: 45, rotateZ: -10, opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: 'easeOut' }}
              className="relative w-full h-full"
            >
              <img
                src={stylizedMapImage}
                className="w-full h-full object-contain filter drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)]"
                alt="3D Albania Map"
                referrerPolicy="no-referrer"
                decoding="async"
              />

              {cities.map((city) => {
                const coords = CITY_COORDS[city.id] || { x: 50, y: 50 };
                const isActive = activeCity === city.id;
                const labelOffset = coords.labelOffset;
                const showCityLabel = Boolean(labelOffset) && (isLargeScreen ? isActive : true);

                return (
                  <div
                    key={city.id}
                    className={`absolute ${isActive ? 'z-30' : 'z-20'}`}
                    style={{ left: `${coords.x}%`, top: `${coords.y}%` }}
                  >
                    <motion.button
                      type="button"
                      onClick={() => handleCityScroll(city.id)}
                      className="relative z-20 group min-h-[44px] min-w-[44px] flex items-center justify-center -translate-x-1/2 -translate-y-1/2 touch-manipulation"
                      aria-label={`Scroll to ${city.name}`}
                    >
                      <div
                        className={`w-3 h-3 rounded-full border-2 border-white shadow-lg transition-all duration-500 scale-125 ${isActive ? 'bg-slate-900 scale-[2]' : 'bg-slate-400 opacity-60'}`}
                      />

                      <AnimatePresence>
                        {showCityLabel && labelOffset && (
                          <motion.div
                            initial={isLargeScreen ? { opacity: 0, height: 0 } : false}
                            animate={{ opacity: 1, height: Math.abs(labelOffset.y) }}
                            exit={{ opacity: 0 }}
                            className={`absolute z-10 ${isLargeScreen ? 'pointer-events-none' : 'pointer-events-auto'}`}
                            style={{
                              width: '1px',
                              background: 'rgba(15, 23, 42, 0.4)',
                              left: '50%',
                              bottom: labelOffset.y < 0 ? '100%' : 'auto',
                              top: labelOffset.y > 0 ? '100%' : 'auto',
                              transformOrigin: labelOffset.y < 0 ? 'bottom' : 'top',
                            }}
                          >
                            <div
                              className={`absolute px-2.5 py-1.5 sm:px-3 sm:py-1.5 rounded-lg bg-slate-950 text-white text-[9px] sm:text-[10px] font-black uppercase tracking-widest shadow-xl text-center leading-tight max-w-[min(46vw,9.5rem)] whitespace-normal sm:max-w-none sm:whitespace-nowrap
                              ${labelOffset.y < 0 ? 'bottom-full mb-2' : 'top-full mt-2'}
                              ${labelOffset.x < 0 ? 'right-0' : 'left-0'}
                            `}
                            >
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

      {/* Right: city stories — internal scroll on lg; document scroll on mobile */}
      <div
        ref={scrollContainerRef}
        className="w-full lg:w-1/2 lg:h-full lg:min-h-0 lg:overflow-y-auto snap-y snap-mandatory scroll-smooth hide-scrollbar px-4 py-8 sm:p-8 lg:p-12 lg:pr-24 city-scroll-container touch-pan-y bg-white"
      >
        {cities.map((city) => (
          <div
            key={city.id}
            id={`city-scroll-${city.id}`}
            data-city-id={city.id}
            className="min-h-[85svh] sm:min-h-screen py-10 sm:py-12 lg:py-24 snap-start flex flex-col justify-center city-scroll-section scroll-mt-20 lg:scroll-mt-0"
          >
            <div className="w-full max-w-sm sm:w-[85%] aspect-[4/5] overflow-hidden rounded-3xl sm:rounded-[2.5rem] mb-8 sm:mb-10 group mx-auto shadow-2xl shadow-slate-200">
              <img
                src={city.heroImage}
                alt={city.name}
                className="w-full h-full object-cover transition-all duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
                decoding="async"
              />
            </div>
            <div className="text-center px-2 sm:px-4">
              <h3 className="text-2xl sm:text-3xl lg:text-4xl font-serif text-slate-950 mb-4 sm:mb-6 font-medium uppercase tracking-tight">
                {city.name}
              </h3>
              <p className="text-slate-600 text-base sm:text-lg leading-relaxed mb-6 sm:mb-8 max-w-sm mx-auto">
                {city.description}
              </p>
              <Link
                to={`/cities/${city.id}`}
                className="inline-flex items-center space-x-2 text-slate-950 font-bold uppercase tracking-widest text-xs border-b border-slate-950 pb-1 hover:opacity-70 transition-opacity touch-manipulation py-2"
              >
                <span>Read Story</span>
                <ChevronRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
