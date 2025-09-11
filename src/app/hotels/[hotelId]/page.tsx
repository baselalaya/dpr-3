

"use client";

import React from 'react';
import { useRouter, useParams } from 'next/navigation';
import { useHotelBooking } from '@/context/hotel-booking-context';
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

  const getRoomPrice = (roomId: string) => {
    const room = hotel.rooms.find(r => r.id === roomId);
    if (!room) return 0;
    const boardType = selectedRoomBoards[roomId] || 'halfBoard';
    return room.boardPrices[boardType];
  };

  const boardOptions: { id: BoardType, name: string, description: string, image: string, aiHint: string }[] = [
      { id: 'halfBoard', name: 'Half Board', description: 'Includes Breakfast & dinner.', image: 'https://picsum.photos/seed/hb/200/150', aiHint: 'breakfast buffet' },
      { id: 'fullBoard', name: 'Full Board', description: 'Includes Breakfast, lunch & dinner.', image: 'https://picsum.photos/seed/fb/200/150', aiHint: 'restaurant lunch' },
      { id: 'allInclusive', name: 'All-Inclusive', description: 'Includes all meals & selected drinks.', image: 'https://picsum.photos/seed/ai/200/150', aiHint: 'resort cocktails' }
  ];

  const handleToggleRoom = (roomId: string) => {
    setOpenRoomId(prevId => (prevId === roomId ? null : roomId));
  }

  return (
    <>
    <div className="max-w-5xl mx-auto space-y-12">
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
          <CarouselContent className="-ml-4">
            {hotel.rooms.map(room => {
                const isOpen = openRoomId === room.id;
                const quantity = selectedRooms[room.id]?.quantity || 0;
                
                return (
                 <CarouselItem key={room.id} className="md:basis-1/2 lg:basis-1/1 pl-4">
                    <Card className={cn('overflow-hidden transition-all', isOpen && 'ring-2 ring-primary')}>
                        <div className='p-4'>
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                                <div className="md:col-span-1 relative h-48 md:h-full w-full rounded-lg overflow-hidden">
                                    <Image src={room.image} alt={room.name} fill className="object-cover" data-ai-hint={room.aiHint} />
                                </div>
                                <div className="md:col-span-2">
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

                                    <Separator className="my-4"/>

                                    <div className="flex flex-col sm:flex-row justify-between sm:items-end gap-4">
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
                                        <div className="text-left sm:text-right">
                                            <p className="text-sm text-muted-foreground">Starting from</p>
                                            <p className="text-2xl font-bold text-primary flex items-center sm:justify-end gap-1.5">
                                                <Image src="/images/currency.svg" alt="AED" width={22} height={22} />
                                                <span>
                                                    {room.boardPrices.halfBoard.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    <span className="text-sm font-normal text-muted-foreground"> / night</span>
                                                </span>
                                            </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                         <CardFooter className="bg-muted/30 p-4 flex items-center justify-end">
                             <Button onClick={() => handleToggleRoom(room.id)} className="w-32">
                               {isOpen ? 'Hide' : 'Select Room'}
                            </Button>
                        </CardFooter>
                        <Collapsible open={isOpen} onOpenChange={(open) => setOpenRoomId(open ? room.id : null)}>
                            <CollapsibleContent>
                                <div className="p-4 border-t">
                                    <h4 className="font-headline font-bold mb-4">Select your package for {room.name}:</h4>
                                    <div className="space-y-4">
                                    {boardOptions.map(board => (
                                        <div key={board.id} className="grid grid-cols-12 items-center gap-4 p-3 rounded-lg border bg-background hover:bg-muted/50 transition-colors">
                                            <div className="col-span-12 sm:col-span-2">
                                                <Image src={board.image} alt={board.name} width={100} height={75} className="rounded-md object-cover w-full aspect-[4/3]" data-ai-hint={board.aiHint}/>
                                            </div>
                                            <div className="col-span-12 sm:col-span-5">
                                                <p className="font-semibold">{board.name}</p>
                                                <p className="text-sm text-muted-foreground">{board.description}</p>
                                            </div>
                                            <div className="col-span-12 sm:col-span-2 text-left sm:text-center">
                                                <p className="font-bold text-primary flex items-center gap-1.5">
                                                    <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                                    {room.boardPrices[board.id].toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                                    <span className="text-xs font-normal text-muted-foreground">/night</span>
                                                </p>
                                            </div>
                                            <div className="col-span-12 sm:col-span-3 flex items-center justify-start sm:justify-end gap-2">
                                                <Button 
                                                    variant="outline" 
                                                    size="icon" 
                                                    className="h-8 w-8 rounded-full" 
                                                    onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) - 1)}
                                                >
                                                    <Minus className="h-4 w-4" />
                                                </Button>
                                                <span className="text-lg font-bold w-8 text-center">{quantity}</span>
                                                <Button 
                                                    variant="outline" 
                                                    size="icon" 
                                                    className="h-8 w-8 rounded-full" 
                                                    onClick={() => {
                                                        updateRoomQuantity(room.id, (selectedRooms[room.id]?.quantity || 0) + 1);
                                                        setSelectedRoomBoard(room.id, board.id);
                                                    }}
                                                >
                                                    <Plus className="h-4 w-4" />
                                                </Button>
                                            </div>
                                        </div>
                                    ))}
                                    </div>
                                </div>
                            </CollapsibleContent>
                        </Collapsible>
                     </Card>
                 </CarouselItem>
                )
            })}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>
    </div>
    </>
  );
}
