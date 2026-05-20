import { motion } from 'motion/react';
import { useRef, useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const PROPERTY_TYPES = [
  {
    id: '1',
    name: 'Hotels',
    stays: '21,500',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: '2',
    name: 'Apartments',
    stays: '85,002',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: '3',
    name: 'Resorts',
    stays: '4,230',
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: '4',
    name: 'Villas',
    stays: '12,400',
    image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?q=80&w=600&auto=format&fit=crop',
  },
  {
    id: '5',
    name: 'Boutique Hotels',
    stays: '890',
    image: 'https://images.pexels.com/photos/271624/pexels-photo-271624.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    id: '6',
    name: 'Guest Houses',
    stays: '5,600',
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=600&auto=format&fit=crop',
  }
];

export default function PropertyTypes() {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const handleScroll = () => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const index = Math.round(scrollLeft / (clientWidth * 0.4)); // Estimation
      setActiveIndex(Math.min(PROPERTY_TYPES.length - 1, index));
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
      const scrollTo = direction === 'left' ? scrollLeft - clientWidth * 0.5 : scrollLeft + clientWidth * 0.5;
      scrollRef.current.scrollTo({ left: scrollTo, behavior: 'smooth' });
    }
  };

  const scrollToSection = (index: number) => {
    if (scrollRef.current) {
      const { clientWidth } = scrollRef.current;
      scrollRef.current.scrollTo({ left: index * (clientWidth * 0.4), behavior: 'smooth' });
    }
  };

  return (
    <section className="py-20 md:py-28 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 text-center lg:text-left">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-display font-black text-slate-900 tracking-tight"
          >
            Browse by property type
          </motion.h2>
          <p className="text-slate-500 mt-4 text-lg font-medium leading-relaxed">Explore alternative accommodations in Albania</p>
        </div>

        <div 
          ref={scrollRef}
          className="flex space-x-4 overflow-x-auto hide-scrollbar snap-x snap-mandatory pb-4 scroll-smooth"
        >
          {PROPERTY_TYPES.map((type, index) => (
            <motion.div
              key={type.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="flex-none w-[65vw] max-w-[220px] sm:w-[180px] md:w-[220px] snap-start"
            >
              <Link to="/hotels" className="group cursor-pointer block">
                <div className="relative aspect-[4/5] rounded-2xl overflow-hidden mb-5 shadow-sm transition-shadow hover:shadow-xl">
                  <img 
                    src={type.image} 
                    alt={type.name}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-lg font-black text-slate-950 mb-1 tracking-tight group-hover:text-blue-600 transition-colors">
                  {type.name}
                </h3>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">
                  {type.stays} stays
                </p>
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Minimal Controls */}
        <div className="flex items-center justify-center space-x-12 mt-6 max-w-fit mx-auto">
          <button 
            onClick={() => scroll('left')}
            className="p-1 text-slate-300 hover:text-slate-900 transition-colors active:scale-90"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-8 h-8 stroke-[1.5]" />
          </button>

          <div className="flex items-center space-x-2">
            {PROPERTY_TYPES.map((_, i) => (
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
