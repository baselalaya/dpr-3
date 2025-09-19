
"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar as CalendarIcon, User, Plus, Minus, BedDouble, ChevronDown } from "lucide-react";
import { format } from "date-fns";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";
import { useIsMobile } from "@/hooks/use-mobile";

export default function SelectDatesAndGuestsPage() {
    const router = useRouter();
    const { dates, setDates, adults, setAdults, children, setChildren, infants, setInfants, rooms, setRooms } = useHotelBooking();
    const totalGuests = adults + children;
    const isMobile = useIsMobile();

    const handleFindHotels = () => {
        router.push('/hotels/select-hotel');
    };

    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-foreground">
                  Your Awesome Stay Awaits
                </h1>
                <p className="mt-2 text-muted-foreground text-sm md:text-base">
                  Select your dates and number of guests to find the perfect hotel.
                </p>
            </div>
            <Card className="shadow-2xl rounded-2xl">
                <CardContent className="p-4 md:p-6 lg:p-8">
                    <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
                        
                        <Popover>
                            <PopoverTrigger asChild>
                                <button className="lg:col-span-2 w-full text-left p-3 md:p-4 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3">
                                    <CalendarIcon className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                                    <div className="flex-grow">
                                        <p className="text-xs font-semibold text-muted-foreground">CHECK-IN / CHECK-OUT</p>
                                        <p className="font-bold text-sm md:text-base">
                                            {dates?.from ? (
                                                dates.to ? (
                                                <>
                                                    {format(dates.from, "dd MMM yyyy")} -{" "}
                                                    {format(dates.to, "dd MMM yyyy")}
                                                </>
                                                ) : (
                                                format(dates.from, "dd MMM yyyy")
                                                )
                                            ) : (
                                                <span>Select your dates</span>
                                            )}
                                        </p>
                                    </div>
                                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                mode="range"
                                defaultMonth={dates?.from}
                                selected={dates}
                                onSelect={setDates}
                                numberOfMonths={2}
                                disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                                />
                            </PopoverContent>
                        </Popover>

                        <Popover>
                            <PopoverTrigger asChild>
                                 <button className="lg:col-span-2 w-full text-left p-3 md:p-4 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3">
                                    <User className="h-5 w-5 md:h-6 md:w-6 text-primary" />
                                    <div className="flex-grow">
                                        <p className="text-xs font-semibold text-muted-foreground">GUESTS & ROOMS</p>
                                        <p className="font-bold text-sm md:text-base">
                                            {totalGuests} Guest{totalGuests > 1 && 's'} in {rooms} Room{rooms > 1 && 's'}
                                        </p>
                                    </div>
                                     <ChevronDown className="h-5 w-5 text-muted-foreground" />
                                </button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80 p-4 space-y-4" align="center">
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <User className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="font-semibold">Adults</p>
                                            <p className="text-xs text-muted-foreground">Age 13+</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setAdults(Math.max(1, adults - 1)); }}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{adults}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setAdults(adults + 1); }}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                                <Separator />
                                 <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <User className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="font-semibold">Children</p>
                                            <p className="text-xs text-muted-foreground">Age 3-12</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setChildren(Math.max(0, children - 1)); }}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{children}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setChildren(children + 1); }}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <User className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="font-semibold">Infants</p>
                                            <p className="text-xs text-muted-foreground">Below 3</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setInfants(Math.max(0, infants - 1)); }}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{infants}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setInfants(infants + 1); }}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                                <Separator />
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <BedDouble className="h-5 w-5 text-muted-foreground" />
                                        <div>
                                            <p className="font-semibold">Rooms</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setRooms(Math.max(1, rooms - 1)); }}><Minus className="h-4 w-4" /></Button>
                                        <span className="text-lg font-bold w-10 text-center">{rooms}</span>
                                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setRooms(rooms + 1); }}><Plus className="h-4 w-4" /></Button>
                                    </div>
                                </div>
                            </PopoverContent>
                        </Popover>
                        
                        {!isMobile && (
                            <Button size="lg" className="w-full h-auto text-base md:text-lg lg:col-span-1" onClick={handleFindHotels}>Find Hotels</Button>
                        )}
                    </div>
                </CardContent>
            </Card>

            <p className="text-center text-muted-foreground mt-6 px-6">
                All our hotel stays include complimentary access to our theme parks.
                <br />
                The longer you stay, the more parks you get to play in!
            </p>

        </div>
    );
}
