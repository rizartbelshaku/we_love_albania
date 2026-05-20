import { motion } from 'motion/react';
import { MapPin, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { CityData } from '../data/cities';

interface CityCardProps {
  city: CityData;
  index: number;
  key?: string;
}

export default function CityCard({ city, index }: CityCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.1 }}
      className="group relative overflow-hidden rounded-2xl aspect-[4/5] bg-slate-200"
      id={`city-card-${city.id}`}
    >
      <Link to={`/cities/${city.id}`}>
        <img
          src={city.heroImage}
          alt={city.name}
          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-blue-900/90 via-blue-900/20 to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
        
        <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform transition-transform duration-500">
          <div className="flex items-center space-x-2 text-blue-400 text-xs font-bold uppercase tracking-widest mb-2 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
            <MapPin className="w-4 h-4" />
            <span>Discover {city.name}</span>
          </div>
          <h3 className="text-3xl font-bold mb-2 font-sans">{city.name}</h3>
          <p className="text-sm text-slate-200 line-clamp-2 mb-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
            {city.tagline}
          </p>
          <div className="flex items-center space-x-2 font-bold text-sm text-white opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
            <span>Learn more</span>
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-2" />
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
