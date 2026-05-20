import { useParams, Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Star, MapPin, Wifi, Car, Bath, Wind, Check, ChevronRight, Calendar, Users } from 'lucide-react';
import { HOTELS_DATA } from '../data/hotels';
import { useEffect } from 'react';

export default function HotelDetail() {
  const { hotelId } = useParams();
  const hotel = HOTELS_DATA.find(h => h.id === hotelId);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [hotelId]);

  if (!hotel) {
    return (
      <div className="pt-40 pb-20 text-center">
        <h2 className="text-3xl font-black">Hotel not found</h2>
        <Link to="/hotels" className="text-blue-600 font-bold mt-4 inline-block">Back to hotels</Link>
      </div>
    );
  }

  return (
    <div className="pt-page-under-nav pb-16 sm:pb-20 bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Gallery Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-12">
          <div className="md:col-span-2 aspect-[4/3] rounded-3xl overflow-hidden shadow-lg group">
            <img 
              src={hotel.gallery[0] || hotel.image} 
              alt={hotel.name}
              className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="md:col-span-1 grid grid-rows-2 gap-4">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md group">
              <img 
                src={hotel.gallery[1] || hotel.image} 
                alt={`${hotel.name} gallery 1`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md group">
              <img 
                src={hotel.gallery[2] || hotel.image} 
                alt={`${hotel.name} gallery 2`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>
          <div className="md:col-span-1 grid grid-rows-2 gap-4">
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md group">
              <img 
                src={hotel.gallery[3] || hotel.image} 
                alt={`${hotel.name} gallery 3`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="aspect-[4/3] rounded-3xl overflow-hidden shadow-md group relative">
              <img 
                src={hotel.gallery[4] || hotel.image} 
                alt={`${hotel.name} gallery 4`}
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                referrerPolicy="no-referrer"
              />
              {hotel.gallery.length > 5 && (
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center text-white font-black text-xl">
                  +{hotel.gallery.length - 5} photos
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-12">
            <div>
              <div className="flex flex-wrap items-center gap-x-2 gap-y-2 mb-4">
                <div className="bg-blue-600 text-white px-3 py-1 rounded-lg text-sm font-black shrink-0">
                  {hotel.type}
                </div>
                <div className="flex flex-wrap items-center text-yellow-400 gap-x-0.5">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className={`w-4 h-4 ${i < Math.floor(hotel.rating / 2) ? 'fill-current' : 'opacity-30'}`} />
                  ))}
                  <span className="ml-2 text-slate-400 text-sm font-bold">{hotel.rating} / 10 Excellent</span>
                </div>
              </div>
              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-slate-950 mb-6 tracking-tight break-words">
                {hotel.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-slate-500 font-medium mb-8">
                <span className="flex items-center min-w-0">
                  <MapPin className="w-5 h-5 mr-2 text-blue-600 shrink-0" />
                  <span className="truncate">{hotel.city}, Albania</span>
                </span>
                <span className="hidden sm:inline text-slate-300">|</span>
                <button type="button" className="text-blue-600 font-bold hover:underline shrink-0">Show on map</button>
              </div>
              <p className="text-lg text-slate-600 leading-relaxed font-medium">
                {hotel.description}
              </p>
            </div>

            {/* Available Rooms */}
            <div>
              <h2 className="text-2xl font-black text-slate-950 mb-8 tracking-tight">Available rooms</h2>
              <div className="space-y-4">
                {hotel.rooms.map((room, idx) => (
                  <div key={idx} className="bg-slate-50 rounded-3xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-6 border border-slate-100">
                    <div>
                      <h3 className="text-xl font-black text-slate-950 mb-1">{room.name}</h3>
                      <p className="text-slate-500 font-medium flex items-center">
                        <Users className="w-4 h-4 mr-2" />
                        {room.guests} guests
                      </p>
                    </div>
                    <div className="flex items-center space-x-8">
                      <div className="text-right">
                        <span className="text-2xl font-black text-slate-950">EUR {room.price}</span>
                        <span className="text-sm text-slate-400 block font-bold">/ night</span>
                      </div>
                      <button className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black hover:bg-blue-700 transition-all shadow-lg active:scale-95">
                        Book now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Location */}
            <div>
              <h2 className="text-2xl font-black text-slate-950 mb-8 tracking-tight flex items-center">
                <MapPin className="w-6 h-6 mr-3 text-blue-600" />
                Location
              </h2>
              <div className="w-full aspect-[21/9] bg-slate-100 rounded-3xl overflow-hidden relative border border-slate-200 shadow-inner">
                {/* Mock Map Background */}
                <div className="absolute inset-0 opacity-40">
                  <div className="w-full h-full bg-[url('https://www.google.com/maps/vt/pb=!1m4!1m3!1i13!2i4796!3i3124!2m3!1e0!2sm!3i662117585!3m8!2sen!3sus!5e1105!12m4!1e68!2m2!1sset!2sRoadmap!4e0!5m1!5f2!23i1301875!46m1!4i310!49m1!3i3')] bg-repeat" />
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center shadow-2xl relative z-10 animate-bounce">
                      <MapPin className="text-white w-6 h-6" />
                    </div>
                    <div className="absolute top-full left-1/2 -translate-x-1/2 w-8 h-2 bg-black/20 blur-sm rounded-full mt-1" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Widget */}
          <div className="lg:col-span-1">
            <div className="sticky top-32 space-y-6">
              
              {/* Check Availability Box */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.1)] border border-slate-100">
                <h3 className="text-xl font-black text-slate-950 mb-8 flex items-center">
                   <Calendar className="w-5 h-5 mr-3 text-blue-600" />
                   Check Availability
                </h3>
                
                <div className="space-y-6 mb-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Dates</label>
                    <div className="w-full bg-slate-50 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className="text-sm font-bold text-slate-900">Select dates</span>
                      <Calendar className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Guests</label>
                    <div className="w-full bg-slate-50 rounded-2xl p-4 flex items-center justify-between cursor-pointer hover:bg-slate-100 transition-colors">
                      <span className="text-sm font-bold text-slate-900">2 Guests</span>
                      <Users className="w-4 h-4 text-slate-400" />
                    </div>
                  </div>
                </div>

                <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                  Check Availability
                </button>
              </div>

              {/* Pricing Box */}
              <div className="bg-white rounded-3xl p-8 shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-slate-100">
                <div className="mb-6">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest block mb-1">Starting from</span>
                  <div className="flex items-baseline space-x-2">
                    <span className="text-4xl font-black text-slate-950 tracking-tight">EUR {hotel.price}</span>
                    <span className="text-sm text-slate-400 font-bold">/ night</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  {[
                    { icon: Wifi, label: 'Free WiFi' },
                    { icon: Bath, label: 'Bathtub' },
                    { icon: Car, label: 'Parking' },
                    { icon: Wind, label: 'A/C' }
                  ].map((feature, i) => (
                    <div key={i} className="flex items-center text-slate-500">
                      <feature.icon className="w-4 h-4 mr-2" />
                      <span className="text-[11px] font-bold">{feature.label}</span>
                    </div>
                  ))}
                </div>

                <button className="w-full bg-blue-600 text-white py-4 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-xl shadow-blue-600/20 active:scale-95">
                  Book Now
                </button>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
