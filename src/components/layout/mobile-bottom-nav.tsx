
"use client";

import { useIsMobile } from "@/hooks/use-mobile";
import { Button } from "@/components/ui/button";
import { Globe, Menu, ShoppingCart, Ticket, User, Bed } from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import Link from 'next/link';
import Image from "next/image";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { usePark } from "@/context/park-context";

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
  const { selectedPark } = usePark();

  if (!isMobile) {
    return null;
  }

  return (
    <div className="md:hidden fixed bottom-0 left-0 z-50 w-full h-16 bg-background border-t border-t-muted">
      <div className="grid h-full max-w-lg grid-cols-5 mx-auto font-medium">
        <Sheet>
            <SheetTrigger asChild>
                <button type="button" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
                    <Menu className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
                    <span className="text-sm text-muted-foreground group-hover:text-primary">Menu</span>
                </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-full max-w-sm p-0">
                <ScrollArea className="h-full">
                  <div className="p-6">
                    <Link href="/" className="mb-8 block">
                        <Image
                            src={selectedPark.logoColor}
                            width={180}
                            height={40}
                            alt={selectedPark.name}
                        />
                    </Link>
                    <nav className="flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <div key={link.title}>
                            
                            {link.items ? (
                                <>
                                 <h3 className="font-headline text-lg mb-2">{link.title}</h3>
                                <div className="flex flex-col gap-2 pl-2 border-l">
                                    {link.items.map(item => (
                                        <Link key={item.title} href={item.href} className="text-muted-foreground hover:text-primary py-1">{item.title}</Link>
                                    ))}
                                </div>
                                </>
                            ) : (
                                <Link href={link.href!} className="font-headline text-lg mb-2">{link.title}</Link>
                            )}
                        </div>
                    ))}
                    </nav>
                    <Separator className="my-8" />
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start gap-2 text-base font-normal text-muted-foreground">
                        <User className="h-5 w-5" />
                        My Account
                      </Button>
                      <Button variant="ghost" className="w-full justify-start gap-2 text-base font-normal text-muted-foreground">
                        <Globe className="h-5 w-5" />
                        English
                      </Button>
                    </div>
                  </div>
                </ScrollArea>
            </SheetContent>
        </Sheet>

        <Link href="/hotels" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
            <Bed className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
            <span className="text-sm text-muted-foreground group-hover:text-primary">Hotels</span>
        </Link>
        
        <div className="flex items-center justify-center">
            <Button asChild size="lg" className="rounded-full h-16 w-16 -translate-y-6 shadow-xl font-headline inline-flex items-center justify-center">
                <Link href="/tickets">
                    <Ticket className="w-8 h-8" />
                </Link>
            </Button>
        </div>

        <button type="button" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
          <ShoppingCart className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
          <span className="text-sm text-muted-foreground group-hover:text-primary">Cart</span>
        </button>

         <button type="button" className="inline-flex flex-col items-center justify-center px-5 hover:bg-muted group">
          <User className="w-6 h-6 mb-1 text-muted-foreground group-hover:text-primary" />
          <span className="text-sm text-muted-foreground group-hover:text-primary">Account</span>
        </button>
      </div>
    </div>
  );
}
