
export interface Room {
  id: string;
  name: string;
  description: string;
  price: number; // This can be deprecated or used as a base
  image: string;
  aiHint: string;
  maxGuests: number;
  boardPrices: {
    halfBoard: number;
    fullBoard: number;
    allInclusive: number;
  };
}

export interface Hotel {
  id: string;
  name:string;
  description: string;
  price: number;
  image: string;
  aiHint: string;
  rooms: Room[];
}

export const hotels: Hotel[] = [
  {
    id: 'trex-glamping',
    name: 'T-REX Glamping',
    description: 'Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!',
    price: 1500,
    image: 'https://dpruat.prod.acquia-sites.com/sites/default/files/2025-08/Gate.jpg',
    aiHint: 'dinosaur glamping tent',
    rooms: [
      { id: 'jurassic-signature', name: 'Jurassic Signature Tent', description: 'Garden View with 2 Double Beds. Features a dedicated BBQ area.', price: 1500, image: '/images/villa-01.jpg', aiHint: 'luxury glamping tent', maxGuests: 4, boardPrices: { halfBoard: 1500, fullBoard: 1700, allInclusive: 1900 } },
      { id: 'triassic-megapod', name: 'Triassic Megapod', description: 'Garden View with 2 Double Beds & 2 Single Beds. Features a dedicated BBQ area.', price: 1800, image: '/images/villa-02.jpg', aiHint: 'spacious family tent', maxGuests: 6, boardPrices: { halfBoard: 1800, fullBoard: 2050, allInclusive: 2300 } },
      { id: 't-rex-terahaven', name: 'T-Rex Terahaven', description: 'Lagoon View with 2 Double Beds. Includes a private Jacuzzi.', price: 2000, image: '/images/villa-03.jpg', aiHint: 'tent with jacuzzi', maxGuests: 4, boardPrices: { halfBoard: 2000, fullBoard: 2200, allInclusive: 2400 } },
      { id: 'permian-gigaden', name: 'Permian Gigaden', description: 'Garden View with 2 Double Beds & 2 Single Beds. Boasts a Private Pool, BBQ Area, and Parking Bay.', price: 2500, image: '/images/villa-04.jpg', aiHint: 'tent with private pool', maxGuests: 6, boardPrices: { halfBoard: 2500, fullBoard: 2750, allInclusive: 3000 } },
    ]
  },
  {
    id: 'legoland',
    name: 'LEGOLAND® Hotel',
    description: 'A fully LEGO-themed hotel for the ultimate family adventure. Choose from different themed rooms and enjoy exclusive benefits.',
    price: 1100,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-hotel-thumbnail.webp',
    aiHint: 'lego hotel room',
    rooms: [
        { id: 'lego-themed', name: 'Themed Room', description: 'Choose your adventure! Fully themed rooms - Pirate, Adventure, or Kingdom.', price: 1100, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-hotel-themed-room-gallery-1.webp', aiHint: 'kids themed bedroom', maxGuests: 5, boardPrices: { halfBoard: 1100, fullBoard: 1300, allInclusive: 1500 } },
        { id: 'lego-suite', name: 'Themed Suite', description: 'Spacious suite with separate sleeping areas for adults and kids.', price: 1800, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-hotel-themed-suite-gallery-1.webp', aiHint: 'colorful kids suite', maxGuests: 5, boardPrices: { halfBoard: 1800, fullBoard: 2050, allInclusive: 2300 } },
    ]
  },
    {
    id: 'lapita',
    name: 'Lapita™, Dubai Parks and Resorts',
    description: 'A Polynesian-themed family resort, offering a unique and immersive experience right at the heart of the action. Perfect for families looking to stay close to the parks.',
    price: 800,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-thumbnail_1.webp',
    aiHint: 'tropical resort pool',
    rooms: [
        { id: 'lapita-deluxe', name: 'Deluxe King Room', description: 'Spacious room with 1 King Bed, garden views, and Polynesian decor.', price: 800, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/rove-at-the-park-gallery-1.webp', aiHint: 'hotel room interior', maxGuests: 2, boardPrices: { halfBoard: 800, fullBoard: 950, allInclusive: 1100 } },
        { id: 'lapita-family', name: 'Family Suite', description: 'Two connecting rooms, perfect for families, with private balconies.', price: 1200, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-gallery-5_1.webp', aiHint: 'hotel suite living', maxGuests: 4, boardPrices: { halfBoard: 1200, fullBoard: 1400, allInclusive: 1600 } },
    ]
  },
  {
    id: 'rove',
    name: 'Rove At The Park',
    description: 'A vibrant and modern hotel perfect for adventurous travelers looking for a convenient and fun place to stay.',
    price: 450,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/rove-at-the-park-thumbnail.webp',
    aiHint: 'modern hotel exterior',
     rooms: [
        { id: 'rove-rover', name: 'Rover Room', description: 'A comfortable and stylish room with all the essentials for a great stay.', price: 450, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/rove-at-the-park-gallery-1.webp', aiHint: 'modern hotel bedroom', maxGuests: 2, boardPrices: { halfBoard: 450, fullBoard: 550, allInclusive: 650 } },
        { id: 'rove-rover-family', name: 'Rover Family Room', description: 'Interconnecting rooms that offer more space and comfort for the family.', price: 850, image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-gallery-5_1.webp', aiHint: 'hotel family room', maxGuests: 4, boardPrices: { halfBoard: 850, fullBoard: 1000, allInclusive: 1150 } },
    ]
  }
];
