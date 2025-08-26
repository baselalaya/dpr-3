
"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Search, Users, Plus, Minus } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";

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

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedPark, setSelectedPark] = useState("all");
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors] = useState(0);

  const router = useRouter();

  const handleBooking = () => {
    // In a real app, you would use the selected date and park.
    router.push("/confirmation");
  };

  const totalGuests = adults + children + seniors;

  return (
      <Card className="w-full max-w-5xl mx-auto rounded-2xl shadow-2xl z-10 relative border border-white/20 bg-white/10 backdrop-blur-md">
        <CardContent className="p-6">
          <div className="space-y-4">
              <div className="grid grid-cols-7 gap-2">
                  {parks.map((park) => (
                      <div 
                        key={park.id} 
                        className={cn(
                          "flex flex-col items-center justify-center p-2 rounded-lg transition-all duration-200 cursor-pointer group",
                          selectedPark === park.id ? "bg-white/25" : "hover:bg-white/10"
                        )}
                        onClick={() => setSelectedPark(park.id)}
                      >
                          <div className="h-16 w-full flex items-center justify-center bg-white/5 rounded-md p-2 group-hover:bg-white/10 transition-colors">
                            <Image 
                              src={park.logo} 
                              alt={park.name} 
                              width={100} 
                              height={50} 
                              className="h-10 w-auto object-contain"
                              style={{filter: selectedPark !== park.id ? 'brightness(0) invert(1)' : 'none'}}
                             />
                          </div>
                      </div>
                  ))}
              </div>
                <div className="grid grid-cols-1 md:grid-cols-10 gap-4 items-center">
                  <div className="md:col-span-3">
                       <Select value={selectedPark} onValueChange={setSelectedPark}>
                        <SelectTrigger className="h-14 text-base rounded-full bg-black/20 border-white/30 text-white placeholder:text-white/80 focus:ring-white">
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
                                  "w-full justify-start text-left font-normal h-14 text-base rounded-full bg-black/20 border-white/30 text-white hover:text-white hover:bg-black/30 focus:ring-white",
                                  !date && "text-white/80"
                              )}
                              >
                              <CalendarIcon className="mr-3 ml-1 h-5 w-5" />
                              {date ? format(date, "PPP") : <span>Pick a date</span>}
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
                            className="w-full justify-start text-left font-normal h-14 text-base rounded-full bg-black/20 border-white/30 text-white hover:text-white hover:bg-black/30 focus:ring-white"
                            >
                            <Users className="mr-3 ml-1 h-5 w-5" />
                            <span>{totalGuests} Guest{totalGuests > 1 ? 's' : ''}</span>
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
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setAdults(Math.max(1, adults - 1))}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{adults}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setAdults(adults + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                             <Separator />
                             <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Children</p>
                                    <p className="text-sm text-muted-foreground">Ages 3-11</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setChildren(Math.max(0, children - 1))}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{children}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setChildren(children + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                             <Separator />
                             <div className="flex items-center justify-between">
                                <div>
                                    <p className="font-semibold">Seniors</p>
                                    <p className="text-sm text-muted-foreground">Ages 60+</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setSeniors(Math.max(0, seniors - 1))}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{seniors}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setSeniors(seniors + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                           </div>
                        </PopoverContent>
                    </Popover>
                  </div>
                  <div className="md:col-span-3">
                    <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                        <Search className="mr-3 h-5 w-5" />
                        Find Tickets
                    </Button>
                  </div>
              </div>
          </div>
        </CardContent>
      </Card>
  );
}
