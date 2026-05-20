/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Attraction {
  name: string;
  description: string;
  image: string;
}

export interface Hotel {
  id?: string;
  name: string;
  rating: number;
  image: string;
  price: string;
}

export interface Restaurant {
  name: string;
  cuisine: string;
  image: string;
}

export interface CityData {
  id: string;
  name: string;
  tagline: string;
  description: string;
  heroImage: string;
  themeColor?: string;
  themeBase?: string;
  gallery: string[];
  attractions: Attraction[];
  hotels: Hotel[];
  restaurants: Restaurant[];
  beaches?: string[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const cities: CityData[] = [
  {
    id: 'saranda',
    name: 'Saranda',
    tagline: 'The Pearl of the Ionian Sea',
    description: 'Saranda is the unofficial capital of the Albanian Riviera. A vibrant city known for its crystal blue waters, proximity to the ancient city of Butrint, and its lively nightlife.',
    heroImage: '/images/saranda-hero.png',
    themeColor: 'from-blue-600/60',
    themeBase: 'blue',
    gallery: [
      'https://images.pexels.com/photos/773506/pexels-photo-773506.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2387876/pexels-photo-2387876.jpeg?auto=compress&cs=tinysrgb&w=800',
      '/images/saranda-hero.png',
      '/images/saranda-hero.png',
    ],
    attractions: [
      { name: 'Butrint National Park', description: 'Ancient Greek and Roman city, a UNESCO World Heritage site.', image: 'https://images.pexels.com/photos/773506/pexels-photo-773506.jpeg?auto=compress&cs=tinysrgb&w=600' },
      { name: 'The Blue Eye', description: 'A natural spring of hypnotic blue color and depth.', image: 'https://images.pexels.com/photos/2387876/pexels-photo-2387876.jpeg?auto=compress&cs=tinysrgb&w=600' },
      { name: 'Lekuresi Castle', description: 'Offering the best panoramic views of Saranda and Corfu.', image: '/images/saranda-hero.png' },
    ],
    hotels: [
      { id: '8', name: 'Bougainville Bay Resort', rating: 5, price: 'from €120', image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=600&auto=format&fit=crop' },
      { id: '4', name: 'Santa Quaranta Premium', rating: 5, price: 'from €150', image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Mare Nostrum', cuisine: 'Seafood & Mediterranean', image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?q=80&w=600&auto=format&fit=crop' },
      { name: 'Haxhi', cuisine: 'Traditional Albanian', image: 'https://images.pexels.com/photos/941861/pexels-photo-941861.jpeg?auto=compress&cs=tinysrgb&w=600' }
    ],
    beaches: ['Ksamil Islands', 'Mirror Beach', 'Gjiri i Hartës'],
    coordinates: { lat: 39.8755, lng: 20.0063 }
  },
  {
    id: 'tirana',
    name: 'Tirana',
    tagline: 'The Heart of Albania',
    description: 'The capital and largest city of Albania. Tirana is a vibrant, colorful metropolis where Ottoman, Italian, and Communist-era architecture coexist.',
    heroImage: '/images/tirana-hero.png',
    themeColor: 'from-amber-600/60',
    themeBase: 'amber',
    gallery: [
      '/images/tirana-hero.png',
      'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    attractions: [
      { name: 'Skanderbeg Square', description: 'The main plaza of the city, named after the national hero.', image: '/images/tirana-hero.png' },
      { name: 'Bunk’Art', description: 'Massive nuclear bunkers turned into history and art museums.', image: 'https://images.pexels.com/photos/1190298/pexels-photo-1190298.jpeg?auto=compress&cs=tinysrgb&w=600' },
      { name: 'Dajti Mountain', description: 'Accessible by cable car, offering views over the entire city.', image: 'https://images.pexels.com/photos/417074/pexels-photo-417074.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ],
    hotels: [
      { id: '5', name: 'Maritim Hotel Plaza', rating: 5, price: 'from €140', image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=600&auto=format&fit=crop' },
      { id: '2', name: 'Rogner Hotel', rating: 5, price: 'from €130', image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Mullixhiu', cuisine: 'Modern Albanian', image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?q=80&w=600&auto=format&fit=crop' },
      { name: 'Era Restaurant', cuisine: 'Traditional & Modern', image: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?q=80&w=600&auto=format&fit=crop' }
    ],
    coordinates: { lat: 41.3275, lng: 19.8189 }
  },
  {
    id: 'vlora',
    name: 'Vlora',
    tagline: 'Where Two Seas Meet',
    description: 'Vlora is where the Adriatic and Ionian seas meet. It is the city of independence and offers some of the most beautiful coastal drives.',
    heroImage: '/images/vlora-hero.png',
    themeColor: 'from-cyan-600/60',
    themeBase: 'cyan',
    gallery: [
      '/images/vlora-hero.png',
      'https://images.pexels.com/photos/2570063/pexels-photo-2570063.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    attractions: [
      { name: 'Independence Square', description: 'Commemorating the independence of Albania in 1912.', image: '/images/vlora-hero.png' },
      { name: 'Sazan Island', description: 'A former military base turned into a natural paradise.', image: 'https://images.pexels.com/photos/1450360/pexels-photo-1450360.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ],
    hotels: [
      { id: '6', name: 'Hotel Bologna', rating: 4, price: 'from €80', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Pulebardha', cuisine: 'Fresh Seafood', image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?q=80&w=600&auto=format&fit=crop' }
    ],
    beaches: ['Radhimë', 'Orikum', 'Gjiri i Gramës'],
    coordinates: { lat: 40.4661, lng: 19.4914 }
  },
  {
    id: 'gjirokaster',
    name: 'Gjirokastër',
    tagline: 'The Stone City',
    description: 'A UNESCO World Heritage site, Gjirokastër is known for its Ottoman-era houses and its majestic castle overlooking the Drino Valley.',
    heroImage: '/images/gjirokaster-hero.png',
    themeColor: 'from-slate-600/60',
    themeBase: 'slate',
    gallery: [
      '/images/gjirokaster-hero.png',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    attractions: [
      { name: 'Gjirokastër Castle', description: 'One of the biggest in the Balkans, houses a military museum.', image: '/images/gjirokaster-hero.png' },
      { name: 'The Old Bazaar', description: 'Characteristic cobblestone streets and artisan shops.', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ],
    hotels: [
      { id: '9', name: 'Kerculla Resort', rating: 5, price: 'from €95', image: 'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Odaja', cuisine: 'Traditional Gjirokastrit', image: 'https://images.pexels.com/photos/696218/pexels-photo-696218.jpeg?auto=compress&cs=tinysrgb&w=600' }
    ],
    coordinates: { lat: 40.0758, lng: 20.1389 }
  },
  {
    id: 'korca',
    name: 'Korça',
    tagline: 'The Little Paris of Albania',
    description: 'Korça is a city of culture, serenades, and carnivals. Known for its clean air, beautiful architecture, and the largest Orthodox Cathedral.',
    heroImage: '/images/korca-hero.png',
    themeColor: 'from-indigo-600/60',
    themeBase: 'indigo',
    gallery: [
      '/images/korca-hero.png',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/2570063/pexels-photo-2570063.jpeg?auto=compress&cs=tinysrgb&w=800',
    ],
    attractions: [
      { name: 'Resurrection Cathedral', description: 'A masterpiece of Orthodox architecture.', image: '/images/korca-hero.png' },
      { name: 'Old Bazaar of Korça', description: 'Recently renovated, a cultural and social center.', image: 'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=600' },
    ],
    hotels: [
      { id: '10', name: 'Hotel Life Gallery', rating: 5, price: 'from €85', image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Taverna Vasili', cuisine: 'Traditional Lakror', image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?q=80&w=600&auto=format&fit=crop' }
    ],
    coordinates: { lat: 40.6159, lng: 20.7778 }
  },
  {
    id: 'elbasan',
    name: 'Elbasan',
    tagline: 'The City of Summer',
    description: 'Elbasan is known for its ancient castle walls and the famous "Bugace" breakfast. It is a city with deep historical roots.',
    heroImage: '/images/elbasan-hero.png',
    themeColor: 'from-emerald-600/60',
    themeBase: 'emerald',
    gallery: ['/images/elbasan-hero.png'],
    attractions: [
      { name: 'Elbasan Castle', description: 'One of the few field castles in the Balkans.', image: '/images/elbasan-hero.png' },
    ],
    hotels: [
      { id: '11', name: 'Hotel Real', rating: 4, price: 'from €50', image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Piazza', cuisine: 'Italian & Traditional', image: 'https://images.unsplash.com/photo-1514933651103-005eec06c04b?q=80&w=600&auto=format&fit=crop' }
    ],
    coordinates: { lat: 41.1102, lng: 20.0867 }
  },
  {
    id: 'tepelena',
    name: 'Tepelena',
    tagline: 'The Gate of the South',
    description: 'Tepelena is famous for its history, particularly as the birthplace of Ali Pasha of Tepelena. The city is surrounded by majestic mountains and is known for its pure mountain springs and the historic fortress.',
    heroImage: 'https://images.unsplash.com/photo-1516483638261-f4dbaf036963?q=80&w=1920&auto=format&fit=crop',
    gallery: [],
    attractions: [
      { name: 'Castle of Ali Pasha', description: 'A massive fortress with views over the Vjosa river.', image: 'https://images.unsplash.com/photo-1544084801-16ef23a632be?q=80&w=600&auto=format&fit=crop' }
    ],
    hotels: [
      { id: '12', name: 'Hotel Uji i Ftohte', rating: 4, price: 'from €45', image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=600&auto=format&fit=crop' }
    ],
    restaurants: [
      { name: 'Lord Byron', cuisine: 'Traditional Mediterranean', image: 'https://images.unsplash.com/photo-1517248135467-4c7ed9d8c47c?q=80&w=600&auto=format&fit=crop' }
    ],
    coordinates: { lat: 40.2961, lng: 20.0189 }
  }
];
