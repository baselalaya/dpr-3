
"use client";

import React, { createContext, useContext, useState, ReactNode } from 'react';

// --- Data ---
const PARKS_DATA = [
   {
    id: "dpr",
    name: "Dubai Parks and Resorts",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg",
  },
  {
    id: "all",
    name: "All Parks",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg",
  },
  {
    id: "motiongate",
    name: "Motiongate™ Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/motiongate.png",
  },
  {
    id: "realmadrid",
    name: "Real Madrid World",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/realmadrid_0.svg",
  },
  {
    id: "legoland",
    name: "LEGOLAND® Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-dubai-park_0.svg",
  },
  {
    id: "legoland_water",
    name: "LEGOLAND® Water Park",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-water-park_5.svg",
  },
    {
    id: "neongalaxy",
    name: "Neon Galaxy",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/neon-gallaxy.svg",
  },
    {
    id: "riverland",
    name: "Riverland™ Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/riverland-logo.svg",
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
