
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
import { hotels as hotelData } from '@/lib/hotel-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";
import { CurrencyIcon } from '@/components/icons/currency-icon';


export default function AddOnsPage() {
  const router = useRouter();
  const { addOns, selectedAddOns, updateAddOnQuantity } = useBooking();

  const hotels = hotelData;

  return (
    <>
      <div className="space-y-12">
        <div>
            <div className="text-left mb-8">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-foreground">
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
                <CarouselContent className="-ml-4">
                {hotels.map((hotel) => (
                    <CarouselItem key={hotel.id} className="pl-4 basis-full md:basis-1/2 xl:basis-1/3">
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
                <CarouselPrevious />
                <CarouselNext />
                <CarouselDots />
            </Carousel>
        </div>


        <div>
            <h2 className="text-xl md:text-2xl font-headline font-bold text-foreground">Enhance Your Visit</h2>
            <p className="text-muted-foreground text-sm md:text-base">
                Add these optional extras to make your day even more memorable.
            </p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
          {addOns.map(addOn => (
            <Card key={addOn.id} className={cn("overflow-hidden transition-all flex flex-col md:flex-row shadow-lg", selectedAddOns[addOn.id]?.quantity > 0 ? "border-primary ring-2 ring-primary" : "")}>
                <div className="md:w-1/3 relative h-48 md:h-auto flex-shrink-0">
                    <Image src={addOn.image} alt={addOn.title} fill className="object-cover" data-ai-hint={addOn.aiHint} />
                </div>
                <div className="md:w-2/3 flex flex-col flex-grow p-6">
                    <CardHeader className="p-0">
                        <CardTitle className="font-headline text-lg md:text-xl">{addOn.title}</CardTitle>
                        <CardDescription className="text-sm">{addOn.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="p-0 flex-grow pt-4">
                        <p className="text-sm text-muted-foreground mb-4">{addOn.details}</p>
                    </CardContent>
                    <div className="pt-0 mt-auto">
                        <Separator className="my-4"/>
                        <div className="flex items-center justify-between">
                        <p className="text-lg font-bold flex items-center gap-1.5 text-primary">
                            <CurrencyIcon className="h-4 w-4" />
                            {addOn.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedAddOns[addOn.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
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
