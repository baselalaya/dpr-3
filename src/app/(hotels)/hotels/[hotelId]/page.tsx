
"use client";

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { HOTEL_DATA } from '@/data/hotel-data';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Minus, Plus, ArrowLeft } from 'lucide-react';
import { Badge } from '@/components/ui/badge';

export default function HotelDetailsPage() {
  const router = useRouter();
  const params = useParams();
  const hotel = HOTEL_DATA.find(h => h.id === params.hotelId);
  const [selectedRooms, setSelectedRooms] = useState<Record<string, number>>({});

  if (!hotel) {
    return <div>Hotel not found</div>;
  }

  const updateRoomQuantity = (roomId: string, quantity: number) => {
    const newQuantity = Math.max(0, quantity);
    setSelectedRooms(prev => {
      const newRooms = { ...prev };
      if (newQuantity > 0) {
        newRooms[roomId] = newQuantity;
      } else {
        delete newRooms[roomId];
      }
      return newRooms;
    });
  };

  const totalRooms = Object.values(selectedRooms).reduce((sum, q) => sum + q, 0);
  const totalPrice = Object.entries(selectedRooms).reduce((sum, [roomId, quantity]) => {
      const room = hotel.rooms.find(r => r.id === roomId);
      return sum + (room ? room.price * quantity : 0);
  }, 0);

  return (
    <div className="space-y-8">
        <div>
            <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to all hotels
            </Button>
            <div className="flex flex-col md:flex-row gap-8">
                <div className="w-full md:w-1/3">
                    <Image src={hotel.image} alt={hotel.name} width={400} height={400} className="rounded-lg object-cover aspect-square" data-ai-hint={hotel.aiHint} />
                </div>
                <div className="w-full md:w-2/3">
                    <h1 className="text-3xl font-headline font-bold">{hotel.name}</h1>
                    <p className="text-muted-foreground mt-2 text-lg">{hotel.description}</p>
                    <Image src={hotel.logo} alt={`${hotel.name} logo`} width={150} height={60} className="h-12 w-auto invert brightness-0 mt-4" />
                </div>
            </div>
        </div>

        <h2 className="text-2xl font-headline font-bold">Choose Your Room</h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {hotel.rooms.map(room => (
                <Card key={room.id} className="overflow-hidden">
                    <div className="flex flex-col sm:flex-row">
                        <div className="sm:w-1/3 relative h-48 sm:h-auto">
                            <Image src={room.image} alt={room.name} fill className="object-cover" data-ai-hint={room.aiHint} />
                        </div>
                        <div className="sm:w-2/3 flex flex-col">
                            <CardHeader>
                                <CardTitle className="font-headline">{room.name}</CardTitle>
                                <CardDescription>{room.description}</CardDescription>
                            </CardHeader>
                            <CardContent className="flex-grow">
                                <div className="flex flex-wrap gap-3">
                                    {room.amenities.map(amenity => (
                                        <Badge key={amenity.text} variant="outline" className="font-normal text-sm gap-2 py-1 px-2">
                                            <amenity.icon className="h-4 w-4 text-muted-foreground" />
                                            {amenity.text}
                                        </Badge>
                                    ))}
                                </div>
                            </CardContent>
                            <div className="bg-muted/50 p-4">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-xl font-bold font-headline text-primary">AED {room.price.toFixed(2)}</p>
                                        <p className="text-xs text-muted-foreground">per night</p>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id] || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{selectedRooms[room.id] || 0}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateRoomQuantity(room.id, (selectedRooms[room.id] || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </Card>
            ))}
        </div>

        {totalRooms > 0 && (
             <div className="fixed bottom-0 left-0 right-0 z-50">
                <div className="container mx-auto px-4 pb-4">
                    <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4">
                        <div className="grid grid-cols-2 sm:grid-cols-3 items-center gap-4">
                            <div className="col-span-1">
                                <p className="font-semibold">{totalRooms} Room{totalRooms > 1 && 's'} Selected</p>
                                <p className="text-xl font-bold font-headline text-primary">
                                    AED {totalPrice.toFixed(2)}
                                </p>
                            </div>
                            <div className="col-span-1 sm:col-span-2 flex justify-end">
                                <Button size="lg" className="h-12 text-base font-bold px-6">
                                    Proceed to Checkout
                                </Button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )}
    </div>
  );
}
