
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
  name: string;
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
    image: 'https://picsum.photos/800/600?random=16',
    aiHint: 'tropical resort pool',
    rooms: [
        { id: 'lapita-deluxe', name: 'Deluxe King Room', description: 'Spacious room with 1 King Bed, garden views, and Polynesian decor.', price: 800, image: 'https://picsum.photos/600/400?random=51', aiHint: 'modern hotel room', maxGuests: 2 },
        { id: 'lapita-family', name: 'Family Suite', description: 'Two connecting rooms, perfect for families, with private balconies.', price: 1200, image: 'https://picsum.photos/600/400?random=52', aiHint: 'luxury hotel suite', maxGuests: 4 },
    ]
  },
  {
    id: 'rove',
    name: 'Rove At The Park',
    description: 'A vibrant and modern hotel perfect for adventurous travelers looking for a convenient and fun place to stay.',
    price: 450,
    image: 'https://picsum.photos/800/600?random=15',
    aiHint: 'modern hotel exterior',
     rooms: [
        { id: 'rove-rover', name: 'Rover Room', description: 'A comfortable and stylish room with all the essentials for a great stay.', price: 450, image: 'https://picsum.photos/600/400?random=53', aiHint: 'stylish hotel room', maxGuests: 2 },
        { id: 'rove-rover-family', name: 'Rover Family Room', description: 'Interconnecting rooms that offer more space and comfort for the family.', price: 850, image: 'https://picsum.photos/600/400?random=54', aiHint: 'hotel family room', maxGuests: 4 },
    ]
  },
  {
    id: 'legoland',
    name: 'LEGOLAND® Hotel',
    description: 'A fully LEGO-themed hotel for the ultimate family adventure. Choose from different themed rooms and enjoy exclusive benefits.',
    price: 1100,
    image: 'https://picsum.photos/800/600?random=14',
    aiHint: 'lego hotel room',
    rooms: [
        { id: 'lego-themed', name: 'Themed Room', description: 'Choose your adventure! Fully themed rooms - Pirate, Adventure, or Kingdom.', price: 1100, image: 'https://picsum.photos/600/400?random=55', aiHint: 'pirate themed room', maxGuests: 5 },
        { id: 'lego-suite', name: 'Themed Suite', description: 'Spacious suite with separate sleeping areas for adults and kids.', price: 1800, image: 'https://picsum.photos/600/400?random=56', aiHint: 'castle themed bedroom', maxGuests: 5 },
    ]
  },
];
