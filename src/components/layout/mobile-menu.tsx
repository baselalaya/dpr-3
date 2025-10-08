
"use client";

import React, { useState } from 'react';
import { Menu, X } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger, SheetHeader, SheetTitle, SheetClose } from "@/components/ui/sheet";
import Link from 'next/link';
import Image from "next/image";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { hotels as hotelData } from '@/lib/hotel-data';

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

export default function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <Sheet open={isOpen} onOpenChange={setIsOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <Menu className="h-6 w-6" />
            <span className="sr-only">Open menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="right" className="w-full max-w-sm p-0 bg-black text-white border-l-gray-800 flex flex-col">
          <SheetHeader className="p-4 border-b border-gray-800 flex flex-row items-center justify-between">
            <Link href="/" onClick={() => setIsOpen(false)}>
              <Image
                src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                width={150}
                height={30}
                alt="Dubai Parks and Resorts"
                className="filter-white"
              />
            </Link>
            <SheetTitle className="sr-only">Main Menu</SheetTitle>
             <SheetClose>
                <X className="h-6 w-6" />
                <span className="sr-only">Close menu</span>
            </SheetClose>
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
                              item.isSeparator ? <hr key={Math.random()} className="my-2 border-gray-700" /> :
                              <Link
                                key={item.title}
                                href={item.href || '#'}
                                onClick={() => setIsOpen(false)}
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
                        onClick={() => setIsOpen(false)}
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
      <style jsx>{`
        .filter-white {
            filter: brightness(0) invert(1);
        }
      `}</style>
    </>
  );
}
