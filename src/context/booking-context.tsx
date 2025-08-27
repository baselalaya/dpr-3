
"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';

// --- Data (In a real app, this would come from a CMS or API) ---

const TICKET_DATA = [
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
    image: 'https://picsum.photos/600/400?random=11',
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
    tag: 'Two Park',
  },
];


const ADDON_DATA = [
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

interface Ticket {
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

interface SelectedTicket extends Ticket {
    quantity: number;
}

interface AddOn {
    id: string;
    title: string;
    description: string;
    details: string;
    price: number;
    image: string;
    aiHint: string;
}

interface SelectedAddOn extends AddOn {
    quantity: number;
}

interface BookingContextType {
    // State
    tickets: Ticket[];
    addOns: AddOn[];
    selectedTickets: Record<string, SelectedTicket>;
    selectedAddOns: Record<string, SelectedAddOn>;
    showHotelPrompt: boolean;

    // Derived State
    ticketTotal: number;
    addOnsTotal: number;
    subTotal: number;
    vat: number;
    total: number;
    totalGuests: number;

    // Actions
    updateTicketQuantity: (id: string, quantity: number) => void;
    updateAddOnQuantity: (id: string, quantity: number) => void;
    setShowHotelPrompt: (show: boolean) => void;
    resetBooking: () => void;
}

// --- Context ---

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// --- Provider ---

export function BookingProvider({ children }: { children: ReactNode }) {
    const [selectedTickets, setSelectedTickets] = useState<Record<string, SelectedTicket>>({});
    const [selectedAddOns, setSelectedAddOns] = useState<Record<string, SelectedAddOn>>({});
    const [showHotelPrompt, setShowHotelPrompt] = useState(false);

    // --- Derived state calculations ---
    const ticketTotal = Object.values(selectedTickets).reduce((acc, ticket) => {
        return acc + (ticket.price * ticket.quantity);
    }, 0);
    
    const addOnsTotal = Object.values(selectedAddOns).reduce((acc, addOn) => {
        return acc + (addOn.price * addOn.quantity);
    }, 0);

    const totalGuests = Object.values(selectedTickets).reduce((acc, ticket) => {
        return acc + ticket.quantity;
    }, 0);

    const subTotal = ticketTotal + addOnsTotal;
    const vat = subTotal * 0.05;
    const total = subTotal + vat;

    // --- Actions ---
    const updateTicketQuantity = useCallback((id: string, quantity: number) => {
        const ticket = TICKET_DATA.find(t => t.id === id);
        if (!ticket) return;

        const newQuantity = Math.max(0, quantity);

        setSelectedTickets(prev => {
            const newTickets = { ...prev };
            if (newQuantity > 0) {
                newTickets[id] = { ...ticket, quantity: newQuantity };
            } else {
                delete newTickets[id];
            }
            return newTickets;
        });
    }, []);

    const updateAddOnQuantity = useCallback((id: string, quantity: number) => {
        const addOn = ADDON_DATA.find(a => a.id === id);
        if (!addOn) return;

        const newQuantity = Math.max(0, quantity);

        setSelectedAddOns(prev => {
            const newAddOns = { ...prev };
            if (newQuantity > 0) {
                newAddOns[id] = { ...addOn, quantity: newQuantity };
            } else {
                delete newAddOns[id];
            }
            return newAddOns;
        });
    }, []);

    const resetBooking = useCallback(() => {
        setSelectedTickets({});
        setSelectedAddOns({});
        setShowHotelPrompt(false);
    }, []);


    const value = useMemo(() => ({
        tickets: TICKET_DATA,
        addOns: ADDON_DATA,
        selectedTickets,
        selectedAddOns,
        showHotelPrompt,
        ticketTotal,
        addOnsTotal,
        subTotal,
        vat,
        total,
        totalGuests,
        updateTicketQuantity,
        updateAddOnQuantity,
        setShowHotelPrompt,
        resetBooking,
    }), [
        selectedTickets,
        selectedAddOns,
        showHotelPrompt,
        ticketTotal,
        addOnsTotal,
        subTotal,
        vat,
        total,
        totalGuests,
        updateTicketQuantity,
        updateAddOnQuantity,
        resetBooking
    ]);

    return (
        <BookingContext.Provider value={value}>
            {children}
        </BookingContext.Provider>
    );
}

// --- Hook ---

export function useBooking() {
    const context = useContext(BookingContext);
    if (context === undefined) {
        throw new Error('useBooking must be used within a BookingProvider');
    }
    return context;
}
