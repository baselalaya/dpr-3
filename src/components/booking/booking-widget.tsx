
"use client";

import React, { useState, useEffect, useRef } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, ChevronDown, Ticket } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { usePark } from "@/context/park-context";
import { useIsMobile } from "@/hooks/use-mobile";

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
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";


const moreOptions = [
    { name: "Hotel Booking", href: "/hotels" },
    { name: "Groups", href: "#" },
    { name: "School Trips", href: "#" },
    { name: "Birthdays", href: "#" },
    { name: "Book A Venue", href: "#" },
    { name: "Sponsorships", href: "#" },
];

export default function BookingWidget() {
  const [date, setDate] = useState<Date | undefined>(undefined);
  const { parks, selectedPark, setSelectedParkById } = usePark();
  const isMobile = useIsMobile();
  const [isParkSelectorOpen, setIsParkSelectorOpen] = useState(false);
  const collapsibleContentRef = useRef<HTMLDivElement>(null);


  const displayParks = parks.filter(p => p.id !== 'dpr');
  const allParksOption = parks.find(p => p.id === 'all');
  
  const selectableParks = [
      ...(allParksOption ? [allParksOption] : []),
      ...displayParks.filter(p => p.id !== 'all')
  ];


  const router = useRouter();

  useEffect(() => {
    // Set date on client side to avoid hydration mismatch
    setDate(new Date());
  }, []);

  const handleBooking = () => {
    router.push("/tickets");
  };

  const handleParkSelection = (parkId: string) => {
    if (parkId === 'placeholder') return;
    setSelectedParkById(parkId);
    if(isMobile) {
        setIsParkSelectorOpen(false);
    }
  }

  const isParkSelected = (parkId: string) => {
      // 'dpr' is the default state representing 'all parks'
      if (selectedPark.id === 'dpr' && parkId === 'all') return true;
      return selectedPark.id === parkId;
  }

   const handleMobileParkSelectorClick = () => {
    if (!isParkSelectorOpen) {
      setTimeout(() => {
        collapsibleContentRef.current?.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
        });
      }, 100);
    }
  };

  const renderDesktopParkSelector = () => (
    <div className="grid grid-cols-9 w-full gap-1">
        {selectableParks.slice(0,8).map((park) => (
            <div
                key={park.id}
                className={cn(
                "flex flex-col items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group h-full",
                isParkSelected(park.id) ? "bg-white/80" : "hover:bg-white/40"
                )}
                onClick={() => handleParkSelection(park.id)}
            >
                <div className={cn("h-32 w-full flex items-center justify-center rounded-md transition-colors", isParkSelected(park.id) ? 'bg-white/50' : 'bg-transparent group-hover:bg-white/10')}>
                    <Image
                        src={park.logoColor}
                        alt={park.name}
                        width={120}
                        height={60}
                        className={cn(
                            "h-auto w-32 object-contain transition-all duration-300",
                            isParkSelected(park.id)
                            ? "opacity-100"
                            : "opacity-80 saturate-50 group-hover:opacity-100 group-hover:saturate-100"
                        )}
                    />
                </div>
            </div>
        ))}
         <div className="flex flex-col items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group h-full">
            <div className="h-32 w-full flex items-center justify-center rounded-md transition-colors bg-transparent">
                <Image
                    src="/images/alogo-1.png"
                    alt="Annual Pass"
                    width={120}
                    height={60}
                    className="h-auto w-32 object-contain opacity-80 group-hover:opacity-100"
                />
            </div>
        </div>
    </div>
  );

  const renderMobileParkSelector = () => (
     <Collapsible open={isParkSelectorOpen} onOpenChange={setIsParkSelectorOpen}>
        <CollapsibleTrigger asChild>
             <button className="w-full text-left p-4 rounded-lg border border-white/60 bg-white/70 hover:bg-white/90 transition-colors flex items-center gap-3" onClick={handleMobileParkSelectorClick}>
                <Image src={selectedPark.id === 'dpr' ? '/images/main-logo.svg' : selectedPark.logoColor} alt={selectedPark.name} width={100} height={40} className="h-8 w-auto object-contain" />
                <div className="flex-grow">
                    <p className="text-xs font-semibold text-muted-foreground">SELECTED PARK</p>
                    <p className="font-bold text-base text-foreground">
                       {selectedPark.id === 'dpr' ? 'All Parks' : selectedPark.name}
                    </p>
                </div>
                <ChevronDown className={cn("h-5 w-5 text-muted-foreground transition-transform", isParkSelectorOpen && "rotate-180")} />
            </button>
        </CollapsibleTrigger>
        <CollapsibleContent ref={collapsibleContentRef} className="mt-2 p-2 rounded-lg border border-white/60 bg-white/50">
             <div className="grid grid-cols-2 gap-2">
                 {selectableParks.map((park) => (
                    <div
                        key={park.id}
                        className={cn(
                        "flex flex-col items-center justify-center rounded-lg transition-all duration-200 cursor-pointer group h-full p-2",
                        isParkSelected(park.id) ? "bg-white/80" : "hover:bg-white/40"
                        )}
                        onClick={() => handleParkSelection(park.id)}
                    >
                         <Image
                            src={park.logoColor}
                            alt={park.name}
                            width={120}
                            height={60}
                            className="h-20 w-auto object-contain"
                        />
                    </div>
                ))}
             </div>
        </CollapsibleContent>
    </Collapsible>
  );

  const renderDesktopControls = () => (
     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 w-full">
        <div className="md:col-span-1">
            <Select value={selectedPark.id === 'dpr' ? 'placeholder' : selectedPark.id} onValueChange={handleParkSelection}>
                <SelectTrigger className="w-full h-14 text-base rounded-full bg-white/70 border-white/60 text-foreground hover:bg-white/90">
                    <SelectValue placeholder="Choose your Experience" />
                </SelectTrigger>
                <SelectContent>
                    <SelectItem value="placeholder" disabled>Choose your Experience</SelectItem>
                    {selectableParks.map((park) => (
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
        <div className="md:col-span-1 flex items-center gap-2">
            <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                Book Now
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 text-lg font-bold rounded-full w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link href="#">
                    Annual Pass
                </Link>
            </Button>
        </div>
     </div>
  );

  const renderMobileControls = () => (
    <div className="w-full flex flex-col gap-4">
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
        <div className="grid grid-cols-2 gap-2">
            <Button size="lg" className="h-14 text-lg font-bold rounded-full w-full" onClick={handleBooking}>
                Book Now
            </Button>
            <Button asChild variant="outline" size="lg" className="h-14 text-lg font-bold rounded-full w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                <Link href="#">
                    Annual Pass
                </Link>
            </Button>
        </div>
    </div>
  );


  return (
      <Card className="w-full max-w-6xl mx-auto rounded-2xl shadow-2xl z-10 relative border border-white/20 bg-white/70 backdrop-blur-md">
        <CardContent className="p-4">
          <div className="space-y-4">
              { isMobile ? renderMobileParkSelector() : renderDesktopParkSelector() }

              <div className="items-center pt-4 flex">
                 { isMobile ? renderMobileControls() : renderDesktopControls() }
              </div>
             <Separator className="bg-white/20"/>
            <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-foreground">
              <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2">
                  {moreOptions.map((option, index) => (
                      <React.Fragment key={option.name}>
                         <Link href={option.href} className="hover:underline transition-colors hover:text-primary">
                            {option.name}
                        </Link>
                         {index < moreOptions.length -1 && <Separator orientation="vertical" className="h-4 w-px bg-foreground/30" />}
                      </React.Fragment>
                  ))}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
  );
}

    

    

    