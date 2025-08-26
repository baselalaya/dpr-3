
"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { ShoppingCart, Sun, Search } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';
import { MegaMenu } from './mega-menu';


export default function Header() {
  const isMobile = useIsMobile();

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-gray-900 text-white backdrop-blur supports-[backdrop-filter]:bg-gray-900/60">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <div className="flex items-center gap-6">
            <Link href="/" className="flex items-center space-x-2">
                <Image
                    src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                    width={180}
                    height={40}
                    alt="Dubai Parks and Resorts Logo"
                    className="invert"
                />
            </Link>
        </div>
        
        {!isMobile && (
          <div className="flex-1 flex justify-center">
            <MegaMenu />
          </div>
        )}
        
        <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-gray-800/50 px-3 py-1.5 rounded-full">
                <Sun className="h-5 w-5 text-yellow-500" />
                <span className="font-semibold text-sm text-white">Dubai 35°C</span>
            </div>
             <Button variant="ghost" size="icon" className="text-white hover:bg-gray-700/50 transition-transform duration-200 hover:scale-110">
                <Search className="h-5 w-5" />
            </Button>
            <Button variant="ghost" size="icon" className="text-white hover:bg-gray-700/50 transition-transform duration-200 hover:scale-110">
                <ShoppingCart className="h-5 w-5" />
            </Button>
            <Button variant="ghost" className="text-white hover:bg-gray-700/50 transition-transform duration-200 hover:scale-110">
                العربية
            </Button>
        </div>
      </div>
    </header>
  );
}
