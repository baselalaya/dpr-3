
export interface Hotel {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  aiHint: string;
}

export const hotels: Hotel[] = [
  {
    id: 'lapita',
    name: 'Lapita™, Dubai Parks and Resorts',
    description: 'A Polynesian-themed family resort, offering a unique and immersive experience right at the heart of the action. Perfect for families looking to stay close to the parks.',
    price: 800,
    image: 'https://picsum.photos/800/600?random=16',
    aiHint: 'tropical resort pool',
  },
  {
    id: 'rove',
    name: 'Rove At The Park',
    description: 'A vibrant and modern hotel perfect for adventurous travelers looking for a convenient and fun place to stay.',
    price: 450,
    image: 'https://picsum.photos/800/600?random=15',
    aiHint: 'modern hotel exterior',
  },
  {
    id: 'legoland',
    name: 'LEGOLAND® Hotel',
    description: 'A fully LEGO-themed hotel for the ultimate family adventure. Choose from different themed rooms and enjoy exclusive benefits.',
    price: 1100,
    image: 'https://picsum.photos/800/600?random=14',
    aiHint: 'lego hotel room',
  },
];
