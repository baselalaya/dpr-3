
"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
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
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";


const moreOptions = [
    { name: "Hotel Booking", href: "/hotels" },
    { name: "Groups", href: "#" },
    { name: "School Trips", href: "#" },
    { name: "Birthdays", href: "#" },
    { name: "Book A Venue", href: "#" },
    { name: "Sponsorships", href: "#" },
    { name: "Annual Pass", href: "#" },
];

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const { parks, selectedPark, setSelectedParkById } = usePark();
  const displayParks = parks.filter(p => p.id !== 'dpr' && p.id !== 'all' && p.id !== 'riverland' && p.id !== 'trex-glamping');
  const riverlandPark = parks.find(p => p.id === 'riverland');
  const trexPark = parks.find(p => p.id === 'trex-glamping');
  const allParks = parks.find(p => p.id === 'all');

  const testParks = [
      ...(allParks ? [allParks] : []),
      ...displayParks,
      ...(trexPark ? [trexPark] : []),
      ...(riverlandPark ? [riverlandPark] : [])
  ].slice(0,9);


  const router = useRouter();

  useEffect(() => {
    // Set date on client side to avoid hydration mismatch
    setDate(new Date());
  }, []);

  const handleBooking = () => {
    router.push("/tickets");
  };

  const handleParkSelection = (parkId: string) => {
    setSelectedParkById(parkId);
  }

  const isParkSelected = (parkId: string) => {
      if (selectedPark.id === 'dpr' && parkId === 'all') return true;
      return selectedPark.id === parkId;
  }

  return (
      <Card className="w-full max-w-6xl mx-auto rounded-2xl shadow-2xl z-10 relative border border-white/20 bg-white/30 backdrop-blur-md">
        <CardContent className="p-4">
          <div className="space-y-4">
              <div className="grid grid-cols-9 w-full gap-1">
                  {testParks.map((park, index) => (
                      <div
                          key={`${park.id}-${index}`}
                          className={cn(
                          "flex flex-col items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group h-full",
                           isParkSelected(park.id) ? "bg-white/80" : "hover:bg-white/40"
                          )}
                          onClick={() => handleParkSelection(park.id)}
                      >
                          <div className={cn("h-28 w-full flex items-center justify-center rounded-md p-2 transition-colors", isParkSelected(park.id) ? 'bg-white/50' : 'bg-transparent group-hover:bg-white/10')}>
                              <Image
                                src={isParkSelected(park.id) ? park.logoColor : park.logo}
                                alt={park.name}
                                width={120}
                                height={60}
                                className={cn("h-16 w-auto object-contain", !isParkSelected(park.id) && "brightness-0 invert")}
                              />
                          </div>
                      </div>
                  ))}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-center pt-4">
                <div className="md:col-span-2">
                     <Select value={selectedPark.id === 'dpr' ? 'all' : selectedPark.id} onValueChange={handleParkSelection}>
                      <SelectTrigger className="h-14 text-base rounded-full bg-white/70 border-white/60 text-foreground placeholder:text-foreground/80 focus:ring-primary-foreground hover:bg-white/90 hover:text-foreground">
                          <SelectValue placeholder="Select a park" />
                      </SelectTrigger>
                      <SelectContent>
                          {parks.filter(p=>p.id !=='dpr' && p.id !== 'trex-glamping' && p.id !== 'riverland').map(park => (
                              <SelectItem key={park.id} value={park.id}>{park.name}</SelectItem>
                          ))}
                      </SelectContent>
                  </Select>
                </div>
                <div className="md:col-span-1">
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal h-14 text-base rounded-full bg-white/70 border-white/60 text-foreground hover:bg-white/90 hover:text-foreground",
                                !date && "text-foreground/80"
                            )}
                            >
                            <CalendarIcon className="mr-3 ml-1 h-5 w-5" />
                            {date ? format(date, "MMM dd, yyyy") : <span>Pick a date</span>}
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
                <div className="md:col-span-2">
                  <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                      Book Now
                  </Button>
                </div>
            </div>
             <Separator className="bg-white/20"/>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-foreground">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                  {moreOptions.map((option, index) => (
                      <React.Fragment key={option.name}>
                        {option.name === 'Annual Pass' ? (
                             <Badge variant="secondary" className="text-sm">
                                <Link href={option.href} className="hover:opacity-80 transition-opacity">
                                    {option.name}
                                </Link>
                            </Badge>
                        ) : (
                             <Link href={option.href} className="hover:underline transition-colors hover:text-primary">
                                {option.name}
                            </Link>
                        )}
                         
                          {index < moreOptions.length - 1 && <Separator orientation="vertical" className="h-4 w-px bg-foreground/30" />}
                      </React.Fragment>
                  ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
  );
}
