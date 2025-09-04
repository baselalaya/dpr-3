
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Home, BedDouble, Calendar, User, Wifi, Car, Shield, Wheelchair, MapPin, Wind, Utensils, Tv, Coffee, HandPlatter, Sparkles, ConciergeBell, ShowerHead } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { format } from "date-fns";
import { AirConditioning, Bbq, Buggy, Parking } from "@/components/icons/trex-amenity-icons";

const amenities = [
    { icon: AirConditioning, text: 'Air Conditioning' },
    { icon: Bbq, text: 'Outdoor BBQ Grill' },
    { icon: Wifi, text: 'Complimentary WiFi' },
    { icon: Tv, text: 'In-room entertainment/TV' },
    { icon: Coffee, text: 'Complimentary Breakfast' },
    { icon: HandPlatter, text: 'In-room Dining Options' },
    { icon: Sparkles, text: 'Daily Housekeeping' },
    { icon: ConciergeBell, text: 'Concierge Service' },
    { icon: ShowerHead, text: 'Private Washroom' },
];

const transportAndAccess = [
    { icon: Buggy, title: 'Buggy Shuttle Services', details: ['From arrival point to tent/villa', 'To & from Dubai Parks™ and Resorts theme parks'] },
    { icon: Parking, title: 'Parking', details: ['Dedicated private parking for Premium Tents', 'Onsite shared parking for all other accommodations'] },
    { icon: Shield, title: 'Safety', details: ['24/7 security, emergency call buttons, and first-aid trained staff onsite'] },
    { icon: Wheelchair, title: 'Wheelchair Accessible', details: ['Wheelchair access to tents and facilities'] },
];

export default function HotelConfirmationPage() {
    const { 
        selectedHotel, 
        dates, 
        adults,
        children,
        infants,
        roomEntries,
        numberOfNights,
        total,
        rooms
    } = useHotelBooking();

  const totalGuests = adults + children + infants;
  const isTrex = selectedHotel?.id === 'trex-glamping';

  // Fallback data for when context might be empty (e.g., page refresh)
  const displayHotel = selectedHotel || { name: "Your Amazing Hotel", image: "https://picsum.photos/400/300", aiHint: "hotel room" };
  const displayRoom = roomEntries[0] || { name: 'Your Comfortable Room', quantity: 1 };
  const displayTotal = total || 0;

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <Card className="max-w-4xl mx-auto overflow-hidden shadow-lg border-2 border-green-500">
          <CardHeader className="bg-green-50 text-center p-6">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-3xl font-headline text-green-800">Booking Confirmed!</CardTitle>
            <CardDescription className="text-green-700">
              Your hotel booking details have been sent to your email address.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <div className="space-y-8">

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                <div className="md:col-span-2">
                    <Image src={displayHotel.image} alt={displayHotel.name} width={400} height={300} className="rounded-lg object-cover w-full h-full" data-ai-hint={displayHotel.aiHint} />
                </div>
                <div className="md:col-span-3 space-y-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Your stay at</p>
                        <h2 className="text-2xl font-bold font-headline">{displayHotel.name}</h2>
                        <p className="text-muted-foreground">Order Number: <span className="font-semibold text-foreground">DP-H-87654321</span></p>
                    </div>
                    <Separator/>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                        <div className="flex items-start gap-3">
                            <Calendar className="w-5 h-5 text-primary mt-1" />
                            <div>
                                <p className="font-semibold text-foreground">Check-in / out</p>
                                <p className="text-muted-foreground">
                                    {dates?.from ? format(dates.from, 'dd MMM') : 'N/A'} - {dates?.to ? format(dates.to, 'dd MMM yyyy') : 'N/A'}
                                    <br/>({numberOfNights} {numberOfNights > 1 ? 'nights' : 'night'})
                                </p>
                            </div>
                        </div>
                         <div className="flex items-start gap-3">
                            <User className="w-5 h-5 text-primary mt-1" />
                            <div>
                                <p className="font-semibold text-foreground">Guests</p>
                                <p className="text-muted-foreground">{totalGuests} Guest(s)</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3">
                            <BedDouble className="w-5 h-5 text-primary mt-1" />
                            <div>
                                <p className="font-semibold text-foreground">Rooms</p>
                                <p className="text-muted-foreground">{rooms} {rooms > 1 ? 'Rooms' : 'Room'}</p>
                            </div>
                        </div>
                    </div>
                </div>
              </div>
              
              <div className="space-y-4">
                  <h3 className="font-headline text-lg font-semibold text-foreground">Your Accommodation</h3>
                  <div className="rounded-lg border p-4">
                     {roomEntries.map(room => (
                      <div key={room.id} className="flex items-start justify-between">
                        <div className="flex items-center gap-4">
                          <BedDouble className="w-6 h-6 text-primary" />
                          <div>
                            <p className="font-semibold">{room.quantity}x {room.name}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
              </div>

            {isTrex && (
                <div className="space-y-6 pt-4" style={{ backgroundColor: '#F0EACC', padding: '2rem', borderRadius: '0.5rem', margin: '-1rem' }}>
                    <div className="relative">
                        <Image src="/images/leaf-divider.svg" alt="divider" width={500} height={30} className="absolute -top-12 left-1/2 -translate-x-1/2 w-full h-auto" />
                    </div>
                    <div>
                        <h3 className="font-headline text-xl font-bold text-center mb-6 text-green-900">In-room Amenities</h3>
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4 text-center">
                            {amenities.map(amenity => (
                                <div key={amenity.text} className="flex flex-col items-center gap-2">
                                    <div className="w-16 h-16 rounded-full bg-green-800 flex items-center justify-center text-white">
                                        <amenity.icon className="w-8 h-8" />
                                    </div>
                                    <p className="text-sm font-semibold text-green-900">{amenity.text}</p>
                                </div>
                            ))}
                        </div>
                    </div>

                    <Separator className="bg-green-800/20"/>

                    <div>
                        <h3 className="font-headline text-xl font-bold text-center mb-6 text-green-900">Transportation &amp; Accessibility</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
                            {transportAndAccess.map(item => (
                                <div key={item.title} className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-full bg-green-800 flex-shrink-0 flex items-center justify-center text-white mt-1">
                                        <item.icon className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h4 className="font-headline font-bold text-green-900">{item.title}</h4>
                                        <ul className="list-disc list-inside text-sm text-green-900/80">
                                            {item.details.map(detail => <li key={detail}>{detail}</li>)}
                                        </ul>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    
                    <Separator className="bg-green-800/20"/>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-green-900">
                        <div className="text-center md:text-left">
                            <h4 className="font-headline text-lg font-bold">Check-in &amp; Check-out</h4>
                            <ul className="list-disc list-inside mt-2 inline-block text-left">
                                <li>Check-in: 3:00 PM</li>
                                <li>Check-out: 12:00 PM</li>
                                <li className="text-xs">Early check-in/late check-out available upon request (subject to availability)</li>
                            </ul>
                        </div>
                        <div className="text-center md:text-right">
                             <h4 className="font-headline text-lg font-bold flex items-center justify-center md:justify-end gap-2"><MapPin className="w-5 h-5"/> Location</h4>
                             <p>Dubai Parks™ and Resorts</p>
                        </div>
                    </div>

                    <div className="relative">
                        <Image src="/images/leaf-divider-bottom.svg" alt="divider" width={500} height={30} className="absolute -bottom-12 left-1/2 -translate-x-1/2 w-full h-auto" />
                    </div>

                </div>
            )}


              <Separator />
               <div className="flex justify-end">
                    <p className="text-xl font-bold font-headline text-primary flex items-center justify-end gap-2">Total Paid: 
                        <span className="w-32 inline-block text-right flex items-center gap-1.5">
                            <Image src="/images/currency.svg" alt="AED" width={16} height={16} /> {displayTotal.toFixed(2)}
                        </span>
                    </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 p-6 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="w-full sm:w-auto flex-grow">
              <Download className="mr-2 h-4 w-4" />
              Download Voucher (PDF)
            </Button>
             <Button size="lg" variant="outline" className="w-full sm:w-auto flex-grow" asChild>
                <Link href="/">
                    <Home className="mr-2 h-4 w-4" />
                    Back to Home
                </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
