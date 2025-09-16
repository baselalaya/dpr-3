
"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { usePark } from "@/context/park-context";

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


export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const { parks, selectedPark, setSelectedParkById } = usePark();
  
  const displayParks = parks.filter(p => p.id !== 'dpr');
  const allParksOption = parks.find(p => p.id === 'all');
  
  const selectableParks = [
      ...(allParksOption ? [allParksOption] : []),
      ...displayParks.filter(p => p.id !== 'all')
  ];

  const router = useRouter();

  useEffect(() => {
    // Set date on client side to avoid hydration mismatch
    // In a real app, you might want to default to today or not have a default.
    // For this example, let's not set a default date to match the placeholder.
  }, []);

  const handleBooking = () => {
    router.push("/tickets");
  };

  const handleParkSelection = (parkId: string) => {
    if (parkId === 'placeholder') return;
    setSelectedParkById(parkId);
  }

  const selectedParkId = selectedPark.id === 'dpr' ? 'all' : selectedPark.id;

  return (
      <Card className="w-full max-w-4xl mx-auto rounded-xl shadow-2xl z-10 relative border-none bg-background">
        <CardContent className="p-4 md:p-6">
          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
            
            <div className="md:col-span-2">
                <label className="text-sm font-semibold mb-2 block">Choose Theme Parks</label>
                <Select value={selectedParkId} onValueChange={handleParkSelection}>
                    <SelectTrigger className="h-14 text-base rounded-lg bg-muted border-none text-foreground justify-start">
                        <Image src="/images/all-parks-icon.svg" width={24} height={24} alt="All Parks" className="mr-3"/>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        {selectableParks.map(park => (
                            <SelectItem key={park.id} value={park.id}>
                                <div className="flex items-center gap-3">
                                    {park.id === 'all' && <Image src="/images/all-parks-icon.svg" width={20} height={20} alt="All Parks"/>}
                                    <span>{park.name}</span>
                                </div>
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            <div className="md:col-span-2">
                <label className="text-sm font-semibold mb-2 block">Date of Visit</label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal h-14 text-base rounded-lg bg-muted border-none text-foreground hover:bg-muted/80 hover:text-foreground",
                            !date && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-3 ml-1 h-5 w-5 text-primary" />
                        {date ? format(date, "dd/MM/yyyy") : <span>DD/MM/YYYY</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-xl">
                        <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        disabled={(d) => d < new Date(new Date().setDate(new Date().getDate()))}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
            
            <div className="md:col-span-1">
                 <Button size="lg" className="h-14 text-lg font-bold rounded-lg w-full" onClick={handleBooking}>
                    Book Now
                </Button>
            </div>

          </div>
        </CardContent>
      </Card>
  );
}
