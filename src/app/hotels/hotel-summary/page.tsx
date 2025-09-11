
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Calendar, User, BedDouble, PlusCircle, Building, Ticket } from "lucide-react";
import { format } from "date-fns";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";


const ParkBenefits = () => {
    const { numberOfNights } = useHotelBooking();

    const getBenefitText = () => {
        if (numberOfNights >= 3) {
            return 'Your stay includes complimentary Multi-Park Access for each guest throughout their stay.';
        }
        if (numberOfNights === 2) {
            return 'Your stay includes complimentary access to any Two Parks for each guest throughout their stay.';
        }
        return 'Your stay includes a complimentary Pick a Park Ticket for each guest.';
    }

    return (
        <div className="pl-7 mt-4">
            <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-4">
                <Ticket className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
                <div>
                    <p className="font-semibold text-green-800">Park Access Included!</p>
                    <p className="text-sm text-green-700">{getBenefitText()}</p>
                </div>
            </div>
        </div>
    )
}

type BoardType = 'halfBoard' | 'fullBoard' | 'allInclusive';

const boardNames: Record<BoardType, string> = {
    halfBoard: 'Half Board',
    fullBoard: 'Full Board',
    allInclusive: 'All-Inclusive',
};

export default function HotelSummaryPage() {
    const router = useRouter();
    const { 
        selectedHotel, 
        dates, 
        adults,
        children,
        infants,
        rooms,
        roomEntries,
        hotelAddOnEntries,
        numberOfNights,
        roomTotal,
        hotelAddOnsTotal,
        subTotal,
        vat,
        total,
        selectedRoomBoards,
        agreedToTerms,
        setAgreedToTerms
    } = useHotelBooking();

    if (!selectedHotel) {
        // Ideally, redirect or show a message if the hotel is not selected
        return (
            <div className="max-w-6xl mx-auto text-center">
                <Card>
                    <CardHeader>
                        <CardTitle>Booking Incomplete</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>Please select a hotel to see your booking summary.</p>
                        <Button onClick={() => router.push('/hotels')} className="mt-4">
                            <ArrowLeft className="mr-2 h-4 w-4" /> Start Over
                        </Button>
                    </CardContent>
                </Card>
            </div>
        );
    }
    
    const totalGuests = adults + children;

    const getRoomPrice = (room: (typeof roomEntries)[0]) => {
        const boardType = selectedRoomBoards[room.id] || 'halfBoard';
        return room.boardPrices[boardType];
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="md:col-span-2">
                <Card className="shadow-lg overflow-hidden">
                    <CardHeader className="p-0">
                        <div className="flex flex-col md:flex-row gap-6 bg-muted/30 p-4 md:p-6">
                            <Image src={selectedHotel.image} alt={selectedHotel.name} width={200} height={200} className="rounded-lg object-cover w-full md:w-1/3 h-auto" data-ai-hint={selectedHotel.aiHint} />
                            <div className="flex-1">
                                <p className="text-sm text-muted-foreground">Your Stay at</p>
                                <CardTitle className="font-headline text-xl md:text-2xl mb-3">{selectedHotel.name}</CardTitle>
                                <div className="space-y-3 text-muted-foreground">
                                    <div className="flex items-center gap-3">
                                        <Calendar className="w-5 h-5 text-primary"/> 
                                        <div>
                                            <p className="font-semibold text-foreground text-sm md:text-base">
                                                {dates?.from && format(dates.from, 'EEE, dd MMM yyyy')} - {dates?.to && format(dates.to, 'EEE, dd MMM yyyy')}
                                            </p>
                                            <p className="text-xs md:text-sm">({numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'})</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-3">
                                        <User className="w-5 h-5 text-primary"/> 
                                        <div>
                                            <p className="font-semibold text-foreground text-sm md:text-base">{totalGuests} Guest(s) in {rooms} Room(s)</p>
                                            <p className="text-xs md:text-sm">{adults} Adult(s), {children} Child(ren){infants > 0 && `, ${infants} Infant(s)`}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </CardHeader>
                    <CardContent className="p-4 md:p-6">
                        <div className="space-y-8">
                            <div>
                                <h3 className="font-headline text-lg mb-4 flex items-center gap-2"><BedDouble className="w-5 h-5 text-primary"/> Hotel Stay & Add-ons</h3>
                                <div className="space-y-4 pl-7">
                                    {roomEntries.length > 0 ? roomEntries.map(room => (
                                        <div key={room.id} className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold">{room.quantity}x {room.name}</p>
                                                <p className="text-sm text-muted-foreground">
                                                  {boardNames[selectedRoomBoards[room.id] || 'halfBoard']} &bull; {numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'}
                                                </p>
                                            </div>
                                            <p className="font-semibold text-right flex items-center gap-1.5">
                                                <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                                {(getRoomPrice(room) * room.quantity * numberOfNights).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </p>
                                        </div>
                                    )) : <p className="text-muted-foreground text-sm">No rooms selected.</p>}

                                    {hotelAddOnEntries.length > 0 && <Separator className="my-4"/>}

                                    {hotelAddOnEntries.map(addOn => (
                                        <div key={addOn.id} className="flex justify-between items-start">
                                            <div>
                                                <p className="font-semibold">{addOn.quantity}x {addOn.title}</p>
                                            </div>
                                            <p className="font-semibold text-right flex items-center gap-1.5">
                                                <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                                {(addOn.price * addOn.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                            
                            <ParkBenefits />

                        </div>
                    </CardContent>
                    <CardFooter className="bg-muted/30 p-4 mt-6">
                       <div className="flex items-center space-x-2">
                          <Checkbox id="terms-hotel" checked={agreedToTerms} onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)} />
                          <label
                            htmlFor="terms-hotel"
                            className="text-xs text-muted-foreground"
                          >
                            By proceeding, you agree to our{' '}
                            <Link href="#" className="underline hover:text-primary">
                              Terms of Service
                            </Link>{' '}
                            and{' '}
                            <Link href="#" className="underline hover:text-primary">
                              Privacy Policy
                            </Link>
                            . Cancellation policies may apply.
                          </label>
                        </div>
                    </CardFooter>
                </Card>
            </div>
            <div className="md:col-span-1">
                <div className="space-y-6 sticky top-24">
                     <Card>
                        <CardHeader>
                            <CardTitle className="font-headline">Promocode</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex gap-2">
                                <Input placeholder="Gift or promo code" />
                                <Button variant="secondary">Apply</Button>
                            </div>
                        </CardContent>
                    </Card>
                    <Card>
                        <CardHeader>
                            <CardTitle className="font-headline text-xl">Totals</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <div className="flex justify-between text-sm md:text-base">
                                <p className="text-muted-foreground">Hotel Subtotal</p>
                                <p className="font-semibold text-foreground flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                    {roomTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            <div className="flex justify-between text-sm md:text-base">
                                <p className="text-muted-foreground">Hotel Add-ons</p>
                                <p className="font-semibold text-foreground flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                    {hotelAddOnsTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            <Separator className="my-2"/>
                            <div className="flex justify-between text-sm md:text-base">
                                <p className="text-muted-foreground">Total Before Tax</p>
                                <p className="font-semibold text-foreground flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                    {subTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            <div className="flex justify-between text-sm md:text-base">
                                <p className="text-muted-foreground">VAT (5%)</p>
                                <p className="font-semibold text-foreground flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={14} height={14} />
                                    {vat.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                            <Separator className="my-2"/>
                            <div className="flex justify-between items-center pt-2">
                                <p className="text-lg md:text-xl font-bold font-headline text-primary">Grand Total</p>
                                <p className="text-lg md:text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                                    <Image src="/images/currency.svg" alt="AED" width={18} height={18} />
                                    {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                                </p>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
