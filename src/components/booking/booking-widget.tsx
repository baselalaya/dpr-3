"use client";

import React, { useState } from "react";
import Image from "next/image";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown, Sparkles } from "lucide-react";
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
import { Separator } from "@/components/ui/separator";

const parksTabs = [
    { id: "all", name: "Dubai Parks and Resorts", logo: "https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg", isMain: true },
    { id: "motiongate", name: "Motiongate™ Dubai", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/motiongate-dubai/logo/mg-logo-color-small.svg" },
    { id: "realmadrid", name: "Real Madrid World", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/real-madrid-world/logo/rmw-logo-v-small.svg" },
    { id: "legoland", name: "LEGOLAND® Dubai", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/legoland-dubai/logos/ll-logo-small.svg" },
    { id: "legoland_water", name: "LEGOLAND® Water Park", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/legoland-water-park/logos/llwp-logo-small.svg" },
    { id: "riverland", name: "Riverland™ Dubai", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/riverland-dubai/logo/riverland-logo-horizontal.svg" },
    { id: "neongalaxy", name: "Neon Galaxy", logo: "https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/parks/neon-galaxy/neongalaxy-logo-with-strapline.svg" },
];

const moreOptionsLinks = ["Annual Pass", "Groups", "School Trips", "Birthdays", "Hotel Booking", "Book A Venue", "Sponsorships"];


export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const router = useRouter();

  const handleBooking = () => {
    // In a real app, you would use the selected date and park.
    router.push("/confirmation");
  };

  return (
    <div className="w-full max-w-5xl mx-auto shadow-2xl rounded-2xl bg-white text-foreground overflow-hidden">
        {/* Park Tabs */}
        <div className="bg-gray-800 p-2 flex items-stretch">
            {parksTabs.map(tab => (
                 <button key={tab.id} className={cn("flex-1 p-2 flex items-center justify-center hover:bg-gray-700/50 rounded-md transition-colors",
                    tab.isMain && "bg-white hover:bg-white"
                 )}>
                     <Image src={tab.logo} alt={tab.name} width={tab.isMain ? 120: 80} height={40} className={cn("object-contain h-10", !tab.isMain && "brightness-0 invert")}/>
                 </button>
            ))}
        </div>

        <div className="p-4 md:p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-end">
                {/* Theme Park Selection */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-muted-foreground">Choose Theme Parks</label>
                    <Select defaultValue="all">
                        <SelectTrigger className="h-14 text-base">
                             <div className="flex items-center gap-2">
                                <Sparkles className="h-5 w-5 text-primary" />
                                <SelectValue placeholder="Select a park" />
                            </div>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="all">All Parks</SelectItem>
                            <SelectItem value="motiongate">Motiongate™ Dubai</SelectItem>
                            <SelectItem value="realmadrid">Real Madrid World</SelectItem>
                            <SelectItem value="legoland">LEGOLAND® Dubai</SelectItem>
                            <SelectItem value="legoland_water">LEGOLAND® Water Park</SelectItem>
                        </SelectContent>
                    </Select>
                </div>

                {/* Date Picker */}
                <div className="space-y-2">
                    <label className="text-sm font-semibold text-muted-foreground">Date of Visit</label>
                    <Popover>
                        <PopoverTrigger asChild>
                            <Button
                            variant={"outline"}
                            className={cn(
                                "w-full justify-start text-left font-normal h-14 text-base",
                                !date && "text-muted-foreground"
                            )}
                            >
                            <CalendarIcon className="mr-2 h-5 w-5" />
                            {date ? format(date, "PPP") : <span>DD/MM/YYYY</span>}
                            </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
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
                <Button size="lg" className="h-14 text-lg font-bold" onClick={handleBooking}>
                    Book Now
                </Button>
            </div>
        </div>

        {/* More Options */}
        <div className="bg-gray-900 text-white p-3">
            <div className="flex items-center justify-center flex-wrap gap-x-4 gap-y-2">
                 <span className="font-bold text-sm">More Options:</span>
                 {moreOptionsLinks.map((link, index) => (
                    <React.Fragment key={link}>
                        <a href="#" className="text-sm hover:underline text-gray-300 hover:text-white">
                            {link}
                        </a>
                        {index < moreOptionsLinks.length - 1 && <Separator orientation="vertical" className="h-4 bg-gray-600" />}
                    </React.Fragment>
                 ))}
            </div>
        </div>
    </div>
  );
}
