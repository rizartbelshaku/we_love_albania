import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, MapPin, Compass, Waves, ChevronRight, ChevronLeft, Camera } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { cities } from '../data/cities';
import CityCard from '../components/CityCard';
import BookingWidget from '../components/BookingWidget';
import MapSection from '../components/MapSection';
import HotelPricing from '../components/HotelPricing';
import PropertyTypes from '../components/PropertyTypes';
import BusinessManagement from '../components/BusinessManagement';
import AppDownloadSection from '../components/AppDownloadSection';
import CultureSection from '../components/CultureSection';

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const sliderCities = cities.filter(c => 
    ['vlora', 'saranda', 'elbasan', 'tirana', 'korca', 'gjirokaster'].includes(c.id)
  );

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % sliderCities.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + sliderCities.length) % sliderCities.length);
  };

  useEffect(() => {
    const timer = setInterval(nextSlide, 8000);
    return () => clearInterval(timer);
  }, []);

  const currentCity = sliderCities[currentSlide];

  useEffect(() => {
    const themeHexMap: Record<string, string> = {
      blue: '#2563eb',
      amber: '#d97706',
      cyan: '#0891b2',
      slate: '#475569',
      indigo: '#4f46e5',
      emerald: '#059669',
    };

    const themeBgMap: Record<string, string> = {
      blue: '#020617', // slate-950
      amber: '#451a03', // amber-950
      cyan: '#083344', // cyan-950
      slate: '#020617', // slate-950
      indigo: '#1e1b4b', // indigo-950
      emerald: '#022c22', // emerald-950
    };
    
    const color = themeHexMap[currentCity.themeBase || 'blue'];
    const bgColor = themeBgMap[currentCity.themeBase || 'blue'];
    document.documentElement.style.setProperty('--theme-accent', color);
    document.documentElement.style.setProperty('--theme-footer-bg', bgColor);
    
    return () => {
      document.documentElement.style.removeProperty('--theme-accent');
      document.documentElement.style.removeProperty('--theme-footer-bg');
    };
  }, [currentCity]);

  // Map theme colors to specific Tailwind classes
  const themeColors: Record<string, string> = {
    blue: 'bg-blue-600 hover:bg-blue-700',
    amber: 'bg-amber-600 hover:bg-amber-700',
    cyan: 'bg-cyan-600 hover:bg-cyan-700',
    slate: 'bg-slate-600 hover:bg-slate-700',
    indigo: 'bg-indigo-600 hover:bg-indigo-700',
    emerald: 'bg-emerald-600 hover:bg-emerald-700',
  };

  const currentThemeClass = themeColors[currentCity.themeBase || 'blue'];

  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Slider Section */}
      <section
        className="relative flex flex-col min-h-[100svh] overflow-hidden bg-slate-900 lg:h-[100svh] lg:max-h-[100svh]"
        id="hero"
      >
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCity.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5 }}
            className="absolute inset-0"
          >
            <img
              src={currentCity.heroImage}
              alt={currentCity.name}
              className="w-full h-full object-cover scale-105"
              referrerPolicy="no-referrer"
            />
            {/* Dynamic Overlay Based on City Theme */}
            <div className={`absolute inset-0 bg-slate-950/40 mix-blend-multiply`} />
            <div className={`absolute inset-0 bg-gradient-to-r ${currentCity.themeColor || 'from-blue-900/60'} via-transparent to-transparent`} />
            <div className="absolute inset-0 bg-black/10" />
          </motion.div>
        </AnimatePresence>

        <div className="relative z-10 flex flex-1 flex-col min-h-0 w-full px-hero-safe pt-hero-under-nav pb-6 sm:pb-10 lg:h-full lg:pb-24 md:pb-16">
          <div className="w-full flex flex-col lg:flex-row lg:flex-1 items-start justify-between gap-6 sm:gap-8 lg:gap-24 min-h-0">
            <div className="max-w-2xl w-full lg:text-left text-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentCity.id}
                  initial={{ opacity: 0, x: -50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 50 }}
                  transition={{ duration: 0.8, ease: "easeOut" }}
                >
                  <motion.span 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                    className="inline-block text-white/80 font-bold uppercase tracking-[0.3em] text-xs mb-4"
                  >
                    Explore Albania
                  </motion.span>
                  <h2 className="text-[clamp(1.85rem,9vw,2.5rem)] sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-4 sm:mb-6 tracking-tighter drop-shadow-2xl uppercase leading-[1.05] sm:leading-tight">
                    {currentCity.name}
                  </h2>
                  <p className="text-base sm:text-lg md:text-xl text-white font-medium mb-6 sm:mb-10 max-w-2xl lg:mx-0 mx-auto drop-shadow-md leading-relaxed opacity-90">
                    {currentCity.tagline}. {currentCity.description.split('.')[0]}.
                  </p>
                  <div className="flex items-center justify-center lg:justify-start space-x-6">
                    <Link
                      to={`/cities/${currentCity.id}`}
                      className={`group ${currentThemeClass} text-white px-8 py-3 rounded-full font-bold text-sm transition-all shadow-xl flex items-center space-x-3 overflow-hidden relative touch-manipulation`}
                    >
                      <span className="relative z-10">Discover More</span>
                      <div className="relative z-10 flex items-center justify-center w-6 h-6 rounded-full bg-white/20 group-hover:bg-black/10 transition-colors">
                        <ChevronRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                      </div>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="w-full max-w-sm mx-auto lg:mx-0 shrink-0">
              <BookingWidget currentThemeClass={currentThemeClass} />
            </div>
          </div>

        {/* Slider controls: in document flow on mobile so they never overlap the booking card; absolute only on lg */}
        <div className="relative z-20 mt-4 flex w-full shrink-0 items-center justify-center gap-3 pb-safe-bottom pt-2 lg:absolute lg:bottom-10 lg:right-10 lg:left-auto lg:mt-0 lg:w-auto lg:justify-end lg:px-0 lg:pb-[max(0.25rem,env(safe-area-inset-bottom,0px))] lg:pt-0">
          <div className="flex flex-col items-center sm:items-end mr-0 sm:mr-6 shrink-0 text-center sm:text-right">
            <span className="text-white/70 text-[10px] font-black tracking-widest uppercase mb-1">Destination</span>
            <span className="text-lg sm:text-xl md:text-2xl font-black tracking-tighter text-white tabular-nums">
              0{currentSlide + 1} <span className="opacity-40">/</span> 0{sliderCities.length}
            </span>
          </div>
          <button
            onClick={prevSlide}
            type="button"
            className="p-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full border border-white/30 text-white hover:bg-white hover:text-slate-900 transition-all backdrop-blur-md touch-manipulation"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextSlide}
            type="button"
            className={`p-3 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-full bg-white text-slate-900 hover:text-white ${currentThemeClass} transition-all shadow-xl group touch-manipulation`}
          >
            <ChevronRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
        </div>

        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white z-10 hidden md:block opacity-30"
        >
          <ChevronDown className="w-8 h-8" />
        </motion.div>
      </section>

      {/* Stats Section */}
      <section className="py-20 sm:py-32 md:py-40 lg:py-48 bg-[#fcfcfb] relative overflow-hidden" id="stats">
        {/* Artistic Background Elements */}
        <div className="absolute top-0 right-0 w-[50%] h-full bg-blue-50/30 -skew-x-12 translate-x-1/4 pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-100/20 blur-[100px] rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center lg:items-end justify-between mb-16 sm:mb-24 lg:mb-32 gap-8 sm:gap-12 text-center lg:text-left">
            <div className="max-w-2xl">
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center space-x-3 mb-8"
              >
              </motion.div>
              <h3 className="text-3xl sm:text-5xl md:text-7xl font-display font-black text-slate-950 leading-[1.1] tracking-tight mb-0">
                A Journey Through <br /> 
                <span style={{ color: 'var(--theme-accent, #2563eb)' }}>Albania</span>
              </h3>
            </div>
            <div className="max-w-md">
              <p className="text-lg text-slate-500 font-medium leading-relaxed">
                From pristine shores to ancient peaks, Albania offers a rich tapestry of experiences waiting to be discovered. Here is our story in figures.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {[
              { label: 'Blue Flag Beaches', value: '15+', icon: Waves, desc: 'Pristine shores meeting global standards for quality and safety.' },
              { label: 'UNESCO Sites', value: '4', icon: MapPin, desc: 'World heritage locations preserving centuries of unique culture.' },
              { label: 'National Parks', value: '14', icon: Compass, desc: 'Untamed wilderness spanning from northern peaks to southern seas.' },
              { label: 'Years of History', value: '3000+', icon: Camera, desc: 'A timeless legacy of civilizations etched into our landscape.' },
            ].map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.8, ease: "easeOut" }}
                className="group relative"
              >
                <div className="flex flex-col items-center lg:items-start">
                  {/* Icon with refined styling */}
                  <div 
                    className="w-16 h-16 rounded-2xl bg-white shadow-[0_10px_40px_rgba(0,0,0,0.04)] border border-slate-100 flex items-center justify-center mb-10 transition-all duration-500 group-hover:-translate-y-2 group-hover:text-white"
                    style={{ color: 'var(--theme-accent, #2563eb)' }}
                  >
                    <stat.icon className="w-7 h-7" />
                  </div>
                  
                  <div className="space-y-4 text-center lg:text-left">
                    <div className="flex flex-col">
                      <span 
                        className="text-6xl md:text-7xl font-serif font-light text-slate-900 tracking-tighter mb-2 transition-colors duration-500"
                        style={{ color: 'inherit' }}
                        onMouseEnter={(e) => {
                          const target = e.currentTarget;
                          target.style.color = 'var(--theme-accent, #2563eb)';
                        }}
                        onMouseLeave={(e) => {
                          const target = e.currentTarget;
                          target.style.color = 'inherit';
                        }}
                      >
                        {stat.value}
                      </span>
                      <h4 className="text-[12px] font-black text-slate-900 uppercase tracking-widest">
                        {stat.label}
                      </h4>
                    </div>
                    
                    <div className="h-px w-8 bg-slate-100 group-hover:w-16 transition-all duration-500 mx-auto lg:mx-0" style={{ backgroundColor: 'var(--theme-accent, #2563eb)' }} />
                    
                    <p className="text-sm text-slate-400 font-medium leading-relaxed max-w-[240px] opacity-100 translate-y-0 lg:opacity-0 lg:translate-y-4 lg:group-hover:opacity-100 lg:group-hover:translate-y-0 transition-all duration-700">
                      {stat.desc}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <MapSection />
      
      <div className="bg-white">
        <PropertyTypes />
      </div>

      <div className="bg-slate-50/50">
        <HotelPricing />
      </div>

      <div className="bg-white">
        <BusinessManagement />
      </div>

      <div className="bg-slate-900">
        <AppDownloadSection />
      </div>

      {/* Cities Section */}
      <section className="py-20 md:py-28 lg:py-32 bg-white" id="cities">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto mb-20">
            <h2 className="text-[10px] font-black uppercase tracking-[0.4em] mb-6" style={{ color: 'var(--theme-accent, #2563eb)' }}>
              Destinations
            </h2>
            <h3 className="text-4xl md:text-6xl font-display font-black text-slate-900 leading-tight tracking-tight">
              Our Stunning <span style={{ color: 'var(--theme-accent, #2563eb)' }}>Cities</span>
            </h3>
            <p className="mt-8 text-lg text-slate-500 font-medium leading-relaxed max-w-2xl mx-auto">
              From the vibrant capital of Tirana to the stone city of Gjirokastra and the turquoise waters of Saranda.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {cities.slice(0, 6).map((city, index) => (
              <CityCard key={city.id} city={city} index={index} />
            ))}
          </div>
        </div>
      </section>

      <CultureSection />
    </div>
  );
}
