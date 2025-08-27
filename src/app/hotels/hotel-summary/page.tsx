
"use client";

import { useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, BedDouble, PlusCircle, Building } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

export default function HotelSummaryPage() {
    const router = useRouter();
    const { 
        selectedHotel, 
        dates, 
        guests, 
        rooms,
        selectedRooms, 
        selectedAddOns,
        numberOfNights,
        roomTotal,
        addOnsTotal,
        subTotal,
        vat,
        total
    } = useHotelBooking();

    if (!selectedHotel) {
        // Ideally, redirect or show a message if the hotel is not selected
        return (
            <div className="max-w-4xl mx-auto text-center">
                 <Button variant="link" onClick={() => router.push('/hotels')} className="p-0 h-auto mb-4 text-muted-foreground">
                    <ArrowLeft className="mr-2 h-4 w-4" /> Start Over
                </Button>
                <Card>
                    <CardHeader>
                        <CardTitle>Booking Incomplete</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Please select a hotel to see your booking summary.</p>
                    </CardContent>
                </Card>
            </div>
        );
    }

    const roomEntries = Object.values(selectedRooms);
    const addOnEntries = Object.values(selectedAddOns);

    return (
        <div className="max-w-4xl mx-auto">
             <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to rooms
            </Button>
            <Card className="shadow-lg">
                <CardHeader className="flex flex-col md:flex-row gap-6">
                     <Image src={selectedHotel.image} alt={selectedHotel.name} width={200} height={200} className="rounded-lg object-cover w-full md:w-1/3 h-auto" data-ai-hint={selectedHotel.aiHint} />
                     <div className="flex-1">
                        <CardTitle className="font-headline text-2xl mb-2">{selectedHotel.name}</CardTitle>
                        <div className="space-y-2 text-muted-foreground">
                            <div className="flex items-center gap-2">
                                <Calendar className="w-5 h-5"/> 
                                <span>
                                    {dates?.from && format(dates.from, 'EEE, dd MMM yyyy')} - {dates?.to && format(dates.to, 'EEE, dd MMM yyyy')}
                                    <span className="text-sm ml-2">({numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'})</span>
                                </span>
                            </div>
                             <div className="flex items-center gap-2">
                                <User className="w-5 h-5"/> <span>{guests} Guests</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <BedDouble className="w-5 h-5"/> <span>{rooms} {rooms > 1 ? 'Rooms' : 'Room'}</span>
                            </div>
                        </div>
                     </div>
                </CardHeader>
                <CardContent className="p-6">
                    <h3 className="font-headline text-lg mb-4">Your Selections</h3>
                    <div className="space-y-4">
                        {/* Rooms */}
                        {roomEntries.map(room => (
                            <div key={room.id} className="flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <Building className="w-6 h-6 text-primary"/>
                                    <div>
                                        <p className="font-semibold">{room.quantity}x {room.name}</p>
                                        <p className="text-sm text-muted-foreground">{numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'}</p>
                                    </div>
                                </div>
                                <p className="font-semibold text-lg">AED {(room.price * room.quantity * numberOfNights).toFixed(2)}</p>
                            </div>
                        ))}
                        
                        {/* Add-ons */}
                         {addOnEntries.map(addOn => (
                            <div key={addOn.id} className="flex justify-between items-start">
                                <div className="flex items-center gap-4">
                                    <PlusCircle className="w-6 h-6 text-accent"/>
                                    <div>
                                        <p className="font-semibold">{addOn.quantity}x {addOn.title}</p>
                                    </div>
                                </div>
                                <p className="font-semibold text-lg">AED {(addOn.price * addOn.quantity).toFixed(2)}</p>
                            </div>
                        ))}
                    </div>

                    <Separator className="my-6"/>

                    <div className="space-y-2 text-right">
                        <p className="text-muted-foreground">Room Subtotal: <span className="w-32 inline-block font-semibold text-foreground">AED {roomTotal.toFixed(2)}</span></p>
                        <p className="text-muted-foreground">Add-ons Subtotal: <span className="w-32 inline-block font-semibold text-foreground">AED {addOnsTotal.toFixed(2)}</span></p>
                        <Separator className="my-2 max-w-xs ml-auto"/>
                        <p className="text-muted-foreground">Total Before Tax: <span className="w-32 inline-block font-semibold text-foreground">AED {subTotal.toFixed(2)}</span></p>
                        <p className="text-muted-foreground">VAT (5%): <span className="w-32 inline-block font-semibold text-foreground">AED {vat.toFixed(2)}</span></p>
                        <p className="text-xl font-bold font-headline text-primary mt-2">Grand Total: <span className="w-32 inline-block">AED {total.toFixed(2)}</span></p>
                    </div>

                </CardContent>
                 <CardFooter>
                    <p className="text-xs text-muted-foreground">
                        By proceeding, you agree to our Terms of Service and Privacy Policy. Cancellation policies may apply.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
