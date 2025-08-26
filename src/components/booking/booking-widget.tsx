"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, Ticket, Search, BedDouble, Star } from "lucide-react";
import { useRouter } from "next/navigation";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const router = useRouter();

  const handleBooking = () => {
    // In a real app, you would use the selected date and park.
    router.push("/confirmation");
  };

  return (
     <Tabs defaultValue="tickets" className="w-full max-w-5xl mx-auto">
      <TabsList className="grid w-full grid-cols-3 bg-transparent p-0 gap-2">
        <TabsTrigger value="tickets" className="h-16 text-lg font-headline rounded-t-2xl rounded-b-none border-b-0 data-[state=active]:bg-background data-[state=active]:shadow-lg relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 before:transition-transform before:duration-300 data-[state=active]:before:scale-x-100">
            <Ticket className="mr-2" />
            Day Tickets
        </TabsTrigger>
        <TabsTrigger value="hotels" className="h-16 text-lg font-headline rounded-t-2xl rounded-b-none border-b-0 data-[state=active]:bg-background data-[state=active]:shadow-lg relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 before:transition-transform before:duration-300 data-[state=active]:before:scale-x-100">
            <BedDouble className="mr-2" />
            Hotel Stays
        </TabsTrigger>
        <TabsTrigger value="passes" className="h-16 text-lg font-headline rounded-t-2xl rounded-b-none border-b-0 data-[state=active]:bg-background data-[state=active]:shadow-lg relative before:absolute before:bottom-0 before:left-0 before:w-full before:h-1 before:bg-primary before:scale-x-0 before:transition-transform before:duration-300 data-[state=active]:before:scale-x-100">
            <Star className="mr-2" />
            Annual Passes
        </TabsTrigger>
      </TabsList>
      <Card className="rounded-t-none rounded-b-2xl shadow-2xl z-10 relative">
        <CardContent className="p-6 md:p-8">
            <TabsContent value="tickets">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                    {/* Theme Park Selection */}
                    <div className="space-y-2 md:col-span-2">
                        <label htmlFor="park-select" className="text-sm font-semibold text-muted-foreground px-1">Where do you want to play?</label>
                        <Select defaultValue="all">
                            <SelectTrigger id="park-select" className="h-14 text-base rounded-full">
                                <div className="flex items-center gap-3 pl-2">
                                    <Ticket className="h-5 w-5 text-primary" />
                                    <SelectValue placeholder="Select a park" />
                                </div>
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="all">All Parks (Best Value)</SelectItem>
                                <SelectItem value="motiongate">Motiongate™ Dubai</SelectItem>
                                <SelectItem value="realmadrid">Real Madrid World</SelectItem>
                                <SelectItem value="legoland">LEGOLAND® Dubai</SelectItem>
                                <SelectItem value="legoland_water">LEGOLAND® Water Park</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    {/* Date Picker */}
                    <div className="space-y-2">
                        <label className="text-sm font-semibold text-muted-foreground px-1">When are you visiting?</label>
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal h-14 text-base rounded-full",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-3 ml-1 h-5 w-5" />
                                {date ? format(date, "PPP") : <span>Select a date</span>}
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0 rounded-xl">
                                <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                    </div>
                    
                    {/* Book Now Button */}
                    <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                        <Search className="mr-2 h-5 w-5" />
                        Find Tickets
                    </Button>
                </div>
            </TabsContent>
             <TabsContent value="hotels">
                <div className="text-center p-8">
                    <h3 className="font-headline text-2xl">Hotel Stays Coming Soon!</h3>
                    <p className="text-muted-foreground">We are working hard to bring you the best hotel packages.</p>
                </div>
            </TabsContent>
             <TabsContent value="passes">
                 <div className="text-center p-8">
                    <h3 className="font-headline text-2xl">Annual Passes Coming Soon!</h3>
                    <p className="text-muted-foreground">Get ready for a year of fun with our upcoming annual passes.</p>
                </div>
            </TabsContent>
        </CardContent>
      </Card>
    </Tabs>
  );
}
