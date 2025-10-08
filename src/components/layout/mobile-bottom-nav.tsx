
"use client";

import React, { useState } from 'react';
import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, Ticket, Bed, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import Link from 'next/link';
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePark } from "@/context/park-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname, useRouter } from 'next/navigation';
import { hotels as hotelData } from '@/lib/hotel-data';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";


const navLinks = [
  {
    title: 'Parks & Experiences',
    items: [
      { title: 'Motiongate™ Dubai', href: '#' },
      { title: 'Real Madrid World', href: '#' },
      { title: 'LEGOLAND® Dubai', href: '#' },
      { title: 'LEGOLAND® Water Park', href: '#' },
      { isSeparator: true },
      { title: 'Attractions', href: '#' },
      { title: 'Dining', href: '#' },
      { title: 'Shopping', href: '#' },
      { title: 'Events', href: '#' },
      { isSeparator: true },
      { title: 'Annual Pass', href: '#', highlighted: true },
    ]
  },
  {
    title: 'Hotels',
    items: [
        ...hotelData.map(hotel => ({
            title: hotel.name,
            href: `/hotel-info/${hotel.id}`
        })),
        { isSeparator: true },
        { title: 'View all hotels', href: '/hotels', highlighted: true }
    ]
  },
  {
    title: 'Plan Your Visit',
    items: [
      { title: 'Park Hours & Calendar', href: '#' },
      { title: 'Park Maps', href: '#' },
      { title: 'Accommodations', href: '/hotels' },
      { title: 'FAQs', href: '#' },
      { title: 'Contact Us', href: '#' },
    ]
  },
  {
    title: 'More',
    items: [
      { title: 'About Us', href: '#' },
      { title: 'School Trips', href: '#' },
      { title: 'Sponsorship', href: '#' },
    ]
  }
];


export default function MobileBottomNav() {
  const isMobile = useIsMobile();
  const pathname = usePathname();
  const router = useRouter();
  const { parks, selectedPark, setSelectedParkById } = usePark();
  const [isParkSelectorOpen, setParkSelectorOpen] = useState(false);
  const [isHotelSelectorOpen, setHotelSelectorOpen] = useState(false);
  const [isMenuOpen, setMenuOpen] = useState(false);
  
  const displayParks = parks.filter(p => p.id !== 'dpr');
  const allParksOption = parks.find(p => p.id === 'all');
  
  const selectableParks = [
      ...(allParksOption ? [allParksOption] : []),
      ...displayParks.filter(p => p.id !== 'all')
  ];

  const isBookingJourney = pathname.startsWith('/tickets') || 
                           pathname.startsWith('/add-ons') || 
                           pathname.startsWith('/summary') ||
                           pathname.startsWith('/guest-details') || 
                           pathname.startsWith('/hotels') ||
                           pathname.startsWith('/confirmation');

  const isLinkActive = (href: string) => {
    if (href === '/tickets') return pathname.startsWith('/tickets') || pathname.startsWith('/add-ons') || pathname.startsWith('/summary') || pathname.startsWith('/guest-details');
    if (href === '/hotels') return pathname.startsWith('/hotels');
    return pathname === href;
  }
  
  const handleParkSelection = (parkId: string) => {
    setSelectedParkById(parkId);
    setParkSelectorOpen(false);
    router.push('/tickets');
  }

  const handleHotelSelection = (hotelId: string) => {
    setHotelSelectorOpen(false);
    router.push(`/hotel-info/${hotelId}`);
  }

  const isParkSelected = (parkId: string) => {
      if (selectedPark.id === 'dpr' && parkId === 'all') return true;
      return selectedPark.id === parkId;
  }

  if (!isMobile || isBookingJourney) {
    return null;
  }

  return (
    <>
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 h-16">
        <div className="grid h-full max-w-lg grid-cols-3 mx-auto font-medium bg-black/80 backdrop-blur-lg rounded-full border border-white/20 shadow-2xl">
            
            <Sheet open={isParkSelectorOpen} onOpenChange={setParkSelectorOpen}>
                <SheetTrigger asChild>
                    <button type="button" className={cn("inline-flex flex-col items-center justify-center px-5 group rounded-l-full", isLinkActive('/tickets') ? 'text-primary' : 'text-white/80 hover:text-white')}>
                        <Ticket className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold">Parks</span>
                    </button>
                </SheetTrigger>
                <SheetContent side="bottom" className="w-full p-0 bg-black text-white border-gray-800 rounded-t-lg">
                    <SheetHeader className="p-4 border-b border-gray-800 text-left">
                        <SheetTitle className="text-white text-lg font-headline">Choose your Experience</SheetTitle>
                    </SheetHeader>
                    <div className="p-4">
                       <div className="grid grid-cols-2 gap-2">
                         {selectableParks.map((park) => (
                            <div
                                key={park.id}
                                className={cn(
                                "flex flex-col items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group h-full p-2",
                                isParkSelected(park.id) ? "bg-white ring-2 ring-primary text-black" : "bg-white/70 hover:bg-white/90"
                                )}
                                onClick={() => handleParkSelection(park.id)}
                            >
                                 <Image
                                    src={park.logoColor}
                                    alt={park.name}
                                    width={120}
                                    height={60}
                                    className="h-20 w-auto object-contain"
                                />
                            </div>
                        ))}
                     </div>
                    </div>
                </SheetContent>
            </Sheet>
            
            <Sheet open={isHotelSelectorOpen} onOpenChange={setHotelSelectorOpen}>
                <SheetTrigger asChild>
                     <button type="button" className={cn("inline-flex flex-col items-center justify-center px-5 group", isLinkActive('/hotels') ? 'text-primary' : 'text-white/80 hover:text-white')}>
                        <Bed className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold">Hotels</span>
                    </button>
                </SheetTrigger>
                 <SheetContent side="bottom" className="w-full p-0 bg-black text-white border-gray-800 rounded-t-lg">
                    <SheetHeader className="p-4 border-b border-gray-800 text-left">
                        <SheetTitle className="text-white text-lg font-headline">Choose your Hotel</SheetTitle>
                    </SheetHeader>
                    <div className="p-4">
                       <div className="grid grid-cols-1 gap-3">
                         {hotelData.map((hotel) => (
                            <div
                                key={hotel.id}
                                className="flex items-center gap-4 rounded-lg transition-all duration-200 cursor-pointer group p-2 bg-white/5 hover:bg-white/20"
                                onClick={() => handleHotelSelection(hotel.id)}
                            >
                                 <Image
                                    src={hotel.image}
                                    alt={hotel.name}
                                    width={120}
                                    height={80}
                                    className="h-20 w-28 object-cover rounded-md"
                                    data-ai-hint={hotel.aiHint}
                                 />
                                 <div className="flex-1">
                                    <h4 className="font-headline text-base font-bold text-white">{hotel.name}</h4>
                                    <p className="text-xs text-gray-400 line-clamp-2">{hotel.description}</p>
                                 </div>
                            </div>
                        ))}
                     </div>
                    </div>
                </SheetContent>
            </Sheet>
            
            <Sheet open={isMenuOpen} onOpenChange={setMenuOpen}>
                <SheetTrigger asChild>
                    <button type="button" className="inline-flex flex-col items-center justify-center px-5 text-white/80 hover:text-white group rounded-r-full">
                        <Menu className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold">More</span>
                    </button>
                </SheetTrigger>
                <SheetContent side="bottom" className="w-full h-[90vh] p-0 bg-black text-white border-gray-800 rounded-t-lg flex flex-col">
                    <SheetHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
                         <Link href="/" onClick={() => setMenuOpen(false)}>
                            <Image
                                src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                                width={150}
                                height={30}
                                alt="Dubai Parks and Resorts"
                                className="filter-white"
                            />
                        </Link>
                         <SheetTitle className="sr-only">Main Menu</SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="flex-grow">
                        <div className="p-4">
                           <Accordion type="multiple" className="w-full" defaultValue={['item-0', 'item-1']}>
                            {navLinks.map((link, index) => (
                                <div key={link.title}>
                                {link.items ? (
                                     <AccordionItem value={`item-${index}`} className="border-b-white/10">
                                        <AccordionTrigger className="font-headline text-lg text-white hover:no-underline">{link.title}</AccordionTrigger>
                                        <AccordionContent>
                                            <div className="flex flex-col gap-1 pt-2">
                                                {link.items.map(item => (
                                                    item.isSeparator ? <Separator key={Math.random()} className="my-2 bg-gray-700" /> :
                                                    <Link 
                                                        key={item.title} 
                                                        href={item.href || '#'} 
                                                        onClick={() => setMenuOpen(false)} 
                                                        className={cn(
                                                            "text-gray-300 hover:text-white text-base py-2 px-3 rounded-md",
                                                            item.highlighted && "bg-primary text-primary-foreground font-bold"
                                                        )}
                                                    >
                                                        {item.title}
                                                    </Link>
                                                ))}
                                            </div>
                                        </AccordionContent>
                                    </AccordionItem>
                                ) : (
                                    <Link 
                                        href={link.href!} 
                                        onClick={() => setMenuOpen(false)} 
                                        className="block font-headline text-lg py-4 text-white hover:text-primary border-b border-b-white/10"
                                    >
                                        {link.title}
                                    </Link>
                                )}
                                </div>
                            ))}
                            </Accordion>
                        </div>
                    </ScrollArea>
                </SheetContent>
            </Sheet>
        </div>
    </div>
     <style jsx>{`
        .filter-white {
            filter: brightness(0) invert(1);
        }
      `}</style>
    </>
  );
}
