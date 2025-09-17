

"use client";

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useHotelBooking, BoardType } from '@/context/hotel-booking-context';
import { hotels } from '@/lib/hotel-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Plus, Minus, User, ChevronDown, Check, Info, BedDouble } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from '@/components/ui/collapsible';
import { Separator } from '@/components/ui/separator';

const boardOptions: { id: BoardType, name: string, description: string, image: string, aiHint: string }[] = [
    { id: 'halfBoard', name: 'Half Board', description: 'Includes Breakfast & dinner.', image: 'https://picsum.photos/seed/hb/200/150', aiHint: 'breakfast buffet' },
    { id: 'fullBoard', name: 'Full Board', description: 'Includes Breakfast, lunch & dinner.', image: 'https://picsum.photos/seed/fb/200/150', aiHint: 'restaurant lunch' },
    { id: 'allInclusive', name: 'All-Inclusive', description: 'Includes all meals & selected drinks.', image: 'https://picsum.photos/seed/ai/200/150', aiHint: 'resort cocktails' }
];

export default function SelectRoomPage() {
  const router = useRouter();
  const params = useParams();
  const hotelId = params.hotelId as string;
  const { 
      selectedRooms, 
      updateRoomQuantity, 
      selectedHotel, 
      selectHotel,
  } = useHotelBooking();

  const [openRoomId, setOpenRoomId] = React.useState<string | null>(null);
  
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

  const handleToggleRoom = (roomId: string) => {
    setOpenRoomId(prevId => (prevId === roomId ? null : roomId));
  }

  return (
    <>
    <div className="max-w-7xl mx-auto space-y-12">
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
          <CarouselContent className="-ml-2">
            {hotel.rooms.map(room => {
                const isOpen = openRoomId === room.id;
                
                return (
                 <CarouselItem key={room.id} className="pl-2 basis-11/12 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
                    <div className="h-full py-3">
                        <Card className={cn('overflow-hidden transition-all flex flex-col h-full', isOpen && 'ring-2 ring-primary')}>
                            <div className="relative h-64 w-full">
                                <Image src={room.image} alt={room.name} fill className="object-cover" data-ai-hint={room.aiHint} />
                            </div>
                            <div className='p-6 flex-grow flex flex-col'>
                                <h3 className="text-xl font-headline font-bold flex items-center gap-3">
                                    <BedDouble className="w-6 h-6 text-primary"/>
                                    {room.name}
                                </h3>
                                <p className="text-muted-foreground mt-1">{room.description}</p>
                                <div className="flex items-center gap-4 text-sm text-muted-foreground mt-3">
                                    <div className="flex items-center gap-2">
                                        <User className="h-4 w-4" />
                                        <span>Sleeps up to {room.maxGuests}</span>
                                    </div>
                                </div>
                                
                                <div className="flex-grow" />

                                <div className="space-y-4 mt-4">
                                  <div>
                                      <Collapsible>
                                          <CollapsibleTrigger asChild>
                                              <Button variant="link" className="p-0 h-auto text-primary text-sm">
                                                  Key Benefits <ChevronDown className="h-4 w-4 ml-1 transition-transform data-[state=open]:rotate-180" />
                                              </Button>
                                          </CollapsibleTrigger>
                                          <CollapsibleContent>
                                              <ul className="list-disc list-inside text-sm text-muted-foreground mt-2">
                                                  <li>Free WiFi</li>
                                                  <li>Breakfast included</li>
                                                  <li>Park Access</li>
                                              </ul>
                                          </CollapsibleContent>
                                      </Collapsible>
                                  </div>
                                  <Separator />
                                  <div className="flex justify-between items-center">
                                      <div>
                                          <p className="text-sm text-muted-foreground">Starting from</p>
                                      </div>
                                      <div className="text-right">
                                          <p className="text-xl font-bold text-primary flex items-center justify-end gap-1.5">
                                              <Image src="/images/currency.svg" alt="AED" width={20} height={20} />
                                              <span>
                                                  {room.boardPrices.halfBoard.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                  <span className="text-sm font-normal text-muted-foreground"> / night</span>
                                              </span>
                                          </p>
                                      </div>
                                  </div>
                                </div>
                            </div>
                            <CardFooter className="bg-muted/30 p-4 flex items-center justify-center sm:justify-end mt-auto">
                                <Button onClick={() => handleToggleRoom(room.id)} className="w-full sm:w-auto sm:min-w-[8rem]">
                                {isOpen ? 'Hide' : 'Select Room'}
                                </Button>
                            </CardFooter>
                            <Collapsible open={isOpen} onOpenChange={(open) => setOpenRoomId(open ? room.id : null)}>
                                <CollapsibleContent>
                                    <div className="p-4 border-t">
                                        <h4 className="font-headline font-bold mb-4">Select your package for {room.name}:</h4>
                                        <div className="space-y-4">
                                        {boardOptions.map((board, index) => {
                                            const selectionId = `${room.id}_${board.id}`;
                                            const quantity = selectedRooms[selectionId]?.quantity || 0;

                                            return (
                                            <div key={board.id} className={cn("flex flex-col sm:flex-row items-start gap-4 py-4", index < boardOptions.length - 1 && "border-b")}>
                                                <div className="w-full sm:w-28 flex-shrink-0">
                                                    <Image src={board.image} alt={board.name} width={100} height={75} className="rounded-lg object-cover w-full aspect-[4/3]" data-ai-hint={board.aiHint}/>
                                                    <div className="flex items-center justify-center gap-2 mt-2 sm:hidden">
                                                        <Button 
                                                            variant="outline" 
                                                            size="icon" 
                                                            className="h-8 w-8 rounded-full" 
                                                            onClick={() => updateRoomQuantity(room.id, board.id, quantity - 1)}
                                                        >
                                                            <Minus className="h-4 w-4" />
                                                        </Button>
                                                        <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                                                        <Button 
                                                            variant="outline" 
                                                            size="icon" 
                                                            className="h-8 w-8 rounded-full" 
                                                            onClick={() => updateRoomQuantity(room.id, board.id, quantity + 1)}
                                                        >
                                                            <Plus className="h-4 w-4" />
                                                        </Button>
                                                    </div>
                                                </div>
                                                <div className="flex-grow w-full">
                                                    <div className="flex justify-between">
                                                        <div>
                                                            <p className="font-semibold text-lg">{board.name}</p>
                                                            <p className="text-sm text-muted-foreground">{board.description}</p>
                                                            <p className="flex items-baseline gap-1.5 mt-2">
                                                                <span className="font-bold text-primary text-xl flex items-center gap-1.5">
                                                                    <Image src="/images/currency.svg" alt="AED" width={16} height={16} />
                                                                    {room.boardPrices[board.id].toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                                </span>
                                                                <span className="text-sm font-normal text-muted-foreground">/ night</span>
                                                            </p>
                                                        </div>
                                                        <div className="hidden sm:flex items-center flex-shrink-0 justify-end gap-2">
                                                            <Button 
                                                                variant="outline" 
                                                                size="icon" 
                                                                className="h-8 w-8 rounded-full" 
                                                                onClick={() => updateRoomQuantity(room.id, board.id, quantity - 1)}
                                                            >
                                                                <Minus className="h-4 w-4" />
                                                            </Button>
                                                            <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                                                            <Button 
                                                                variant="outline" 
                                                                size="icon" 
                                                                className="h-8 w-8 rounded-full" 
                                                                onClick={() => updateRoomQuantity(room.id, board.id, quantity + 1)}
                                                            >
                                                                <Plus className="h-4 w-4" />
                                                            </Button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        )})}
                                        </div>
                                    </div>
                                </CollapsibleContent>
                            </Collapsible>
                        </Card>
                    </div>
                 </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
          <CarouselDots />
        </Carousel>
      </div>
    </div>
    </>
  );
}

