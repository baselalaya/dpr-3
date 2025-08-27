
"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { hotels, Hotel, Room } from '@/lib/hotel-data';
import { differenceInDays, isValid } from 'date-fns';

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
        if (hotel?.id !== selectedHotel?.id) {
            setSelectedHotel(hotel);
            setSelectedRooms({}); // Reset rooms when hotel changes
        }
    }, [selectedHotel]);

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
    
    const addOnsTotal = 0; // Placeholder for future implementation

    const subTotal = roomTotal + addOnsTotal;
    const vat = subTotal * 0.05;
    const total = subTotal + vat;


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
