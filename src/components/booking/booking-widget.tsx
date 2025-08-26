"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, Ticket, Search } from "lucide-react";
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
import { Card } from "@/components/ui/card";

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const router = useRouter();

  const handleBooking = () => {
    // In a real app, you would use the selected date and park.
    router.push("/confirmation");
  };

  return (
    <Card className="w-full max-w-5xl mx-auto shadow-2xl rounded-2xl bg-background/80 backdrop-blur-sm border-white/20 border text-foreground overflow-hidden">
        <div className="p-4 md:p-6">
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
        </div>
    </Card>
  );
}
