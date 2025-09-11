
"use client";

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useHotelBooking } from '@/context/hotel-booking-context';
import { hotels } from '@/lib/hotel-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Minus, User, ChevronDown, Check } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';

type BoardType = 'halfBoard' | 'fullBoard' | 'allInclusive';

export default function SelectRoomPage() {
  const router = useRouter();
  const params = useParams();
  const hotelId = params.hotelId as string;
  const { 
      selectedRooms, 
      updateRoomQuantity, 
      selectedHotel, 
      selectHotel,
      selectedRoomBoards,
      setSelectedRoomBoard
  } = useHotelBooking();
  
  React.useEffect(() => {
    if (!selectedHotel || selectedHotel.id !== hotelId) {
        const hotelExists = hotels.some(h => h.id === hotelId);
        if (hotelExists) {
            selectHotel(hotelId);
        } else {
            router.push('/hotels/select-hotel');
        }
    }
  }, [hotelId, selectedHotel, selectHotel, router]);

  const hotel = selectedHotel;

   if (!hotel || hotel.id !== hotelId) {
     return <div className="text-center py-20">Loading hotel details...</div>;
  }

  const getRoomPrice = (roomId: string) => {
    const room = hotel.rooms.find(r => r.id === roomId);
    if (!room) return 0;
    const boardType = selectedRoomBoards[roomId] || 'halfBoard';
    return room.boardPrices[boardType];
  };

  const boardOptions: { id: BoardType, name: string, description: string }[] = [
      { id: 'halfBoard', name: 'Half Board', description: 'Breakfast & dinner included' },
      { id: 'fullBoard', name: 'Full Board', description: 'Breakfast, lunch & dinner' },
      { id: 'allInclusive', name: 'All-Inclusive', description: 'All meals & drinks included' }
  ];

  return (
    <>
    <div className="max-w-6xl mx-auto space-y-12">
       <div>
        <div className="text-left mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold">
            Select Your Room at {hotel.name}
            </h1>
            <p className="mt-2 text-muted-foreground text-sm md:text-base">
            Choose from our available rooms to create your perfect stay.
            </p>
        </div>

        <Carousel
          opts={{
            align: "start",
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-2 md:-ml-4">
            {hotel.rooms.map(room => (
              <CarouselItem key={room.id} className="basis-11/12 md:basis-1/2 xl:basis-1/3 pl-2 md:pl-4">
                <div className="h-full">
                  <Card key={room.id} className="flex flex-col h-full">
                      <CardHeader className="p-0">
                      <div className="relative h-48 md:h-56 w-full">
                          <Image src={room.image} alt={room.name} fill className="object-cover rounded-t-lg" data-ai-hint={room.aiHint} />
                      </div>
                      <div className="p-4 md:p-6">
                          <CardTitle className="font-headline text-lg md:text-xl">{room.name}</CardTitle>
                          <CardDescription className="mt-2 text-sm">{room.description}</CardDescription>
                      </div>
                      </CardHeader>
                      <CardContent className="flex-grow space-y-4 px-4 md:px-6">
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
                      <CardFooter className="flex-col items-start space-y-4 p-4 md:p-6 bg-muted/50 rounded-b-lg mt-auto">
                          <div className="w-full flex items-center justify-between">
                              <div>
                                  <p className="text-sm text-muted-foreground">From</p>
                                  <p className="text-xl font-bold text-primary flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={20} height={20} />
                                    <span>
                                        {getRoomPrice(room.id).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                        <span className="text-sm font-normal"> / night</span>
                                    </span>
                                  </p>
                              </div>
                              <div className="flex items-center gap-2">
                                  <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                                  <span className="text-lg font-bold w-8 md:w-10 text-center">{selectedRooms[room.id]?.quantity || 0}</span>
                                  <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                              </div>
                          </div>
                          <Separator className="bg-border/50"/>
                          <Collapsible className="w-full">
                            <CollapsibleTrigger asChild>
                                <Button variant="link" className="p-0 h-auto text-primary text-sm w-full justify-start">
                                    More Options
                                    <ChevronDown className="h-4 w-4 ml-1 transition-transform data-[state=open]:rotate-180" />
                                </Button>
                            </CollapsibleTrigger>
                            <CollapsibleContent className="space-y-2 mt-2">
                                {boardOptions.map(board => (
                                    <button 
                                        key={board.id}
                                        onClick={() => setSelectedRoomBoard(room.id, board.id)}
                                        className={cn(
                                            "w-full text-left p-3 rounded-md border text-sm flex justify-between items-start transition-colors",
                                            (selectedRoomBoards[room.id] || 'halfBoard') === board.id 
                                                ? 'bg-primary/10 border-primary' 
                                                : 'hover:bg-muted'
                                        )}
                                    >
                                      <div className="flex items-start gap-3">
                                         {(selectedRoomBoards[room.id] || 'halfBoard') === board.id && <Check className="h-4 w-4 text-primary mt-0.5 flex-shrink-0" />}
                                         <div className="flex-grow">
                                            <span className={cn("font-semibold", (selectedRoomBoards[room.id] || 'halfBoard') === board.id ? "text-primary" : "text-foreground")}>{board.name}</span>
                                            <p className="text-xs text-muted-foreground">{board.description}</p>
                                         </div>
                                      </div>
                                      <span className="font-bold flex items-center gap-1.5 flex-shrink-0">
                                        <Image src="/images/currency.svg" alt="AED" width={12} height={12} />
                                        {room.boardPrices[board.id].toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                      </span>
                                    </button>
                                ))}
                            </CollapsibleContent>
                           </Collapsible>
                      </CardFooter>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
    </>
  );
}
