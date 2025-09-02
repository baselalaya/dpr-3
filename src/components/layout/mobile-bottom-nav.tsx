
"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { Menu, Ticket, Bed } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import Link from 'next/link';
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePark } from "@/context/park-context";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { usePathname } from 'next/navigation';

const navLinks = [
  {
    title: 'Tickets & Passes',
    href: '/tickets',
  },
   {
    title: 'Hotels',
    href: '/hotels',
  },
  {
    title: 'Parks & Experiences',
    items: [
      { title: 'Motiongate™ Dubai', href: '#' },
      { title: 'Real Madrid World', href: '#' },
      { title: 'LEGOLAND® Dubai', href: '#' },
      { title: 'LEGOLAND® Water Park', href: '#' },
    ],
  },
  {
    title: 'Plan Your Visit',
    items: [
      { title: 'Opening Hours', href: '#' },
      { title: 'Getting Here', href: '#' },
      { title: 'Park Map', href: '#' },
    ],
  },
];


export default function MobileBottomNav() {
  const isMobile = useIsMobile();
  const pathname = usePathname();

  const isBookingJourney = pathname.startsWith('/tickets') || 
                           pathname.startsWith('/add-ons') || 
                           pathname.startsWith('/guest-details') || 
                           pathname.startsWith('/hotels') ||
                           pathname.startsWith('/confirmation');

  const isLinkActive = (href: string) => {
    // Handle the special case for the root path of tickets and hotels
    if (href === '/tickets') return pathname.startsWith('/tickets') || pathname.startsWith('/add-ons') || pathname.startsWith('/guest-details');
    if (href === '/hotels') return pathname.startsWith('/hotels');
    return pathname === href;
  }

  if (!isMobile || isBookingJourney) {
    return null;
  }

  return (
    <>
    <div className="md:hidden fixed bottom-4 left-4 right-4 z-50 h-16">
        <div className="grid h-full max-w-lg grid-cols-3 mx-auto font-medium bg-black/80 backdrop-blur-lg rounded-full border border-white/20 shadow-2xl">

            <Link href="/tickets" className={cn("inline-flex flex-col items-center justify-center px-5 group rounded-l-full", isLinkActive('/tickets') ? 'text-primary' : 'text-white/80 hover:text-white')}>
                <Ticket className="w-5 h-5 mb-1" />
                <span className="text-xs font-bold">Parks</span>
            </Link>
            
            <Link href="/hotels" className={cn("inline-flex flex-col items-center justify-center px-5 group", isLinkActive('/hotels') ? 'text-primary' : 'text-white/80 hover:text-white')}>
                <Bed className="w-5 h-5 mb-1" />
                <span className="text-xs font-bold">Hotels</span>
            </Link>
            
            <Sheet>
                <SheetTrigger asChild>
                    <button type="button" className="inline-flex flex-col items-center justify-center px-5 text-white/80 hover:text-white group rounded-r-full">
                        <Menu className="w-5 h-5 mb-1" />
                        <span className="text-xs font-bold">More</span>
                    </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-full max-w-sm p-0 bg-black text-white border-gray-800">
                    <SheetHeader className="p-6 pb-4 border-b border-gray-800">
                         <Link href="/" className="mb-4 block">
                            <Image
                                src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                                width={180}
                                height={40}
                                alt="Dubai Parks and Resorts"
                                className="filter-white"
                            />
                        </Link>
                        <SheetTitle className="sr-only">Main Menu</SheetTitle>
                    </SheetHeader>
                    <ScrollArea className="h-[calc(100%-80px)]">
                    <div className="p-6">
                        <nav className="flex flex-col gap-4">
                        {navLinks.map((link) => (
                            <div key={link.title}>
                                
                                {link.items ? (
                                    <>
                                    <h3 className="font-headline text-lg mb-2 text-white">{link.title}</h3>
                                    <div className="flex flex-col gap-2 pl-2 border-l border-gray-700">
                                        {link.items.map(item => (
                                            <Link key={item.title} href={item.href} className="text-gray-400 hover:text-white py-1">{item.title}</Link>
                                        ))}
                                    </div>
                                    </>
                                ) : (
                                    <Link href={link.href!} className="font-headline text-lg mb-2 text-white hover:text-primary">{link.title}</Link>
                                )}
                            </div>
                        ))}
                        </nav>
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
