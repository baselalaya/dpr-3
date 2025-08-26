
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function TrexGlamping() {
  return (
    <section className="relative bg-black text-white py-20 md:py-32">
        <div className="absolute inset-0 z-0">
            <Image
            src="https://dpruat.prod.acquia-sites.com/sites/default/files/banner_2.jpg"
            alt="T-REX Glamping"
            fill
            className="w-full h-full object-cover opacity-50"
            data-ai-hint="dinosaur glamping tent"
            />
        </div>
        <div className="container mx-auto px-4 relative z-10">
            <div className="max-w-2xl">
                <Image
                    src="https://dpruat.prod.acquia-sites.com/sites/default/files/trex-img.png"
                    alt="T-REX Glamping Logo"
                    width={250}
                    height={100}
                    className="h-20 w-auto mb-6"
                />
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold mb-4 drop-shadow-lg">
                    Stay in the Age of Dinosaurs!
                </h2>
                <p className="text-lg mb-8 drop-shadow-md">
                  Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!
                </p>
                <Button variant="secondary" size="lg" className="w-fit">
                    Learn More <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
        </div>
    </section>
  );
}
