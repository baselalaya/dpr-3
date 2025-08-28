
"use client";

import { useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, BedDouble, PlusCircle, Building, Ticket } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";

export default function HotelSummaryPage() {
    const router = useRouter();
    const { 
        selectedHotel, 
        dates, 
        guests, 
        rooms,
        roomEntries,
        hotelAddOnEntries,
        ticketEntries,
        parkAddOnEntries,
        numberOfNights,
        roomTotal,
        hotelAddOnsTotal,
        ticketTotal,
        parkAddOnsTotal,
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
    
    const hasParkItems = ticketEntries.length > 0 || parkAddOnEntries.length > 0;


    return (
        <div className="max-w-4xl mx-auto">
             <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to summary
            </Button>
            <Card className="shadow-lg overflow-hidden">
                <CardHeader className="p-0">
                     <div className="flex flex-col md:flex-row gap-6 bg-muted/30 p-6">
                        <Image src={selectedHotel.image} alt={selectedHotel.name} width={200} height={200} className="rounded-lg object-cover w-full md:w-1/3 h-auto" data-ai-hint={selectedHotel.aiHint} />
                        <div className="flex-1">
                            <p className="text-sm text-muted-foreground">Your Stay at</p>
                            <CardTitle className="font-headline text-2xl mb-3">{selectedHotel.name}</CardTitle>
                            <div className="space-y-3 text-muted-foreground">
                                <div className="flex items-center gap-3">
                                    <Calendar className="w-5 h-5 text-primary"/> 
                                    <div>
                                        <p className="font-semibold text-foreground">
                                            {dates?.from && format(dates.from, 'EEE, dd MMM yyyy')} - {dates?.to && format(dates.to, 'EEE, dd MMM yyyy')}
                                        </p>
                                        <p className="text-sm">({numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'})</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-3">
                                    <User className="w-5 h-5 text-primary"/> 
                                    <div>
                                        <p className="font-semibold text-foreground">{guests} Guests in {rooms} {rooms > 1 ? 'Rooms' : 'Room'}</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                     </div>
                </CardHeader>
                <CardContent className="p-6">
                    <div className="space-y-8">
                        <div>
                             <h3 className="font-headline text-lg mb-4 flex items-center gap-2"><BedDouble className="w-5 h-5 text-primary"/> Hotel Stay</h3>
                             <div className="space-y-4 pl-7">
                                {roomEntries.length > 0 ? roomEntries.map(room => (
                                    <div key={room.id} className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{room.quantity}x {room.name}</p>
                                            <p className="text-sm text-muted-foreground">{numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'}</p>
                                        </div>
                                        <p className="font-semibold text-right">AED {(room.price * room.quantity * numberOfNights).toFixed(2)}</p>
                                    </div>
                                )) : <p className="text-muted-foreground text-sm">No rooms selected.</p>}

                                {hotelAddOnEntries.length > 0 && <Separator className="my-4"/>}

                                {hotelAddOnEntries.map(addOn => (
                                    <div key={addOn.id} className="flex justify-between items-start">
                                        <div>
                                            <p className="font-semibold">{addOn.quantity}x {addOn.title}</p>
                                        </div>
                                        <p className="font-semibold text-right">AED {(addOn.price * addOn.quantity).toFixed(2)}</p>
                                    </div>
                                ))}
                             </div>
                        </div>

                        {hasParkItems && (
                            <div>
                                <h3 className="font-headline text-lg mb-4 flex items-center gap-2"><Ticket className="w-5 h-5 text-primary"/> Park Fun</h3>
                                <div className="space-y-4 pl-7">
                                    {ticketEntries.map(ticket => (
                                        <div key={ticket.id} className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold">{ticket.quantity}x {ticket.title}</p>
                                            </div>
                                            <p className="font-semibold text-right">AED {(ticket.price * ticket.quantity).toFixed(2)}</p>
                                        </div>
                                    ))}

                                    {parkAddOnEntries.length > 0 && <Separator className="my-4"/>}

                                    {parkAddOnEntries.map(addOn => (
                                        <div key={addOn.id} className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold">{addOn.quantity}x {addOn.title}</p>
                                            </div>
                                            <p className="font-semibold text-right">AED {(addOn.price * addOn.quantity).toFixed(2)}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                    </div>

                    <Separator className="my-8"/>

                    <div className="max-w-sm ml-auto space-y-2">
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">Hotel Subtotal</p>
                            <p className="font-semibold text-foreground">AED {roomTotal.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">Hotel Add-ons</p>
                            <p className="font-semibold text-foreground">AED {hotelAddOnsTotal.toFixed(2)}</p>
                        </div>
                        {hasParkItems && <>
                         <div className="flex justify-between">
                            <p className="text-muted-foreground">Ticket Subtotal</p>
                            <p className="font-semibold text-foreground">AED {ticketTotal.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">Park Add-ons</p>
                            <p className="font-semibold text-foreground">AED {parkAddOnsTotal.toFixed(2)}</p>
                        </div>
                        </>}
                        <Separator className="my-2"/>
                         <div className="flex justify-between">
                            <p className="text-muted-foreground">Total Before Tax</p>
                            <p className="font-semibold text-foreground">AED {subTotal.toFixed(2)}</p>
                        </div>
                        <div className="flex justify-between">
                            <p className="text-muted-foreground">VAT (5%)</p>
                            <p className="font-semibold text-foreground">AED {vat.toFixed(2)}</p>
                        </div>
                        <Separator className="my-2"/>
                         <div className="flex justify-between items-center pt-2">
                            <p className="text-xl font-bold font-headline text-primary">Grand Total</p>
                            <p className="text-xl font-bold font-headline text-primary">AED {total.toFixed(2)}</p>
                        </div>
                    </div>

                </CardContent>
                 <CardFooter className="bg-muted/30 p-4 mt-6">
                    <p className="text-xs text-muted-foreground text-center w-full">
                        By proceeding, you agree to our Terms of Service and Privacy Policy. Cancellation policies may apply.
                    </p>
                </CardFooter>
            </Card>
        </div>
    );
}
