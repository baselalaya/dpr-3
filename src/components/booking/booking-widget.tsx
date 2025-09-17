
"use client";

import React, { useState, useEffect } from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon, User, Plus, Minus, BedDouble, ChevronDown } from "lucide-react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { usePark } from "@/context/park-context";
import { useHotelBooking } from "@/context/hotel-booking-context";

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
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
import { Collapsible, CollapsibleTrigger, CollapsibleContent } from "@/components/ui/collapsible";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Separator } from "@/components/ui/separator";
import { hotels as allHotels } from "@/lib/hotel-data";


export default function BookingWidget() {
  const [bookingType, setBookingType] = useState<'tickets' | 'hotels'>('tickets');

  const [ticketDate, setTicketDate] = useState<Date | undefined>(undefined);
  const { parks, selectedPark, setSelectedParkById } = usePark();

  const { 
    dates: hotelDates, 
    setDates: setHotelDates, 
    adults, setAdults, 
    children, setChildren, 
    infants, setInfants, 
    rooms, setRooms,
    selectHotel,
    selectedHotel: currentlySelectedHotel
  } = useHotelBooking();
  const totalGuests = adults + children;

  const isMobile = useIsMobile();
  
  const displayParks = parks.filter(p => p.id !== 'dpr');
  const allParksOption = parks.find(p => p.id === 'all');
  
  const selectableParks = [
      ...(allParksOption ? [allParksOption] : []),
      ...displayParks.filter(p => p.id !== 'all')
  ];

  const router = useRouter();

  const handleTicketBooking = () => {
    router.push("/tickets");
  };

  const handleHotelBooking = () => {
    router.push("/hotels/select-hotel");
  };

  const handleHotelSelection = (hotelId: string) => {
    selectHotel(hotelId);
    router.push(`/hotels/${hotelId}`);
  };

  const handleParkSelection = (parkId: string) => {
    if (parkId === 'placeholder') return;
    setSelectedParkById(parkId);
  }

  const selectedParkId = selectedPark.id === 'dpr' ? 'all' : selectedPark.id;

  const isParkSelected = (parkId: string) => {
    return selectedParkId === parkId;
  }

  const hotelsToShow = allHotels.filter(hotel => ['trex-glamping', 'lapita', 'legoland'].includes(hotel.id));

  const isHotelSelected = (hotelId: string) => {
    return currentlySelectedHotel?.id === hotelId;
  }
  
  const renderDesktopParkSelector = () => (
    <div className="bg-black/90 rounded-t-lg p-3">
        <div className="flex flex-nowrap gap-2">
        {selectableParks.map(park => (
            <div 
                key={park.id}
                onClick={() => handleParkSelection(park.id)}
                className={cn(
                    "flex flex-col items-center justify-center rounded-md p-2 cursor-pointer transition-all duration-200 h-24 flex-1",
                    isParkSelected(park.id) ? "bg-white" : "hover:bg-white/20"
                )}
            >
                <Image 
                    src={isParkSelected(park.id) ? park.logoColor : park.logo}
                    alt={park.name}
                    width={80}
                    height={40}
                    className="h-14 w-auto object-contain"
                />
            </div>
        ))}
        </div>
    </div>
  );

  const renderHotelSelector = () => (
     <div className="bg-black/90 rounded-t-lg p-3">
        <div className="flex flex-nowrap gap-2">
        {hotelsToShow.map(hotel => (
            <div 
                key={hotel.id}
                onClick={() => handleHotelSelection(hotel.id)}
                className={cn(
                    "flex flex-col items-center justify-center rounded-md p-2 cursor-pointer transition-all duration-200 h-24 flex-1 hover:bg-white/20",
                    isHotelSelected(hotel.id) && "bg-white"
                )}
            >
                <Image 
                    src={hotel.image}
                    alt={hotel.name}
                    width={80}
                    height={40}
                    className={cn(
                        "h-14 w-auto object-contain rounded",
                         !isHotelSelected(hotel.id) && hotel.id === 'lapita' && "brightness-0 invert"
                    )}
                />
            </div>
        ))}
        </div>
    </div>
  );

  const renderMobileParkSelector = () => (
    <Collapsible>
        <CollapsibleTrigger className="w-full">
            <div className="flex items-center justify-between rounded-lg bg-muted p-3">
                <div className="flex items-center gap-3">
                    <Image 
                        src={selectedPark.logoColor}
                        alt={selectedPark.name}
                        width={100}
                        height={40}
                        className="h-10 w-auto object-contain"
                    />
                </div>
                <ChevronDown className="h-5 w-5 text-muted-foreground transition-transform data-[state=open]:rotate-180" />
            </div>
        </CollapsibleTrigger>
        <CollapsibleContent>
             <div className="grid grid-cols-2 gap-2 mt-2">
                {selectableParks.map(park => (
                    <div 
                        key={park.id}
                        onClick={() => handleParkSelection(park.id)}
                        className={cn(
                            "flex flex-col items-center justify-center rounded-lg p-2 cursor-pointer transition-all duration-200 h-24",
                             isParkSelected(park.id) ? "bg-white ring-2 ring-primary" : "bg-muted"
                        )}
                    >
                        <Image 
                            src={park.logoColor}
                            alt={park.name}
                            width={80}
                            height={40}
                            className="h-14 w-auto object-contain"
                        />
                    </div>
                ))}
            </div>
        </CollapsibleContent>
    </Collapsible>
  )

  const ticketsWidget = (
    <>
      <div className="md:p-0">
        {isMobile ? (
          <div className="p-4">
            {renderMobileParkSelector()}
          </div>
        ) : (
          renderDesktopParkSelector()
        )}
      </div>
      
      <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 items-end gap-4">
        <div className="md:col-span-2 grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="w-full">
                <label className="text-sm font-semibold mb-2 block">Choose Theme Parks</label>
                <div className="relative">
                     <Select value={selectedParkId} onValueChange={handleParkSelection}>
                        <SelectTrigger className={cn(
                            "w-full justify-start text-left font-normal h-14 text-base rounded-lg bg-muted border-none text-foreground hover:bg-muted/80 hover:text-foreground pl-10",
                        )}>
                            <div className="absolute inset-y-0 left-0 flex items-center pl-3 pointer-events-none">
                                <Image src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/all-parks-icon.svg" width={20} height={20} alt="All Parks"/>
                            </div>
                            <SelectValue placeholder="Choose your experience" />
                        </SelectTrigger>
                        <SelectContent>
                            {selectableParks.map(park => (
                                <SelectItem key={park.id} value={park.id}>{park.name}</SelectItem>
                            ))}
                        </SelectContent>
                    </Select>
                </div>
            </div>

            <div className="w-full">
                <label className="text-sm font-semibold mb-2 block">Date of Visit</label>
                <Popover>
                    <PopoverTrigger asChild>
                        <Button
                        variant={"outline"}
                        className={cn(
                            "w-full justify-start text-left font-normal h-14 text-base rounded-lg bg-muted border-none text-foreground hover:bg-muted/80 hover:text-foreground",
                            !ticketDate && "text-muted-foreground"
                        )}
                        >
                        <CalendarIcon className="mr-3 ml-1 h-5 w-5 text-primary" />
                        {ticketDate ? format(ticketDate, "dd/MM/yyyy") : <span>DD/MM/YYYY</span>}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0 rounded-xl">
                        <Calendar
                        mode="single"
                        selected={ticketDate}
                        onSelect={setTicketDate}
                        disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                        initialFocus
                        />
                    </PopoverContent>
                </Popover>
            </div>
        </div>
            
        <div className="w-full">
            <Button size="lg" className="h-14 text-lg font-bold rounded-lg w-full" onClick={handleTicketBooking}>
                Book Now
            </Button>
        </div>
      </div>
    </>
  );

  const hotelsWidget = (
     <>
        <div className="md:p-0">
            {isMobile ? (
                 <div className="p-4">
                    {/* Add mobile hotel selector if needed */}
                 </div>
            ) : (
                renderHotelSelector()
            )}
        </div>
        <div className="p-4 md:p-6 grid grid-cols-1 md:grid-cols-3 items-end gap-4">
            <div className="md:col-span-2">
                <p className="text-center text-muted-foreground">Select a hotel above to start your booking or</p>
            </div>
             <Button size="lg" className="h-14 text-lg font-bold rounded-lg w-full" onClick={handleHotelBooking}>
                Explore All Stays
            </Button>
        </div>
     </>
  );


  return (
      <Card className="w-full mx-auto rounded-xl shadow-2xl z-10 relative border-none bg-background">
        <Tabs value={bookingType} onValueChange={(value) => setBookingType(value as 'tickets' | 'hotels')} className="w-full">
            <div className="p-4 pb-0">
                <TabsList className="grid w-full grid-cols-2 h-12">
                    <TabsTrigger value="tickets" className="text-base h-full">Tickets</TabsTrigger>
                    <TabsTrigger value="hotels" className="text-base h-full">Hotels</TabsTrigger>
                </TabsList>
            </div>
            <TabsContent value="tickets">
                {ticketsWidget}
            </TabsContent>
            <TabsContent value="hotels">
                {hotelsWidget}
            </TabsContent>
        </Tabs>
      </Card>
  );
}

    