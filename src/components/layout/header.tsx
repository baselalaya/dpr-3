
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Globe, ShoppingCart, User } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MegaMenu } from './mega-menu';


export default function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
                <Image
                    src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                    width={180}
                    height={40}
                    alt="Dubai Parks and Resorts Logo"
                />
            </Link>
            {!isMobile && <MegaMenu />}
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
