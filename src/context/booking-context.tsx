
"use client";

import React, { createContext, useContext, useState, ReactNode, useMemo, useCallback } from 'react';
import { TICKET_DATA, ADDON_DATA, Ticket, AddOn, SelectedTicket, SelectedAddOn } from './booking-context-data';


// --- Types ---

interface BookingContextType {
    // State
    tickets: Ticket[];
    addOns: AddOn[];
    selectedTickets: Record<string, SelectedTicket>;
    selectedAddOns: Record<string, SelectedAddOn>;
    showHotelPrompt: boolean;
    agreedToTerms: boolean;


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
    resetBooking: () => void;
    setShowHotelPrompt: (show: boolean) => void;
    setAgreedToTerms: (agreed: boolean) => void;
}

// --- Context ---

const BookingContext = createContext<BookingContextType | undefined>(undefined);

// --- Provider ---

export function BookingProvider({ children }: { children: ReactNode }) {
    const [selectedTickets, setSelectedTickets] = useState<Record<string, SelectedTicket>>({});
    const [selectedAddOns, setSelectedAddOns] = useState<Record<string, SelectedAddOn>>({});
    const [showHotelPrompt, setShowHotelPrompt] = useState(false);
    const [agreedToTerms, setAgreedToTerms] = useState(false);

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
        setAgreedToTerms(false);
    }, []);


    const value = useMemo(() => ({
        tickets: TICKET_DATA,
        addOns: ADDON_DATA,
        selectedTickets,
        selectedAddOns,
        showHotelPrompt,
        agreedToTerms,
        ticketTotal,
        addOnsTotal,
        subTotal,
        vat,
        total,
        totalGuests,
        updateTicketQuantity,
        updateAddOnQuantity,
        resetBooking,
        setShowHotelPrompt,
        setAgreedToTerms,
    }), [
        selectedTickets,
        selectedAddOns,
        showHotelPrompt,
        agreedToTerms,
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
