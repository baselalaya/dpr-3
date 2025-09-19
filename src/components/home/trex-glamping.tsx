
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

export default function TrexGlamping() {
  return (
    <section className="relative w-full border-t border-b border-t-trex border-b-trex bg-black/50 py-16 md:py-24 rounded-2xl overflow-hidden">
        <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
                <div className="max-w-lg z-10">
                    <Image
                        src="/images/t-rex-color.svg"
                        alt="T-REX Glamping Logo"
                        width={250}
                        height={100}
                        className="h-16 w-auto mb-6"
                    />
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold mb-4 text-white">
                        Stay in the Age of Dinosaurs!
                    </h2>
                    <p className="text-lg mb-8 text-white/80">
                    Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!
                    </p>
                    <Button asChild variant="secondary" size="lg">
                        <Link href="/hotels">
                            Book Now <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
                <div className="relative">
                    <Image 
                        src="https://dpruat.prod.acquia-sites.com/sites/default/files/green-pattern_0.png"
                        alt="Green pattern"
                        width={600}
                        height={600}
                        className="absolute -top-8 -left-8 w-full h-full object-contain opacity-50"
                    />
                    <Image 
                        src="https://dpruat.prod.acquia-sites.com/sites/default/files/2025-08/Gate.jpg"
                        alt="T-Rex Glamping Tent Entrance"
                        width={800}
                        height={600}
                        className="rounded-lg object-cover shadow-xl aspect-square md:aspect-[4/3] relative z-10"
                        data-ai-hint="dinosaur glamping tent"
                    />
                </div>
            </div>
        </div>
    </section>
  );
}
