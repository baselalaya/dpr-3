"use client";

import React, { useState } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Search } from "lucide-react";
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
import { Card, CardContent } from "@/components/ui/card";

const parks = [
  {
    id: "motiongate",
    name: "Motiongate™ Dubai",
    logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/motiongate-dubai/logo/mg-logo-color-small.svg",
  },
  {
    id: "realmadrid",
    name: "Real Madrid World",
    logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/real-madrid-world/logo/rmw-logo-v-small.svg",
  },
  {
    id: "legoland",
    name: "LEGOLAND® Dubai",
    logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/legoland-dubai/logos/ll-logo-small.svg",
  },
  {
    id: "legoland_water",
    name: "LEGOLAND® Water Park",
    logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/legoland-water-park/logos/llwp-logo-small.svg",
  },
   {
    id: "all",
    name: "All Parks",
    logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg",
  },
];

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedPark, setSelectedPark] = useState("all");
  const router = useRouter();

  const handleBooking = () => {
    // In a real app, you would use the selected date and park.
    router.push("/confirmation");
  };

  return (
      <Card className="w-full max-w-5xl mx-auto rounded-2xl shadow-2xl z-10 relative">
        <CardContent className="p-6 md:p-8">
          <div className="space-y-6">
              <div>
                  <label className="text-sm font-semibold text-muted-foreground px-1 mb-4 block">Where do you want to play?</label>
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
                      {parks.map((park) => (
                          <button key={park.id} onClick={() => setSelectedPark(park.id)} className={cn("flex flex-col items-center justify-center p-3 rounded-lg border-2 transition-all duration-200", selectedPark === park.id ? "border-primary bg-primary/10 scale-105" : "border-transparent hover:bg-muted")}>
                              <Image src={park.logo} alt={park.name} width={100} height={50} className="h-12 object-contain" />
                              <span className={cn("text-xs font-semibold mt-2", selectedPark === park.id ? "text-primary" : "text-muted-foreground")}>{park.name.replace('™ Dubai', '').replace('® Dubai', '').replace('® Water Park', ' WP')}</span>
                          </button>
                      ))}
                  </div>
              </div>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
                  <div className="space-y-2 md:col-span-3">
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
                  <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                      <Search className="mr-2 h-5 w-5" />
                      Find Tickets
                  </Button>
              </div>
          </div>
        </CardContent>
      </Card>
  );
}
