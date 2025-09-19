
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sun, ChevronDown } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MegaMenu } from './mega-menu';
import { usePark } from '@/context/park-context';
import { cn } from '@/lib/utils';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import MobileMenu from './mobile-menu';
import { usePathname } from 'next/navigation';


export default function Header() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const { parks, selectedPark, setSelectedParkById } = usePark();
  const displayParks = parks.filter(p => p.id !== 'dpr');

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
                dropdown: 'bg-white text-black',
            };
        case 'realmadrid':
            return {
                bg: 'bg-white',
                text: 'text-black',
                border: 'border-gray-200',
                dropdown: 'bg-gray-100 text-black',
            };
        case 'riverland':
             return {
                bg: 'bg-[#CB3332]',
                text: 'text-white',
                border: 'border-red-700',
                dropdown: 'bg-black/20 text-white',
            };
        case 'trex-glamping':
            return {
                bg: 'bg-trex',
                text: 'text-white',
                border: 'border-orange-800',
                dropdown: 'bg-black/20 text-white',
            }
        default:
            return {
                bg: 'bg-black',
                text: 'text-white',
                border: 'border-gray-800',
                dropdown: 'bg-black/20 text-white',
            };
    }
  }

  const { bg, text, border, dropdown } = getHeaderColors();

  const showMobileMenu = isMobile && pathname !== '/';


  return (
    <header className={cn("sticky top-0 z-50 w-full border-b transition-colors duration-300", bg, text, border)}>
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2" onClick={handleLogoClick}>
                <Image
                    src={selectedPark.logo}
                    width={200}
                    height={45}
                    alt={selectedPark.name}
                    className="transition-all duration-300"
                />
            </Link>
        </div>
        
        {!isMobile && (
          <div className="flex-1 flex justify-center">
            <MegaMenu />
          </div>
        )}
        
        <div className="hidden md:flex items-center gap-4">
            <Button variant="ghost" className={cn("flex items-center gap-2 px-3 py-1.5 rounded-full hover:bg-black/10", dropdown)}>
                <Sun className={cn("h-5 w-5", selectedPark.id === 'legoland' || selectedPark.id === 'legoland_water' ? 'text-orange-500' : 'text-yellow-500')} />
                <span className="font-semibold text-sm">Dubai 35°C</span>
            </Button>
            
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className={cn("hover:bg-black/10", text)}>
                    Parks Timings
                    <ChevronDown className="h-4 w-4 ml-1" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent className={cn("mt-2", bg, text, border)}>
                <div className='p-2 font-bold'>Choose Park</div>
                 {displayParks.filter(p => p.id !== 'all').map((park) => (
                    <DropdownMenuItem key={park.id} onClick={() => setSelectedParkById(park.id)} className="cursor-pointer">
                      <span>{park.name}</span>
                    </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>

            <Button variant="ghost" className={cn("hover:bg-black/10", text)}>
                العربية
            </Button>
        </div>

        {showMobileMenu && (
          <div className="md:hidden">
            <MobileMenu />
          </div>
        )}
      </div>
    </header>
  );
}
