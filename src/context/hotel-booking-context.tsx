
"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo, useEffect } from 'react';
import { DateRange } from 'react-day-picker';
import { hotels, Hotel, Room } from '@/lib/hotel-data';
import { differenceInDays, isValid } from 'date-fns';

// In a real app, this would come from a CMS or API
const ADDON_DATA = [
  {
    id: 'qfast-hotel',
    title: 'Q-Fast (Park Access)',
    description: 'Skip the regular queues on your favorite rides at the theme parks!',
    details: 'This pass is valid at MOTIONGATE™ Dubai, LEGOLAND® Dubai and Real Madrid World. Not valid at LEGOLAND® Water Park.',
    price: 150,
    image: 'https://picsum.photos/id/10/200/150',
    aiHint: 'fast roller coaster',
  },
  {
    id: 'breakfast-buffet',
    title: 'Breakfast Buffet',
    description: 'Add a delicious breakfast buffet for each guest.',
    details: 'Valid for one breakfast session per guest at the hotel\'s main restaurant. Times may vary.',
    price: 85,
    image: 'https://picsum.photos/id/23/200/150',
    aiHint: 'restaurant buffet',
  },
];


// --- Types ---

interface AddOn {
    id: string;
    title: string;
    description: string;
    details: string;
    price: number;
    image: string;
    aiHint: string;
}

interface SelectedRoom extends Room {
    quantity: number;
}

interface SelectedAddOn extends AddOn {
    quantity: number;
}

interface HotelBookingContextType {
    // State
    dates: DateRange | undefined;
    guests: number;
    rooms: number;
    selectedHotel: Hotel | null;
    selectedRooms: Record<string, SelectedRoom>;
    addOns: AddOn[];
    selectedAddOns: Record<string, SelectedAddOn>;

    // Derived State
    numberOfNights: number;
    roomTotal: number;
    addOnsTotal: number;
    subTotal: number;
    vat: number;
    total: number;
    totalSelectedRooms: number;

    // Actions
    setDates: (dates: DateRange | undefined) => void;
    setGuests: (guests: number) => void;
    setRooms: (rooms: number) => void;
    selectHotel: (hotelId: string) => void;
    updateRoomQuantity: (roomId: string, quantity: number) => void;
    updateAddOnQuantity: (id: string, quantity: number) => void;
    resetBooking: () => void;
}

// --- Context ---

const HotelBookingContext = createContext<HotelBookingContextType | undefined>(undefined);

// --- Provider ---

export function HotelBookingProvider({ children }: { children: ReactNode }) {
    const [dates, setDates] = useState<DateRange | undefined>(undefined);
    const [guests, setGuests] = useState(2);
    const [rooms, setRooms] = useState(1);
    const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
    const [selectedRooms, setSelectedRooms] = useState<Record<string, SelectedRoom>>({});
    const [selectedAddOns, setSelectedAddOns] = useState<Record<string, SelectedAddOn>>({});
   
    const selectHotel = useCallback((hotelId: string) => {
        const hotel = hotels.find(h => h.id === hotelId) || null;
        
        // This check prevents unnecessary re-renders if the same hotel is selected again.
        setSelectedHotel(prevSelectedHotel => {
            if (prevSelectedHotel?.id !== hotel?.id) {
                setSelectedRooms({});
                setSelectedAddOns({});
                return hotel;
            }
            return prevSelectedHotel;
        });
    }, []); // No dependencies needed here, this makes the function stable.

    const updateRoomQuantity = (roomId: string, quantity: number) => {
        if (!selectedHotel) return;

        const room = selectedHotel.rooms.find(r => r.id === roomId);
        if (!room) return;
        
        const newQuantity = Math.max(0, quantity);

        setSelectedRooms(prev => {
            const newRooms = { ...prev };
            if (newQuantity > 0) {
                newRooms[roomId] = { ...room, quantity: newQuantity };
            } else {
                delete newRooms[roomId];
            }
            return newRooms;
        });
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
    
    // --- Derived state calculations ---
    const numberOfNights = useMemo(() => {
        if (dates?.from && dates?.to && isValid(dates.from) && isValid(dates.to)) {
            const diff = differenceInDays(dates.to, dates.from);
            return Math.max(1, diff); // Ensure at least 1 night
        }
        return 1;
    }, [dates]);

    const totalSelectedRooms = useMemo(() => {
        return Object.values(selectedRooms).reduce((acc, room) => acc + room.quantity, 0);
    }, [selectedRooms]);

    const roomTotal = useMemo(() => {
        return Object.values(selectedRooms).reduce((acc, room) => {
            return acc + (room.price * room.quantity);
        }, 0) * numberOfNights;
    }, [selectedRooms, numberOfNights]);
    
    const addOnsTotal = Object.values(selectedAddOns).reduce((acc, addOn) => {
        // Some add-ons might be per night, some per stay. This logic assumes per stay.
        return acc + (addOn.price * addOn.quantity);
    }, 0);

    const subTotal = roomTotal + addOnsTotal;
    const vat = subTotal * 0.05;
    const total = subTotal + vat;


    const resetBooking = () => {
        setDates(undefined);
        setGuests(2);
        setRooms(1);
        setSelectedHotel(null);
        setSelectedRooms({});
        setSelectedAddOns({});
    };

    const value = {
        dates,
        guests,
        rooms,
        selectedHotel,
        selectedRooms,
        addOns: ADDON_DATA,
        selectedAddOns,
        numberOfNights,
        roomTotal,
        addOnsTotal,
        subTotal,
        vat,
        total,
        totalSelectedRooms,
        setDates,
        setGuests,
        setRooms,
        selectHotel,
        updateRoomQuantity,
        updateAddOnQuantity,
        resetBooking,
    };

    return (
        <HotelBookingContext.Provider value={value}>
            {children}
        </HotelBookingContext.Provider>
    );
}

// --- Hook ---

export function useHotelBooking() {
    const context = useContext(HotelBookingContext);
    if (context === undefined) {
        throw new Error('useHotelBooking must be used within a HotelBookingProvider');
    }
    return context;
}
