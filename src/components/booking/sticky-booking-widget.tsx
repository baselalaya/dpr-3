
"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, Users, Ticket, Edit2, Plus, Minus } from "lucide-react";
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
import { Separator } from "../ui/separator";

const parks = [
   { id: "all", name: "All Parks" },
  { id: "motiongate", name: "Motiongate™ Dubai" },
  { id: "realmadrid", name: "Real Madrid World" },
  { id: "legoland", name: "LEGOLAND® Dubai" },
  { id: "legoland_water", name: "LEGOLAND® Water Park" },
  { id: "neongalaxy", name: "Neon Galaxy" },
  { id: "riverland", name: "Riverland™ Dubai" },
];

type StickyBookingWidgetProps = {
  isVisible: boolean;
};

export default function StickyBookingWidget({ isVisible }: StickyBookingWidgetProps) {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const [selectedPark, setSelectedPark] = useState("all");

  const router = useRouter();

  useEffect(() => {
    setDate(new Date());
  }, []);

  const handleBooking = () => {
    router.push("/tickets");
  };

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }

  return (
    <div
      className={cn(
        "fixed bottom-0 left-0 right-0 z-50 w-full transition-transform duration-500 ease-in-out",
        isVisible ? "translate-y-0" : "translate-y-full"
      )}
    >
      <div className="container mx-auto px-4 pb-4 max-w-4xl">
        <div className="bg-background/90 backdrop-blur-xl border border-border rounded-full shadow-2xl p-3">
          <div className="flex items-center justify-between gap-4">
            
            <div className="flex-grow grid grid-cols-2 md:grid-cols-2 gap-2">
                <Select value={selectedPark} onValueChange={setSelectedPark}>
                    <SelectTrigger className="h-12 text-base rounded-full">
                        <Ticket className="mr-2 h-5 w-5 text-muted-foreground" />
                        <SelectValue placeholder="Select Park" />
                    </SelectTrigger>
                    <SelectContent>
                        {parks.map(park => (
                            <SelectItem key={park.id} value={park.id}>{park.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>

                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal h-12 text-base rounded-full"
                        >
                        <CalendarIcon className="mr-2 h-5 w-5 text-muted-foreground" />
                        {date ? format(date, "MMM dd, yyyy") : <span>Pick a date</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-xl mb-2">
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

            <div className="flex-shrink-0">
              <Button size="lg" className="h-12 text-base font-bold rounded-full px-6" onClick={handleBooking}>
                Book Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
