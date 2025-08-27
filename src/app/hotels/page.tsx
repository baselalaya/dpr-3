
"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, User, Plus, Minus, BedDouble } from "lucide-react";
import { format } from "date-fns";
import { useHotelBooking } from "@/context/hotel-booking-context";

export default function SelectDatesAndGuestsPage() {
    const router = useRouter();
    const { dates, setDates, guests, setGuests, rooms, setRooms } = useHotelBooking();

    const handleFindHotels = () => {
        router.push('/select-hotel');
    };

    return (
        <div className="max-w-4xl mx-auto">
            <div className="text-center mb-8">
                <h1 className="text-3xl md:text-4xl font-headline font-bold">
                  Find Your Perfect Stay
                </h1>
                <p className="mt-2 text-muted-foreground">
                  Select your dates and number of guests to begin.
                </p>
            </div>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">Select Dates & Guests</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className="w-full justify-start text-left font-normal h-14 text-base"
                                >
                                <CalendarIcon className="mr-3 ml-1 h-5 w-5" />
                                {dates?.from ? (
                                    dates.to ? (
                                    <>
                                        {format(dates.from, "LLL dd, y")} -{" "}
                                        {format(dates.to, "LLL dd, y")}
                                    </>
                                    ) : (
                                    format(dates.from, "LLL dd, y")
                                    )
                                ) : (
                                    <span>Pick your check-in and check-out dates</span>
                                )}
                                </Button>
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
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                                <User className="h-6 w-6 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold">Guests</p>
                                    <p className="text-xs text-muted-foreground">Adults & Children</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(Math.max(1, guests - 1))}><Minus className="h-4 w-4" /></Button>
                                <span className="text-lg font-bold w-10 text-center">{guests}</span>
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(guests + 1)}><Plus className="h-4 w-4" /></Button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between p-3 border rounded-lg">
                            <div className="flex items-center gap-3">
                                <BedDouble className="h-6 w-6 text-muted-foreground" />
                                <div>
                                    <p className="font-semibold">Rooms</p>
                                    <p className="text-xs text-muted-foreground">No. of rooms</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-2">
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setRooms(Math.max(1, rooms - 1))}><Minus className="h-4 w-4" /></Button>
                                <span className="text-lg font-bold w-10 text-center">{rooms}</span>
                                <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setRooms(rooms + 1)}><Plus className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    </div>
                     <Button size="lg" className="w-full h-12 text-lg" onClick={handleFindHotels}>Find Hotels</Button>
                </CardContent>
            </Card>
        </div>
    );
}
