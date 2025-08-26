
"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

// --- Data (In a real app, this would come from a CMS or API) ---

const TICKET_DATA = [
  {
    id: '1_day_1_park',
    title: '1-Day, 1-Park Pass',
    description: 'Choose one park and enjoy a full day of fun.',
    price: 299,
    features: ['Access to one park of your choice', 'All rides and attractions included', 'Free for children under 3'],
    popular: true,
  },
  {
    id: '1_day_2_parks',
    title: '1-Day, 2-Park Pass',
    description: 'Double the fun! Visit two parks in one day.',
    price: 399,
    features: ['Access to two parks of your choice', 'Hop between parks on the same day', 'Best value for a full day'],
    popular: false,
  },
  {
    id: '1_day_all_parks',
    title: '1-Day, All-Parks Pass',
    description: 'The ultimate experience! Access all our theme parks.',
    price: 499,
    features: ['Access to all theme parks', 'MOTIONGATE™, Real Madrid World & LEGOLAND®', 'Excludes LEGOLAND® Water Park'],
    popular: false,
  },
];

const ADDON_DATA = [
  {
    id: 'qfast',
    title: 'Q-Fast',
    description: 'Skip the regular queues on your favorite rides!',
    details: 'This pass is valid at MOTIONGATE™ Dubai, LEGOLAND® Dubai and Real Madrid World. Not valid at LEGOLAND® Water Park.',
    price: 150,
    image: 'https://picsum.photos/id/10/200/150',
    aiHint: 'fast roller coaster',
  },
  {
    id: 'meal_voucher',
    title: 'Meal Voucher',
    description: 'Enjoy a meal at selected restaurants.',
    details: 'Choose from a variety of cuisines across the parks. See list of participating outlets upon arrival.',
    price: 50,
    image: 'https://picsum.photos/id/23/200/150',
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
    selectedTicket: Ticket | null;
    adults: number;
    children: number;
    selectedAddOns: Record<string, SelectedAddOn>;

    // Derived State
    ticketTotal: number;
    addOnsTotal: number;
    subTotal: number;
    vat: number;
    total: number;

    // Actions
    setSelectedTicket: (ticket: Ticket | null) => void;
    setGuests: (adults: number, children: number) => void;
    updateAddOnQuantity: (id: string, quantity: number) => void;
    resetBooking: () => void;
}

// --- Context ---

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// --- Provider ---

export function BookingProvider({ children: providerChildren }: { children: ReactNode }) {
    const [selectedTicket, setSelectedTicket] = useState<Ticket | null>(null);
    const [adults, setAdults] = useState(1);
    const [children, setChildren] = useState(0);
    const [selectedAddOns, setSelectedAddOns] = useState<Record<string, SelectedAddOn>>({});

    // --- Derived state calculations ---
    const ticketTotal = selectedTicket ? selectedTicket.price * (adults + children) : 0;
    
    const addOnsTotal = Object.values(selectedAddOns).reduce((acc, addOn) => {
        return acc + (addOn.price * addOn.quantity);
    }, 0);

    const subTotal = ticketTotal + addOnsTotal;
    const vat = subTotal * 0.05;
    const total = subTotal + vat;

    // --- Actions ---

    const setGuests = (newAdults: number, newChildren: number) => {
        setAdults(Math.max(1, newAdults));
        setChildren(Math.max(0, newChildren));
    };

    const updateAddOnQuantity = (id: string, quantity: number) => {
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
    };

    const resetBooking = () => {
        setSelectedTicket(null);
        setAdults(1);
        setChildren(0);
        setSelectedAddOns({});
    };


    const value = {
        tickets: TICKET_DATA,
        addOns: ADDON_DATA,
        selectedTicket,
        adults,
        children,
        selectedAddOns,
        ticketTotal,
        addOnsTotal,
        subTotal,
        vat,
        total,
        setSelectedTicket,
        setGuests,
        updateAddOnQuantity,
        resetBooking,
    };

    return (
        <BookingContext.Provider value={value}>
            {providerChildren}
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
