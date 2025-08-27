
"use client";

import { notFound, useRouter } from 'next/navigation';
import { useHotelBooking } from '@/context/hotel-booking-context';
import { hotels } from '@/lib/hotel-data';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, User, BedSingle, ArrowLeft } from 'lucide-react';
import Image from 'next/image';
import { Badge } from '@/components/ui/badge';
import React from 'react';

export default function SelectRoomPage({ params }: { params: { hotelId: string } }) {
  const router = useRouter();
  const { selectedRooms, updateRoomQuantity, selectHotel } = useHotelBooking();
  const hotelId = params.hotelId;
  
  const hotel = hotels.find(h => h.id === hotelId);

  React.useEffect(() => {
    if (hotelId) {
      selectHotel(hotelId);
    }
  }, [hotelId, selectHotel]);

  if (!hotel) {
    notFound();
  }

  const handleContinue = () => {
    router.push('/hotels/hotel-add-ons');
  }

  return (
    <div className="max-w-6xl mx-auto">
       <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to hotels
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
  );
}
