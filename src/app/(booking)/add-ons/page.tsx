
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, Plus, Minus, Sparkles, ArrowRight } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useBooking } from '@/context/booking-context';
import { hotels } from '@/lib/hotel-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";


export default function AddOnsPage() {
  const router = useRouter();
  const { addOns, selectedAddOns, updateAddOnQuantity } = useBooking();

  return (
    <>
      <div className="space-y-12">
        <div>
            <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                Back to tickets
            </Button>
            <div className="text-left mb-8">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold">
                    Stay and Play?
                </h1>
                <p className="mt-2 text-muted-foreground text-sm md:text-base">
                    Enhance your visit with an unforgettable stay at one of our themed hotels.
                </p>
            </div>
            <Carousel
                opts={{
                align: "start",
                }}
                className="w-full"
            >
                <CarouselContent className="-ml-2 md:-ml-4">
                {[...hotels].reverse().map((hotel) => (
                    <CarouselItem key={hotel.id} className="basis-11/12 md:basis-1/2 xl:basis-1/4 pl-2 md:pl-4">
                        <div className="h-full">
                            <Card className="overflow-hidden group relative flex flex-col justify-end h-[400px] border-none shadow-xl rounded-xl">
                                <Image
                                    src={hotel.image}
                                    alt={hotel.name}
                                    fill
                                    className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                                    data-ai-hint={hotel.aiHint}
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent/40" />

                                <div className="relative p-6 text-white space-y-2 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-4">
                                    <h3 className="text-xl font-headline font-bold drop-shadow-md">{hotel.name}</h3>
                                    <div className="opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 ease-in-out space-y-4">
                                        <p className="text-white/90 text-sm">{hotel.description}</p>
                                        <Button asChild variant="secondary">
                                            <Link href="/hotels">
                                                Explore Stays <ArrowRight className="ml-2 h-4 w-4" />
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            </Card>
                        </div>
                    </CarouselItem>
                ))}
                </CarouselContent>
                <CarouselPrevious className="hidden md:flex" />
                <CarouselNext className="hidden md:flex" />
            </Carousel>
        </div>


        <div>
            <h2 className="text-xl md:text-2xl font-headline font-bold">Enhance Your Visit</h2>
            <p className="text-muted-foreground text-sm md:text-base">
                Add these optional extras to make your day even more memorable.
            </p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {addOns.map(addOn => (
            <Card key={addOn.id} className={cn("overflow-hidden transition-all flex flex-col", selectedAddOns[addOn.id]?.quantity > 0 ? "border-primary ring-2 ring-primary" : "")}>
              <div className="flex flex-col md:flex-row flex-grow">
                 <div className="md:w-1/3 relative h-48 md:h-auto">
                    <Image src={addOn.image} alt={addOn.title} fill className="object-cover" data-ai-hint={addOn.aiHint} />
                 </div>
                 <div className="md:w-2/3 flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline text-lg md:text-xl">{addOn.title}</CardTitle>
                        <CardDescription className="text-sm">{addOn.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground mb-4">{addOn.details}</p>
                    </CardContent>
                    <div className="p-6 pt-0 mt-auto">
                        <Separator className="my-4"/>
                        <div className="flex items-center justify-between">
                        <p className="text-lg font-bold flex items-center gap-1.5">
                            <Image src="/images/currency.svg" alt="AED" width={16} height={16} />
                            {addOn.price.toFixed(2)}
                        </p>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedAddOns[addOn.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                        </div>
                    </div>
                 </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
