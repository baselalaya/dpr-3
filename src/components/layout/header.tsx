
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Sun, Search } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MegaMenu } from './mega-menu';
import { usePark } from '@/context/park-context';
import { cn } from '@/lib/utils';


export default function Header() {
  const isMobile = useIsMobile();
  const { selectedPark, setSelectedParkById } = usePark();

  const handleLogoClick = () => {
    setSelectedParkById('dpr');
  }

  const getHeaderColors = () => {
    switch (selectedPark.id) {
        case 'legoland':
        case 'legoland_water':
            return {
                bg: 'bg-[#FFD400]',
                text: 'text-black',
                border: 'border-yellow-500',
                logoInvert: false,
            };
        case 'realmadrid':
            return {
                bg: 'bg-white',
                text: 'text-black',
                border: 'border-gray-200',
                logoInvert: false,
            };
        case 'riverland':
             return {
                bg: 'bg-[#CB3332]',
                text: 'text-white',
                border: 'border-red-700',
                logoInvert: true,
            };
        default:
            return {
                bg: 'bg-black',
                text: 'text-white',
                border: 'border-gray-800',
                logoInvert: true,
            };
    }
  }

  const { bg, text, border, logoInvert } = getHeaderColors();
  const isDprOrAll = selectedPark.id === 'dpr' || selectedPark.id === 'all';


  return (
    <header className={cn("sticky top-0 z-50 w-full border-b transition-colors duration-300", bg, text, border)}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2" onClick={handleLogoClick}>
                <Image
                    src={selectedPark.logo}
                    width={180}
                    height={40}
                    alt={selectedPark.name}
                    className={cn((isDprOrAll || logoInvert) && "invert", "transition-all duration-300")}
                />
            </Link>
        </div>
        
        {!isMobile && (
          <div className="flex-1 flex justify-center">
            <MegaMenu />
          </div>
        )}
        
        <div className="hidden md:flex items-center gap-4">
            <div className={cn("flex items-center gap-2 px-3 py-1.5 rounded-full", selectedPark.id === 'realmadrid' ? 'bg-gray-100' : 'bg-black/20' )}>
                <Sun className={cn("h-5 w-5", selectedPark.id === 'legoland' || selectedPark.id === 'legoland_water' ? 'text-orange-500' : 'text-yellow-500')} />
                <span className="font-semibold text-sm">{selectedPark.id === 'realmadrid' ? <span className="text-gray-600">Dubai 35°C</span> : 'Dubai 35°C'}</span>
            </div>
             <Button variant="ghost" size="icon" className={cn("hover:bg-black/10", text)}>
                <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className={cn("hover:bg-black/10", text)}>
                <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className={cn("hover:bg-black/10", text)}>
                العربية
            </Button>
        </div>
      </div>
    </header>
  );
}
