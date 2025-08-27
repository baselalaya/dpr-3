
"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback } from 'react';
import { DateRange } from 'react-day-picker';
import { hotels, Hotel, Room } from '@/lib/hotel-data';

// --- Types ---

interface SelectedRoom extends Room {
    quantity: number;
}

interface HotelBookingContextType {
    // State
    dates: DateRange | undefined;
    guests: number;
    rooms: number;
    selectedHotel: Hotel | null;
    selectedRooms: Record<string, SelectedRoom>;

    // Actions
    setDates: (dates: DateRange | undefined) => void;
    setGuests: (guests: number) => void;
    setRooms: (rooms: number) => void;
    selectHotel: (hotelId: string) => void;
    updateRoomQuantity: (roomId: string, quantity: number) => void;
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
   
    const selectHotelAction = useCallback((hotelId: string) => {
        const hotel = hotels.find(h => h.id === hotelId) || null;
        setSelectedHotel(hotel);
    }, []);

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

    const resetBooking = () => {
        setDates(undefined);
        setGuests(2);
        setRooms(1);
        setSelectedHotel(null);
        setSelectedRooms({});
    };

    const value = {
        dates,
        guests,
        rooms,
        selectedHotel,
        selectedRooms,
        setDates,
        setGuests,
        setRooms,
        selectHotel: selectHotelAction,
        updateRoomQuantity,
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
