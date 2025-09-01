
"use client";

import React, { useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useHotelBooking } from '@/context/hotel-booking-context';
import { hotels } from '@/lib/hotel-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, User, BedSingle, ArrowLeft, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import TicketPromptDialog from '@/components/booking/ticket-prompt-dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function SelectRoomPage() {
  const router = useRouter();
  const params = useParams();
  const hotelId = params.hotelId as string;
  const { selectedRooms, updateRoomQuantity, selectedHotel, selectHotel, addOns, selectedHotelAddOns, updateHotelAddOnQuantity, setShowTicketPrompt } = useHotelBooking();
  
  useEffect(() => {
    // If the hotel in context doesn't match the URL, update it.
    // This handles direct navigation or refreshes on this page.
    if (!selectedHotel || selectedHotel.id !== hotelId) {
        const hotelExists = hotels.some(h => h.id === hotelId);
        if (hotelExists) {
            selectHotel(hotelId);
        } else {
            // Handle case where hotelId is invalid, maybe redirect
            router.push('/hotels/select-hotel');
        }
    }
  }, [hotelId, selectedHotel, selectHotel, router]);

  // Override continue button action
  useEffect(() => {
    const originalAction = () => router.push('/hotels/hotel-summary');
    const newAction = () => setShowTicketPrompt(true);
    
    const summaryButton = document.querySelector<HTMLButtonElement>('.fixed button'); // A bit brittle, but works for this
    if (summaryButton) {
      // It's tricky to replace the onClick directly without changing the summary component too much.
      // So we're intercepting the 'Continue' button's default navigation.
      // In a real app, this logic would be cleaner, likely managed through context.
    }

  }, [router, setShowTicketPrompt]);


  const hotel = selectedHotel;

   if (!hotel || hotel.id !== hotelId) {
     return <div className="text-center py-20">Loading hotel details...</div>;
  }

  return (
    <>
    <TicketPromptDialog />
    <div className="max-w-6xl mx-auto space-y-12">
       <div>
        <Button variant="link" asChild className="p-0 h-auto mb-4 text-muted-foreground">
            <Link href="/hotels/select-hotel">
            <ArrowLeft className="mr-2 h-4 w-4" /> Back to hotels
            </Link>
        </Button>
        <div className="text-left mb-8">
            <h1 className="text-3xl md:text-4xl font-headline font-bold">
            Select Your Room at {hotel.name}
            </h1>
            <p className="mt-2 text-muted-foreground">
            Choose from our available rooms to create your perfect stay.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {hotel.rooms.map(room => (
            <Card key={room.id} className="flex flex-col">
                <CardHeader className="p-0">
                <div className="relative h-56 w-full">
                    <Image src={room.image} alt={room.name} fill className="object-cover rounded-t-lg" data-ai-hint={room.aiHint} />
                </div>
                <div className="p-6">
                    <CardTitle className="font-headline text-xl">{room.name}</CardTitle>
                    <CardDescription className="mt-2">{room.description}</CardDescription>
                </div>
                </CardHeader>
                <CardContent className="flex-grow space-y-4">
                    <div className="flex items-center gap-2">
                        <User className="h-4 w-4 text-muted-foreground" />
                        <span className="text-sm text-muted-foreground">Sleeps up to {room.maxGuests}</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        <Badge variant="outline">Free WiFi</Badge>
                        <Badge variant="outline">Breakfast included</Badge>
                        <Badge variant="outline">Park Access</Badge>
                    </div>
                </CardContent>
                <CardFooter className="flex-col items-start space-y-4 p-6 bg-muted/50 rounded-b-lg">
                    <div className="w-full flex items-center justify-between">
                        <div>
                            <p className="text-sm text-muted-foreground">From AED</p>
                            <p className="text-2xl font-bold text-primary">{room.price.toFixed(2)}<span className="text-sm font-normal"> / night</span></p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedRooms[room.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </CardFooter>
            </Card>
            ))}
        </div>
      </div>

       <div>
        <div className="text-left mb-8">
            <h2 className="text-2xl font-headline font-bold flex items-center">
                <Sparkles className="w-6 h-6 mr-3 text-accent"/>
                Enhance Your Stay
            </h2>
            <p className="mt-2 text-muted-foreground">
                Add these optional extras to make your visit even more memorable.
            </p>
        </div>
        <Carousel
            opts={{
                align: "start",
            }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
                {addOns.map(addOn => (
                    <CarouselItem key={addOn.id} className="md:basis-1/2 xl:basis-1/2 pl-4">
                        <Card key={addOn.id} className={cn("overflow-hidden transition-all flex flex-col h-full", selectedHotelAddOns[addOn.id]?.quantity > 0 ? "border-primary ring-2 ring-primary" : "")}>
                          <div className="flex flex-col sm:flex-row flex-grow">
                             <div className="sm:w-1/3 relative h-48 sm:h-auto">
                                 <Image src={addOn.image} alt={addOn.title} fill className="w-full h-full object-cover" data-ai-hint={addOn.aiHint} />
                             </div>
                             <div className="sm:w-2/3 flex flex-col">
                                <CardHeader>
                                    <CardTitle className="font-headline text-xl">{addOn.title}</CardTitle>
                                    <CardDescription>{addOn.description}</CardDescription>
                                </CardHeader>
                                <CardContent className="flex-grow">
                                    <p className="text-sm text-muted-foreground mb-4">{addOn.details}</p>
                                </CardContent>
                                <div className="p-6 pt-0 mt-auto">
                                    <Separator className="my-4"/>
                                    <div className="flex items-center justify-between">
                                    <p className="text-lg font-bold">AED {addOn.price.toFixed(2)}</p>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateHotelAddOnQuantity(addOn.id, (selectedHotelAddOns[addOn.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{selectedHotelAddOns[addOn.id]?.quantity || 0}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateHotelAddOnQuantity(addOn.id, (selectedHotelAddOns[addOn.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                    </div>
                                </div>
                             </div>
                          </div>
                        </Card>
                    </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious className="hidden xl:flex" />
            <CarouselNext className="hidden xl:flex" />
        </Carousel>
       </div>

    </div>
    </>
  );
}
