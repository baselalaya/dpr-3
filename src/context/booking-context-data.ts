
"use client";

// --- Data (In a real app, this would come from a CMS or API) ---

export const TICKET_DATA = [
  {
    id: '2_parks_1_offer',
    title: '2 Parks for 1 - Offer',
    description: 'From 1 July 2025, choose any 2 parks at Dubai Parks and Resorts- (MOTIONGATE™...).',
    price: 330.00,
    features: ['Thrill Rides', 'Outdoor Rides'],
    popular: true,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/motiongate-homepage-thumbnail_0.webp',
    aiHint: 'theme park fun',
    tag: null,
  },
  {
    id: 'perplex_city',
    title: 'Perplex City - Admission Ticket',
    description: 'Step into 8 immersive rooms filled with light, sound, and storytelling. Explore...',
    price: 70.00,
    features: ['Interactive Experience', 'Instagrammable'],
    popular: false,
    image: '/images/Family Pass + Product Image-dated.webp',
    aiHint: 'interactive museum',
    tag: null,
  },
  {
    id: 'legoland_1_day',
    title: 'LEGOLAND® Dubai - One Day Ticket',
    description: 'The only LEGOLAND® theme park in the region!',
    price: 330.00,
    features: ['Family Rides', 'Indoor Rides'],
    popular: false,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolanddubai.webp',
    aiHint: 'lego world',
    tag: null,
  },
  {
    id: 'legoland_two_park',
    title: 'LEGOLAND® Dubai and LEGOLAND® Water Park - One Day Access',
    description: 'Experience a full day of fun at the only LEGOLAND® Resort in the region!',
    price: 395.00,
    features: ['Family Rides', 'Water Rides'],
    popular: false,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolandwaterpark.webp',
    aiHint: 'water park kids',
    tag: 'Two Parks',
  },
];


export const ADDON_DATA = [
  {
    id: 'qfast',
    title: 'Q-Fast',
    description: 'Skip the regular queues on your favorite rides!',
    details: 'This pass is valid at MOTIONGATE™ Dubai, LEGOLAND® Dubai and Real Madrid World. Not valid at LEGOLAND® Water Park.',
    price: 150,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-qfast-addon.webp',
    aiHint: 'fast roller coaster',
  },
  {
    id: 'meal_voucher',
    title: 'Meal Voucher',
    description: 'Enjoy a meal at selected restaurants.',
    details: 'Choose from a variety of cuisines across the parks. See list of participating outlets upon arrival.',
    price: 50,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-09/RMW24_072_AddOnMeal__366x215px-03.webp',
    aiHint: 'restaurant buffet',
  },
];


// --- Types ---

export interface Ticket {
    id: string;
    title: string;
    description: string;
    price: number;
    features: string[];
    popular: boolean;
    image: string;
    aiHint: string;
    tag: string | null;
}

export interface SelectedTicket extends Ticket {
    quantity: number;
}

export interface AddOn {
    id: string;
    title: string;
    description: string;
    details: string;
    price: number;
    image: string;
    aiHint: string;
}

export interface SelectedAddOn extends AddOn {
    quantity: number;
}
