
"use client";

import React from 'react';
import { useParams, notFound } from 'next/navigation';
import Image from 'next/image';
import { hotels, Hotel, Room } from '@/lib/hotel-data';
import { HotelBookingProvider, useHotelBooking } from '@/context/hotel-booking-context';
import HotelBookingWidget from '@/components/booking/hotel-booking-widget';

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";
import { Card, CardContent } from '@/components/ui/card';
import { BedDouble, Ruler, User, Wifi } from 'lucide-react';
import { Button } from '@/components/ui/button';
import Link from 'next/link';

function HotelInfoPageContent() {
    const params = useParams();
    const hotelId = params.hotelId as string;
    const { selectHotel } = useHotelBooking();
    const hotel = hotels.find(h => h.id === hotelId);

    React.useEffect(() => {
        if(hotelId){
            selectHotel(hotelId);
        }
    }, [hotelId, selectHotel]);

    if (!hotel) {
        notFound();
    }

    return (
        <div className="flex flex-col">
            {/* Hero Section */}
            <section className="relative h-[60vh] min-h-[400px] w-full flex items-center justify-center text-white">
                <div className="absolute inset-0 z-0">
                    <Image
                    src={hotel.image}
                    alt={hotel.name}
                    fill
                    priority
                    className="object-cover"
                    data-ai-hint={hotel.aiHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                </div>
                <div className="relative z-10 text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-headline font-bold drop-shadow-2xl">{hotel.name}</h1>
                    <p className="mt-4 text-lg md:text-xl max-w-4xl mx-auto drop-shadow-xl">{hotel.description}</p>
                </div>
            </section>
            
            {/* Booking Widget */}
            <div className="relative -mt-12 z-10 px-4">
                <HotelBookingWidget hotelId={hotelId} />
            </div>
      
            <div className="relative bg-section-bg bg-cover bg-center py-16 md:py-24">
                <div className="absolute inset-0 bg-white/20"></div>
                <div className="container mx-auto px-4 space-y-16 md:space-y-24 relative">
                    
                    {/* Rooms Section */}
                    <section>
                        <div className="text-center mb-12">
                            <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Our Rooms & Suites</h2>
                            <p className="mt-4 max-w-2xl mx-auto text-foreground">
                                Find the perfect space for your family to relax and recharge after a day of adventure.
                            </p>
                        </div>
                        <Carousel
                            opts={{ align: "start" }}
                            className="w-full"
                        >
                            <CarouselContent className="-ml-4">
                            {hotel.rooms.map((room) => (
                                <CarouselItem key={room.id} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
                                    <div className="h-full">
                                        <Card className="overflow-hidden group h-full flex flex-col">
                                            <CardContent className="p-0">
                                                <div className="relative w-full h-64">
                                                    <Image
                                                    src={room.image}
                                                    alt={room.name}
                                                    fill
                                                    className="object-cover"
                                                    data-ai-hint={room.aiHint}
                                                    />
                                                </div>
                                            </CardContent>
                                            <div className="p-6 flex-grow flex flex-col">
                                                <h3 className="font-headline text-xl font-bold">{room.name}</h3>
                                                <p className="text-sm text-muted-foreground mt-2 flex-grow">{room.description}</p>
                                                <div className="grid grid-cols-2 gap-x-4 gap-y-2 mt-4 text-sm text-muted-foreground">
                                                    <div className="flex items-center gap-2"><User className="h-4 w-4 text-primary" /><span>Sleeps {room.maxGuests}</span></div>
                                                    <div className="flex items-center gap-2"><Ruler className="h-4 w-4 text-primary" /><span>{room.sqft} sqft</span></div>
                                                    <div className="flex items-center gap-2"><Wifi className="h-4 w-4 text-primary" /><span>Free WiFi</span></div>
                                                    <div className="flex items-center gap-2"><BedDouble className="h-4 w-4 text-primary" /><span>Comfy Beds</span></div>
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
                         <div className="text-center mt-12">
                            <Button asChild size="lg">
                                <Link href={`/hotels/${hotelId}`}>
                                    Check Rates & Availability
                                </Link>
                            </Button>
                        </div>
                    </section>

                </div>
            </div>
        </div>
    );
}

export default function HotelInfoPage() {
    return (
        <HotelBookingProvider>
            <HotelInfoPageContent />
        </HotelBookingProvider>
    )
}
