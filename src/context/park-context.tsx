
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- Data ---
const PARKS_DATA = [
   {
    id: "dpr",
    name: "Dubai Parks and Resorts",
    logo: "/images/dpr_logo_white.svg",
  },
  {
    id: "all",
    name: "All Parks",
    logo: "/images/dpr_logo_white.svg",
  },
  {
    id: "motiongate",
    name: "Motiongate™ Dubai",
    logo: "/images/motiongate_logo_white.svg",
  },
  {
    id: "realmadrid",
    name: "Real Madrid World",
    logo: "/images/realmadrid_logo_color.svg",
  },
  {
    id: "legoland",
    name: "LEGOLAND® Dubai",
    logo: "/images/legoland_logo_white.svg",
  },
  {
    id: "legoland_water",
    name: "LEGOLAND® Water Park",
    logo: "/images/legoland_waterpark_logo_white.svg",
  },
    {
    id: "neongalaxy",
    name: "Neon Galaxy",
    logo: "/images/neongalaxy_logo_white.svg",
  },
    {
    id: "riverland",
    name: "Riverland™ Dubai",
    logo: "/images/riverland_logo_white.svg",
  },
];

interface Park {
    id: string;
    name: string;
    logo: string;
}

interface ParkContextType {
    parks: Park[];
    selectedPark: Park;
    setSelectedParkById: (id: string) => void;
}

const ParkContext = createContext<ParkContextType | undefined>(undefined);

export function ParkProvider({ children }: { children: ReactNode }) {
    const [selectedParkId, setSelectedParkId] = useState<string>('dpr');

    const setSelectedParkById = (id: string) => {
        // If 'all' is selected, we want to show the main DPR logo.
        if (id === 'all') {
            setSelectedParkId('dpr');
        } else {
            setSelectedParkId(id);
        }
    };

    const selectedPark = PARKS_DATA.find(p => p.id === selectedParkId) || PARKS_DATA[0];

    const value = {
        parks: PARKS_DATA,
        selectedPark,
        setSelectedParkById,
    };

    return (
        <ParkContext.Provider value={value}>
            {children}
        </ParkContext.Provider>
    );
}

export function usePark() {
    const context = useContext(ParkContext);
    if (context === undefined) {
        throw new Error('usePark must be used within a ParkProvider');
    }
    return context;
}
