
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { ChevronDown, Globe, ShoppingCart, User } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';


const navLinks = [
  {
    title: 'Tickets & Passes',
    href: '#',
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
    title: 'Hotel Stays',
    items: [
      { title: 'Lapita™ Hotel', href: '#' },
      { title: 'Rove At The Park', href: '#' },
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


function NavMenu() {
  return (
    <nav className="hidden md:flex items-center gap-2">
      {navLinks.map((link) =>
        link.items ? (
          <DropdownMenu key={link.title}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="font-semibold text-base">
                {link.title} <ChevronDown className="ml-1 h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent>
              {link.items.map((item) => (
                <DropdownMenuItem key={item.title} asChild>
                  <Link href={item.href}>{item.title}</Link>
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        ) : (
          <Button key={link.title} variant="ghost" asChild className="font-semibold text-base">
            <Link href={link.href!}>{link.title}</Link>
          </Button>
        )
      )}
    </nav>
  );
}


export default function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
                <Image
                    src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/logos-v2/dpr-logo-black.svg"
                    width={180}
                    height={40}
                    alt="Dubai Parks and Resorts Logo"
                />
            </Link>
            {!isMobile && <NavMenu />}
        </div>
        
        <div className="hidden md:flex items-center gap-2">
            <Button variant="ghost" size="icon">
                <Globe className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <User className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon">
                <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button>Buy Tickets</Button>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <Button variant="ghost" size="icon">
              <User className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </header>
  );
}
