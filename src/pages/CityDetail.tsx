import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { MapPin, Star, Utensils, Hotel, Camera, Waves, ArrowLeft, ExternalLink } from 'lucide-react';
import { cities } from '../data/cities';
import { useEffect } from 'react';
import BookingWidget from '../components/BookingWidget';

export default function CityDetail() {
  const { cityId } = useParams();
  const city = cities.find(c => c.id === cityId);

  useEffect(() => {
    if (city) {
      const themeHexMap: Record<string, string> = {
        blue: '#2563eb',
        amber: '#d97706',
        cyan: '#0891b2',
        slate: '#475569',
        indigo: '#4f46e5',
        emerald: '#059669',
      };
      
      const color = themeHexMap[city.themeBase || 'blue'];
      document.documentElement.style.setProperty('--theme-accent', color);
    }
    
    return () => {
      document.documentElement.style.removeProperty('--theme-accent');
    };
  }, [city]);

  if (!city) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-slate-900 mb-4">City Not Found</h1>
          <Link to="/" className="text-blue-600 font-semibold flex items-center justify-center space-x-2">
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-white">
      {/* City Hero */}
      <section className="relative min-h-[55svh] h-[65svh] sm:h-[70vh] flex items-end overflow-hidden">
        <img
          src={city.heroImage}
          alt={city.name}
          className="absolute inset-0 w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className={`absolute inset-0 bg-gradient-to-t ${city.themeColor || 'from-slate-950'} via-slate-950/20 to-transparent`} />
        
        <div className="relative z-10 max-w-7xl mx-auto px-nav-safe pb-10 sm:pb-16 w-full pt-page-under-nav-tight">
          <Link to="/" className="inline-flex items-center space-x-2 text-white/80 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" />
            <span className="text-sm font-bold uppercase tracking-wider">Back to exploring</span>
          </Link>
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-4 tracking-tighter uppercase break-words">
              {city.name}
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-bold max-w-2xl uppercase tracking-widest leading-none">
              {city.tagline}
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-20">
            {/* Overview */}
            <section id="overview">
              <h2 className="text-sm font-black text-blue-600 uppercase tracking-widest mb-6">Overview</h2>
              <p className="text-2xl text-slate-700 leading-relaxed font-medium">
                {city.description}
              </p>
            </section>

            {/* Attractions */}
            <section id="attractions">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between mb-10">
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight shrink-0">Tourist Attractions</h2>
                <div className="hidden sm:block h-1 flex-1 mx-8 bg-slate-100 rounded-full min-w-0" />
                <Camera className="w-8 h-8 text-blue-600 shrink-0 sm:ml-0" />
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {city.attractions.map((attr, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ y: -10 }}
                    className="bg-slate-50 rounded-2xl overflow-hidden border border-slate-100"
                  >
                    <img src={attr.image} alt={attr.name} className="w-full h-64 object-cover" referrerPolicy="no-referrer" />
                    <div className="p-6">
                      <h3 className="text-xl font-bold mb-2">{attr.name}</h3>
                      <p className="text-slate-600 text-sm">{attr.description}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </section>

            {/* Hotels & Restaurants */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {/* Hotels */}
              <section id="hotels">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center space-x-3">
                    <Hotel className="w-6 h-6 text-blue-600" />
                    <h2 className="text-2xl font-black">Stay</h2>
                  </div>
                  <Link to="/hotels" className="text-sm font-bold text-blue-600 hover:underline">See more</Link>
                </div>
                <div className="space-y-6">
                  {city.hotels.map((hotel, i) => (
                    <Link 
                      key={i} 
                      to={hotel.id ? `/hotels/${hotel.id}` : '#'} 
                      className="flex space-x-4 group hover:bg-slate-50 p-3 rounded-2xl transition-all border border-transparent hover:border-slate-100"
                    >
                      <img src={hotel.image} className="w-24 h-24 rounded-xl object-cover shadow-sm group-hover:scale-105 transition-transform" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{hotel.name}</h4>
                        <div className="flex text-yellow-400 my-1">
                          {[...Array(hotel.rating)].map((_, i) => <Star key={i} className="w-3 h-3 fill-current" />)}
                        </div>
                        <p className="text-blue-600 font-bold text-sm tracking-tight">{hotel.price}</p>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* Restaurants */}
              <section id="restaurants">
                <div className="flex items-center space-x-3 mb-8">
                  <Utensils className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-black">Eat</h2>
                </div>
                <div className="space-y-6">
                  {city.restaurants.map((rest, i) => (
                    <div key={i} className="flex space-x-4">
                      <img src={rest.image} className="w-24 h-24 rounded-lg object-cover" referrerPolicy="no-referrer" />
                      <div>
                        <h4 className="font-bold text-slate-900">{rest.name}</h4>
                        <p className="text-slate-500 text-sm">{rest.cuisine}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>
            
            {/* Beaches if any */}
            {city.beaches && (
              <section id="beaches">
                <div className="flex items-center space-x-3 mb-8">
                  <Waves className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-black tracking-tight">Must-Visit Beaches</h2>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  {city.beaches.map((beach, i) => (
                    <div key={i} className="bg-blue-50 p-4 rounded-xl text-center font-bold text-blue-800 border border-blue-100">
                      {beach}
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar */}
          <div className="lg:col-span-1">
            <div className="lg:sticky lg:top-28 space-y-8 lg:space-y-12">
              {/* Booking Widget (formerly Map area) */}
              <BookingWidget 
                currentThemeClass={
                  city.themeBase === 'blue' ? 'bg-blue-600' :
                  city.themeBase === 'amber' ? 'bg-amber-600' :
                  city.themeBase === 'cyan' ? 'bg-cyan-600' :
                  city.themeBase === 'slate' ? 'bg-slate-600' :
                  city.themeBase === 'indigo' ? 'bg-indigo-600' :
                  city.themeBase === 'emerald' ? 'bg-emerald-600' : 'bg-blue-600'
                }
                defaultDestination={city.name}
              />

              {/* Booking Widget */}
              <div className="bg-slate-900 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Waves className="w-32 h-32" />
                </div>
                <h3 className="text-2xl font-black mb-4">Plan Your Visit to {city.name}</h3>
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  Ready to experience the beauty of {city.name}? Let us help you organize the perfect trip.
                </p>
                <button 
                  style={{ backgroundColor: 'var(--theme-accent)' }}
                  className="w-full text-white font-bold py-3 rounded-xl transition-all shadow-lg flex items-center justify-center space-x-2 hover:opacity-90"
                >
                  <span>Get Free Guide</span>
                  <ExternalLink className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
