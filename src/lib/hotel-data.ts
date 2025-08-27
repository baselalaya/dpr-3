
export interface Room {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  aiHint: string;
  maxGuests: number;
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
    id: 'lapita',
    name: 'Lapita™, Dubai Parks and Resorts',
    description: 'A Polynesian-themed family resort, offering a unique and immersive experience right at the heart of the action. Perfect for families looking to stay close to the parks.',
    price: 800,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-thumbnail_1.webp',
    aiHint: 'tropical resort pool',
    rooms: [
        { id: 'lapita-deluxe', name: 'Deluxe King Room', description: 'Spacious room with 1 King Bed, garden views, and Polynesian decor.', price: 800, image: 'https://picsum.photos/600/400?image=1074', aiHint: 'modern hotel room', maxGuests: 2 },
        { id: 'lapita-family', name: 'Family Suite', description: 'Two connecting rooms, perfect for families, with private balconies.', price: 1200, image: 'https://picsum.photos/600/400?image=1059', aiHint: 'luxury hotel suite', maxGuests: 4 },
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
        { id: 'rove-rover', name: 'Rover Room', description: 'A comfortable and stylish room with all the essentials for a great stay.', price: 450, image: 'https://picsum.photos/600/400?image=292', aiHint: 'stylish hotel room', maxGuests: 2 },
        { id: 'rove-rover-family', name: 'Rover Family Room', description: 'Interconnecting rooms that offer more space and comfort for the family.', price: 850, image: 'https://picsum.photos/600/400?image=669', aiHint: 'hotel family room', maxGuests: 4 },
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
        { id: 'lego-themed', name: 'Themed Room', description: 'Choose your adventure! Fully themed rooms - Pirate, Adventure, or Kingdom.', price: 1100, image: 'https://picsum.photos/600/400?image=1079', aiHint: 'pirate themed room', maxGuests: 5 },
        { id: 'lego-suite', name: 'Themed Suite', description: 'Spacious suite with separate sleeping areas for adults and kids.', price: 1800, image: 'https://picsum.photos/600/400?image=102', aiHint: 'castle themed bedroom', maxGuests: 5 },
    ]
  },
  {
    id: 'trex-glamping',
    name: 'T-REX Glamping',
    description: 'Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!',
    price: 1500,
    image: 'https://dpruat.prod.acquia-sites.com/sites/default/files/2025-08/Gate.jpg',
    aiHint: 'dinosaur glamping tent',
    rooms: [
        { id: 'trex-tent', name: 'Dino-Explorer Tent', description: 'A luxurious glamping tent with prehistoric decor, modern amenities, and a view of the dino-park.', price: 1500, image: 'https://picsum.photos/600/400?image=1078', aiHint: 'luxury glamping tent interior', maxGuests: 4 },
    ]
  }
];
