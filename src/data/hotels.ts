export interface Hotel {
  id: string;
  name: string;
  city: string;
  rating: number;
  price: number;
  image: string;
  gallery: string[];
  type: string;
  description: string;
  rooms: {
    name: string;
    guests: number;
    price: number;
  }[];
  coordinates: {
    lat: number;
    lng: number;
  };
}

export const HOTELS_DATA: Hotel[] = [
  {
    id: '1',
    name: 'Maritim Marina Bay Resort',
    city: 'Vlora',
    rating: 9.4,
    price: 150,
    image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Resort',
    description: 'Experience luxury at its finest in the coastal gem of Vlora. Maritim Marina Bay Resort offers breathtaking views of the Adriatic Sea, premium amenities, and a private beach area.',
    rooms: [
      { name: 'Deluxe Sea View Room', guests: 2, price: 150 },
      { name: 'Family Suite', guests: 4, price: 280 },
      { name: 'Presidential Suite', guests: 2, price: 450 }
    ],
    coordinates: { lat: 40.4284, lng: 19.4938 }
  },
  {
    id: '2',
    name: 'Rogner Hotel Tirana',
    city: 'Tirana',
    rating: 9.2,
    price: 135,
    image: 'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Luxury',
    description: 'An oasis in the heart of the capital. Rogner Hotel Tirana is known for its Mediterranean garden, central location on the main boulevard, and Viennese-style hospitality.',
    rooms: [
      { name: 'Standard Double Room', guests: 2, price: 135 },
      { name: 'Executive Suite', guests: 2, price: 210 }
    ],
    coordinates: { lat: 41.3204, lng: 19.8222 }
  },
  {
    id: '3',
    name: 'Hotel Boutique Kotoni',
    city: 'Tirana',
    rating: 9.5,
    price: 115,
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543967354-334193364f70?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Boutique',
    description: 'A masterpiece of design and comfort. Hotel Boutique Kotoni offers a personalized experience in a historic building, combining classic elegance with modern luxury.',
    rooms: [
      { name: 'Boutique Superior Room', guests: 2, price: 115 },
      { name: 'Deluxe Suite', guests: 3, price: 180 }
    ],
    coordinates: { lat: 41.3216, lng: 19.8209 }
  },
  {
    id: '4',
    name: 'Santa Quaranta Resort',
    city: 'Saranda',
    rating: 9.3,
    price: 185,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1571896349842-33c89424de2d?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Resort',
    description: 'Saranda\'s most prestigious resort. Santa Quaranta offers an unparalleled beach experience with crystal clear waters and top-tier services.',
    rooms: [
      { name: 'Side Sea View Room', guests: 2, price: 185 },
      { name: 'Panoramic Suite', guests: 2, price: 320 }
    ],
    coordinates: { lat: 39.8519, lng: 20.0163 }
  },
  {
    id: '5',
    name: 'The Plaza Tirana',
    city: 'Tirana',
    rating: 9.6,
    price: 210,
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1566665797739-1674de7a421a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1498503182468-3b51cbb6cb24?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1590490360182-c33d57733427?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Luxury',
    description: 'Redefining luxury in Tirana. The Plaza is a landmark of modern architecture, offering world-class dining, spa, and the most elegant rooms in the city.',
    rooms: [
      { name: 'Deluxe Room', guests: 2, price: 210 },
      { name: 'Executive Suite', guests: 3, price: 380 }
    ],
    coordinates: { lat: 41.3283, lng: 19.8202 }
  },
  {
    id: '6',
    name: 'Mazarine Hotel',
    city: 'Vlora',
    rating: 9.1,
    price: 120,
    image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1540518614846-7eded433c457?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Boutique',
    description: 'Modern, chic, and welcoming. Mazarine Hotel in Vlora is the perfect base for exploring the Ionian coast with style.',
    rooms: [
      { name: 'Standard Room', guests: 2, price: 120 },
      { name: 'Junior Suite', guests: 2, price: 190 }
    ],
    coordinates: { lat: 40.4250, lng: 19.4950 }
  },
  {
    id: '7',
    name: 'Hotel Tradita',
    city: 'Shkoder',
    rating: 9.4,
    price: 85,
    image: 'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1596394516093-501ba68a0ba6?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1543967354-334193364f70?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1564594736624-def7a10ab047?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Traditional',
    description: 'A journey back in time. Hotel Tradita is a living museum, offering authentic Shkodra hospitality in a beautifully restored traditional house.',
    rooms: [
      { name: 'Traditional Double Room', guests: 2, price: 85 },
      { name: 'Family Room', guests: 4, price: 130 }
    ],
    coordinates: { lat: 42.0672, lng: 19.5126 }
  },
  {
    id: '8',
    name: 'Bougainville Bay',
    city: 'Saranda',
    rating: 8.9,
    price: 145,
    image: 'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Resort',
    description: 'Art, nature, and relaxation. Bougainville Bay is Saranda\'s unique resort featuring beautiful gardens and a strong artistic theme throughout.',
    rooms: [
      { name: 'Garden View Room', guests: 2, price: 145 },
      { name: 'Sea View Apartment', guests: 4, price: 240 }
    ],
    coordinates: { lat: 39.8550, lng: 20.0120 }
  },
  {
    id: '9',
    name: 'Kulla e Zenel Beut',
    city: 'Gjirokaster',
    rating: 9.7,
    price: 90,
    image: 'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
    gallery: [
      'https://images.pexels.com/photos/1365425/pexels-photo-1365425.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/323780/pexels-photo-323780.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.pexels.com/photos/237272/pexels-photo-237272.jpeg?auto=compress&cs=tinysrgb&w=800',
      'https://images.unsplash.com/photo-1564501049412-61c2a3083791?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Guesthouse',
    description: 'Authentic stone city living. Stay in a historic Ottoman-style tower house in the heart of Gjirokastra\'s old town.',
    rooms: [
      { name: 'Historic Stone Room', guests: 2, price: 90 },
      { name: 'Master Tower Room', guests: 2, price: 120 }
    ],
    coordinates: { lat: 40.0744, lng: 20.1389 }
  },
  {
    id: '10',
    name: 'Hotel Life Gallery',
    city: 'Korça',
    rating: 9.3,
    price: 85,
    image: 'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1445019980597-93fa8acb246c?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Boutique',
    description: 'A blend of history and contemporary design in the heart of Korça. Life Gallery offers a unique stay with its elegant architecture and premium services.',
    rooms: [
      { name: 'Standard Double', guests: 2, price: 85 },
      { name: 'Luxury Suite', guests: 2, price: 140 }
    ],
    coordinates: { lat: 40.6159, lng: 20.7778 }
  },
  {
    id: '11',
    name: 'Hotel Real',
    city: 'Elbasan',
    rating: 8.8,
    price: 50,
    image: 'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1496417263034-38ec4f0b665a?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Business',
    description: 'Comfortable and affordable stay in Elbasan. Hotel Real is perfect for both business travelers and tourists looking for a central location.',
    rooms: [
      { name: 'Standard Single', guests: 1, price: 40 },
      { name: 'Standard Double', guests: 2, price: 50 }
    ],
    coordinates: { lat: 41.1102, lng: 20.0867 }
  },
  {
    id: '12',
    name: 'Hotel Uji i Ftohtë',
    city: 'Tepelena',
    rating: 8.5,
    price: 45,
    image: 'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
    gallery: [
      'https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?q=80&w=800&auto=format&fit=crop',
      'https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?q=80&w=800&auto=format&fit=crop'
    ],
    type: 'Nature',
    description: 'Surrounded by the natural springs of Tepelena, this hotel offers a refreshing and peaceful stay in one of Albania\'s most beautiful mountain regions.',
    rooms: [
      { name: 'Twin Room', guests: 2, price: 45 },
      { name: 'Family Room', guests: 4, price: 80 }
    ],
    coordinates: { lat: 40.2961, lng: 20.0189 }
  }
];
