
import { BedDouble, Wifi, Tv, Users, HandPlatter, Wind, MountainSnow } from 'lucide-react';

export const HOTEL_DATA = [
  {
    id: 'lapita',
    name: 'Lapita™, Dubai Parks and Resorts',
    description: 'A Polynesian-themed family resort, offering a unique and immersive experience right at the heart of the action. Perfect for families looking to stay close to the parks.',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-thumnail-homepage_0.webp',
    logo: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/lapita/lapita-logo.svg',
    aiHint: 'tropical resort pool',
    rooms: [
      {
        id: 'deluxe_king',
        name: 'Deluxe King Room',
        description: 'A spacious room with a king-sized bed, perfect for couples.',
        price: 800,
        image: 'https://picsum.photos/600/400?random=51',
        aiHint: 'luxury hotel room king bed',
        amenities: [
          { icon: BedDouble, text: '1 King Bed' },
          { icon: Wifi, text: 'Free WiFi' },
          { icon: Tv, text: '42-inch TV' },
          { icon: Users, text: 'Sleeps 2' },
        ],
      },
      {
        id: 'deluxe_twin',
        name: 'Deluxe Twin Room',
        description: 'Comfortable room with two twin beds, ideal for friends or family.',
        price: 850,
        image: 'https://picsum.photos/600/400?random=52',
        aiHint: 'hotel room two beds',
        amenities: [
          { icon: BedDouble, text: '2 Twin Beds' },
          { icon: Wifi, text: 'Free WiFi' },
          { icon: Tv, text: '42-inch TV' },
          { icon: Users, text: 'Sleeps 2' },
        ],
      },
      {
        id: 'family_suite',
        name: 'Family Suite',
        description: 'A large suite with a separate living area, offering extra space for the whole family.',
        price: 1200,
        image: 'https://picsum.photos/600/400?random=53',
        aiHint: 'hotel family suite living room',
        amenities: [
          { icon: BedDouble, text: '1 King, 1 Sofa Bed' },
          { icon: Wifi, text: 'Free WiFi' },
          { icon: Tv, text: '55-inch TV' },
          { icon: Users, text: 'Sleeps 4' },
        ],
      },
    ]
  },
  {
    id: 'rove',
    name: 'Rove At The Park',
    description: 'A vibrant and modern hotel perfect for adventurous travelers looking for a convenient and fun place to stay.',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/rove-at-the-park-thumnail-homepage_0.webp',
    logo: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/rove/logo/rove-logo-w.svg',
    aiHint: 'modern hotel exterior',
    rooms: [
       {
        id: 'rover_room',
        name: 'Rover Room',
        description: 'Smart, modern, and comfortable. Everything you need for a fun-filled stay.',
        price: 450,
        image: 'https://picsum.photos/600/400?random=54',
        aiHint: 'modern minimalist hotel room',
        amenities: [
          { icon: BedDouble, text: '1 King or 2 Twin' },
          { icon: Wifi, text: 'Free WiFi' },
          { icon: Tv, text: '48-inch TV' },
          { icon: Users, text: 'Sleeps 2' },
        ],
      },
    ]
  },
  {
    id: 'legoland_hotel',
    name: 'LEGOLAND® Hotel',
    description: 'A fully LEGO-themed hotel for the ultimate family adventure. Choose from different themed rooms and enjoy exclusive benefits.',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-hotel-thumnail-homepage_0.webp',
    logo: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/LLH-Logo-W.svg',
    aiHint: 'lego themed hotel',
    rooms: [
        {
            id: 'themed_room',
            name: 'Themed Room',
            description: 'Choose your adventure! Kingdom, Pirate, Adventure or Friends themed rooms.',
            price: 1100,
            image: 'https://picsum.photos/600/400?random=55',
            aiHint: 'lego pirate hotel room',
            amenities: [
                { icon: BedDouble, text: '1 King, Bunk Beds' },
                { icon: Wind, text: 'Air Conditioned' },
                { icon: Tv, text: '2 TVs' },
                { icon: Users, text: 'Sleeps 5' },
            ],
        },
        {
            id: 'themed_suite',
            name: 'Themed Suite',
            description: 'The ultimate LEGO experience with more space, more LEGO models and more fun!',
            price: 1800,
            image: 'https://picsum.photos/600/400?random=56',
            aiHint: 'lego kingdom hotel suite',
            amenities: [
                { icon: BedDouble, text: '1 King, Bunk Beds' },
                { icon: HandPlatter, text: 'Room Service' },
                { icon: Tv, text: '2 TVs' },
                { icon: Users, text: 'Sleeps 5' },
            ],
        },
    ]
  },
  {
    id: 'trex_glamping',
    name: 'T-REX Glamping',
    description: 'Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!',
    image: 'https://dpruat.prod.acquia-sites.com/sites/default/files/2025-08/Gate.jpg',
    logo: 'https://dpruat.prod.acquia-sites.com/sites/default/files/trex-img.png',
    aiHint: 'dinosaur glamping tent',
    rooms: [
        {
            id: 'glamping_tent',
            name: 'Dino Glamping Tent',
            description: 'A luxury tent with all the modern comforts, set in a prehistoric landscape.',
            price: 950,
            image: 'https://picsum.photos/600/400?random=57',
            aiHint: 'luxury glamping tent interior',
            amenities: [
                { icon: BedDouble, text: '1 King Bed' },
                { icon: Wind, text: 'Air Conditioned' },
                { icon: MountainSnow, text: 'Patio & Views' },
                { icon: Users, text: 'Sleeps 2' },
            ],
        },
    ]
  }
];
