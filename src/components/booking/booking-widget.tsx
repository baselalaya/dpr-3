
"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, Plus, Minus, Ticket } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";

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

const parks = [
   {
    id: "all",
    name: "All Parks",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg",
  },
  {
    id: "motiongate",
    name: "Motiongate™ Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/motiongate.png",
  },
  {
    id: "realmadrid",
    name: "Real Madrid World",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/realmadrid_0.svg",
  },
  {
    id: "legoland",
    name: "LEGOLAND® Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-dubai-park_0.svg",
  },
  {
    id: "legoland_water",
    name: "LEGOLAND® Water Park",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-water-park_5.svg",
  },
    {
    id: "neongalaxy",
    name: "Neon Galaxy",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/neon-gallaxy.svg",
  },
    {
    id: "riverland",
    name: "Riverland™ Dubai",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/riverland.svg",
  },
];

const moreOptions = [
    { name: "Annual Pass", href: "#" },
    { name: "Groups", href: "#" },
    { name: "School Trips", href: "#" },
    { name: "Birthdays", href: "#" },
    { name: "Hotel Booking", href: "#" },
    { name: "Book A Venue", href: "#" },
    { name: "Sponsorships", href: "#" },
];

type BookingWidgetProps = {
  adults: number;
  children: number;
  seniors: number;
  onGuestsChange: (adults: number, children: number, seniors: number) => void;
};

export default function BookingWidget({ adults, children, seniors, onGuestsChange }: BookingWidgetProps) {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [selectedPark, setSelectedPark] = useState("all");
  
  const router = useRouter();

  const handleBooking = () => {
    router.push("/confirmation");
  };

  const totalGuests = adults + children + seniors;

  return (
      <Card className="w-full max-w-5xl mx-auto rounded-2xl shadow-2xl z-10 relative border border-white/20 bg-white/30 backdrop-blur-md">
        <CardContent className="p-6">
          <div className="space-y-4">
              <div className="grid grid-cols-7 gap-2">
                  {parks.map((park) => (
                      <div
                        key={park.id}
                        className={cn(
                          "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 cursor-pointer group",
                          selectedPark === park.id ? "bg-white/80" : "hover:bg-white/40"
                        )}
                        onClick={() => setSelectedPark(park.id)}
                      >
                          <div className={cn("h-16 w-full flex items-center justify-center rounded-md p-2 group-hover:bg-white/20 transition-colors", selectedPark === park.id ? 'bg-white/50' : 'bg-black/10')}>
                            <Image
                              src={park.logo}
                              alt={park.name}
                              width={100}
                              height={50}
                              className="h-10 w-auto object-contain"
                              style={{filter: selectedPark !== park.id && park.id !== 'all' ? 'brightness(0) invert(1)' : 'none'}}
                             />
                          </div>
                      </div>
                  ))}
              </div>
                <div className="grid grid-cols-1 md:grid-cols-10 gap-4 items-center">
                  <div className="md:col-span-3">
                       <Select value={selectedPark} onValueChange={setSelectedPark}>
                        <SelectTrigger className="h-14 text-base rounded-full bg-white/70 border-white/60 text-foreground placeholder:text-foreground/80 focus:ring-primary-foreground hover:bg-white/90 hover:text-foreground">
                            <SelectValue placeholder="Select a park" />
                        </SelectTrigger>
                        <SelectContent>
                            {parks.map(park => (
                                <SelectItem key={park.id} value={park.id}>{park.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                  </div>
                  <div className="md:col-span-2">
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
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant={"outline"}
                            className="w-full justify-start text-left font-normal h-14 text-base rounded-full bg-white/70 border-white/60 text-foreground hover:bg-white/90 hover:text-foreground"
                            >
                            <Users className="mr-3 ml-1 h-5 w-5" />
                            <span>{totalGuests} Guest{totalGuests !== 1 ? 's' : ''}</span>
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 rounded-xl">
                           <div className="space-y-4 p-2">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Adults</p>
                                    <p className="text-sm text-muted-foreground">Ages 12+</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(Math.max(1, adults - 1), children, seniors)}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{adults}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(adults + 1, children, seniors)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                             <Separator />
                             <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Children</p>
                                    <p className="text-sm text-muted-foreground">Ages 3-11</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(adults, Math.max(0, children - 1), seniors)}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{children}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(adults, children + 1, seniors)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                             <Separator />
                             <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Seniors</p>
                                    <p className="text-sm text-muted-foreground">Ages 60+</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(adults, children, Math.max(0, seniors - 1))}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{seniors}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => onGuestsChange(adults, children, seniors + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                           </div>
                        </PopoverContent>
                    </Popover>
                  </div>
                  <div className="md:col-span-3">
                    <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                        Book Now
                    </Button>
                  </div>
              </div>
               <Separator className="bg-white/20"/>
              <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-foreground">
                <span className="font-bold">More Options:</span>
                <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                    {moreOptions.map((option, index) => (
                        <React.Fragment key={option.name}>
                            <Link href={option.href} className="hover:underline transition-colors hover:text-primary">
                                {option.name}
                            </Link>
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
