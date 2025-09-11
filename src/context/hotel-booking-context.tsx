
"use client";

import React, { createContext, useContext, useState, ReactNode, useCallback, useMemo } from 'react';
import { DateRange } from 'react-day-picker';
import { hotels, Hotel, Room } from '@/lib/hotel-data';
import { differenceInDays, isValid, addDays } from 'date-fns';

// In a real app, this would come from a CMS or API
const HOTEL_ADDON_DATA = [
  {
    id: 'breakfast',
    title: 'Breakfast Plan',
    description: 'Start your day right with a delicious breakfast.',
    details: 'Includes a daily breakfast buffet for each guest at the hotel\'s main restaurant. Fuel up for a day of fun!',
    price: 85,
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/lapita-hotel-gallery-5_1.webp',
    aiHint: 'breakfast buffet',
  },
  {
    id: 'half-board',
    title: 'Half Board',
    description: 'Enjoy breakfast and dinner during your stay.',
    details: 'Includes daily breakfast and dinner buffets. A great value option for a hassle-free dining experience.',
    price: 250,
    image: 'https://picsum.photos/600/400?random=13',
    aiHint: 'dinner buffet',
  },
  {
    id: 'full-board',
    title: 'Full Board',
    description: 'All your meals are covered - breakfast, lunch & dinner.',
    details: 'The ultimate convenience. Includes daily breakfast, lunch, and dinner buffets for each guest.',
    price: 400,
    image: 'https://picsum.photos/600/400?random=14',
    aiHint: 'lunch platter',
  },
];


// --- Types ---

type BoardType = 'halfBoard' | 'fullBoard' | 'allInclusive';

interface HotelAddOn {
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

interface SelectedHotelAddOn extends HotelAddOn {
    quantity: number;
}


interface HotelBookingContextType {
    // State
    dates: DateRange | undefined;
    adults: number;
    children: number;
    infants: number;
    rooms: number;
    selectedHotel: Hotel | null;
    selectedRooms: Record<string, SelectedRoom>;
    selectedRoomBoards: Record<string, BoardType>;
    addOns: HotelAddOn[];
    selectedHotelAddOns: Record<string, SelectedHotelAddOn>;
    agreedToTerms: boolean;

    // Derived State
    roomEntries: SelectedRoom[];
    hotelAddOnEntries: SelectedHotelAddOn[];
    numberOfNights: number;
    roomTotal: number;
    hotelAddOnsTotal: number;
    subTotal: number;
    vat: number;
    total: number;
    totalSelectedRooms: number;

    // Actions
    setDates: (dates: DateRange | undefined) => void;
    setAdults: (adults: number) => void;
    setChildren: (children: number) => void;
    setInfants: (infants: number) => void;
    setRooms: (rooms: number) => void;
    selectHotel: (hotelId: string) => void;
    updateRoomQuantity: (roomId: string, quantity: number) => void;
    setSelectedRoomBoard: (roomId: string, boardType: BoardType) => void;
    updateHotelAddOnQuantity: (id: string, quantity: number) => void;
    resetBooking: () => void;
    setAgreedToTerms: (agreed: boolean) => void;
}

// --- Context ---

const HotelBookingContext = createContext<HotelBookingContextType | undefined>(undefined);

// --- Provider ---

export function HotelBookingProvider({ children: componentChildren }: { children: ReactNode }) {
    const [dates, setDates] = useState<DateRange | undefined>({ from: new Date(), to: addDays(new Date(), 1) });
    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);
    const [infants, setInfants] = useState(0);
    const [rooms, setRooms] = useState(1);
    const [selectedHotel, setSelectedHotel] = useState<Hotel | null>(null);
    const [selectedRooms, setSelectedRooms] = useState<Record<string, SelectedRoom>>({});
    const [selectedRoomBoards, setSelectedRoomBoards] = useState<Record<string, BoardType>>({});
    const [selectedHotelAddOns, setSelectedHotelAddOns] = useState<Record<string, SelectedHotelAddOn>>({});
    const [agreedToTerms, setAgreedToTerms] = useState(false);

   
    const selectHotel = useCallback((hotelId: string) => {
        const hotel = hotels.find(h => h.id === hotelId) || null;
        setSelectedHotel(hotel);
        setSelectedRooms({});
        setSelectedRoomBoards({});
        setSelectedHotelAddOns({});
    }, []);

    const updateRoomQuantity = useCallback((roomId: string, quantity: number) => {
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
    }, [selectedHotel]);
    
    const setSelectedRoomBoard = useCallback((roomId: string, boardType: BoardType) => {
        setSelectedRoomBoards(prev => ({
            ...prev,
            [roomId]: boardType
        }));
    }, []);

    const updateHotelAddOnQuantity = useCallback((id: string, quantity: number) => {
        const addOn = HOTEL_ADDON_DATA.find(a => a.id === id);
        if (!addOn) return;

        const newQuantity = Math.max(0, quantity);

        setSelectedHotelAddOns(prev => {
            const newAddOns = { ...prev };
            if (newQuantity > 0) {
                newAddOns[id] = { ...addOn, quantity: newQuantity };
            } else {
                delete newAddOns[id];
            }
            return newAddOns;
        });
    }, []);
    
    // --- Derived state calculations ---
    const roomEntries = useMemo(() => Object.values(selectedRooms), [selectedRooms]);
    const hotelAddOnEntries = useMemo(() => Object.values(selectedHotelAddOns), [selectedHotelAddOns]);


    const numberOfNights = useMemo(() => {
        if (dates?.from && dates?.to && isValid(dates.from) && isValid(dates.to)) {
            const diff = differenceInDays(dates.to, dates.from);
            return Math.max(1, diff); // Ensure at least 1 night
        }
        return 1;
    }, [dates]);

    const totalSelectedRooms = useMemo(() => {
        return roomEntries.reduce((acc, room) => acc + room.quantity, 0);
    }, [roomEntries]);

    const roomTotal = useMemo(() => {
        return roomEntries.reduce((acc, room) => {
            const boardType = selectedRoomBoards[room.id] || 'halfBoard';
            const price = room.boardPrices[boardType];
            return acc + (price * room.quantity);
        }, 0) * numberOfNights;
    }, [roomEntries, numberOfNights, selectedRoomBoards]);
    
    const hotelAddOnsTotal = useMemo(() => {
        return hotelAddOnEntries.reduce((acc, addOn) => {
            return acc + (addOn.price * addOn.quantity);
        }, 0);
    }, [hotelAddOnEntries]);

    const subTotal = useMemo(() => roomTotal + hotelAddOnsTotal, [roomTotal, hotelAddOnsTotal]);
    const vat = useMemo(() => subTotal * 0.05, [subTotal]);
    const total = useMemo(() => subTotal + vat, [subTotal, vat]);


    const resetBooking = useCallback(() => {
        setDates(undefined);
        setAdults(2);
        setChildren(0);
        setInfants(0);
        setRooms(1);
        setSelectedHotel(null);
        setSelectedRooms({});
        setSelectedRoomBoards({});
        setSelectedHotelAddOns({});
        setAgreedToTerms(false);
    }, []);

    const value = {
        dates,
        adults,
        children,
        infants,
        rooms,
        selectedHotel,
        selectedRooms,
        selectedRoomBoards,
        addOns: HOTEL_ADDON_DATA,
        selectedHotelAddOns,
        agreedToTerms,
        roomEntries,
        hotelAddOnEntries,
        numberOfNights,
        roomTotal,
        hotelAddOnsTotal,
        subTotal,
        vat,
        total,
        totalSelectedRooms,
        setDates,
        setAdults,
        setChildren,
        setInfants,
        setRooms,
        selectHotel,
        updateRoomQuantity,
        setSelectedRoomBoard,
        updateHotelAddOnQuantity: updateHotelAddOnQuantity,
        resetBooking,
        setAgreedToTerms,
    };

    return (
        <HotelBookingContext.Provider value={value}>
            {componentChildren}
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
