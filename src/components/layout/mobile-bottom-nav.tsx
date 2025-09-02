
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

  if (!isMobile) {
    return null;
  }

  return (
    <>
    <div className="md:hidden fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-t-muted">
      <div className="grid h-full max-w-lg grid-cols-3 mx-auto font-medium">

        <Link href="/tickets" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
            <Ticket className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
            <span className="text-sm text-muted-foreground group-hover:text-primary">Parks</span>
        </Link>
        
        <Link href="/hotels" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
            <Bed className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
            <span className="text-sm text-muted-foreground group-hover:text-primary">Hotels</span>
        </Link>
        
        <Sheet>
            <SheetTrigger asChild>
                <button type="button" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
                    <Menu className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
                    <span className="text-sm text-muted-foreground group-hover:text-primary">More</span>
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm p-0 bg-black text-white border-gray-800">
                <SheetHeader className="p-6 pb-0 border-b border-gray-800">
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
