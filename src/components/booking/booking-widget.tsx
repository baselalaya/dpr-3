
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

  const [ticketDate, setTicketDate] = useState<Date | undefined>(new Date());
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
  const currentParkSelection = selectableParks.find(p => p.id === selectedParkId);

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

  const renderHotelSelector = () => {
    const hotelLogos: { [key: string]: string } = {
        'trex-glamping': 'https://dpruat.prod.acquia-sites.com/sites/default/files/trex-img.png',
        'lapita': '/images/lapita-logo-color.png',
        'legoland': '/images/legoland.png',
    };

    const hotelSelectedLogos: { [key: string]: string } = {
        'trex-glamping': 'https://dpruat.prod.acquia-sites.com/sites/default/files/trex-img.png',
        'lapita': '/images/lapita-logo.png', // White logo for selected state
        'legoland': '/images/legoland-white.svg', // White logo for selected state
    }


    return (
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
                    src={isHotelSelected(hotel.id) ? hotelSelectedLogos[hotel.id] : hotelLogos[hotel.id]}
                    alt={hotel.name}
                    width={100}
                    height={50}
                    className={cn(
                        "h-16 w-auto object-contain",
                        !isHotelSelected(hotel.id) && (hotel.id === 'lapita' || hotel.id === 'legoland') ? "" : "brightness-0 invert",
                         isHotelSelected(hotel.id) && "brightness-0 invert-0"
                    )}
                    data-ai-hint={hotel.aiHint}
                />
            </div>
        ))}
        </div>
    </div>
  )};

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
         <div className="md:col-span-2 grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Select value={selectedParkId} onValueChange={handleParkSelection}>
                <SelectTrigger className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-auto">
                    <Image src="/images/all-parks-icon.svg" width={24} height={24} alt="All Parks" className="h-6 w-6 text-primary"/>
                    <div className="flex-grow">
                        <p className="text-xs font-semibold text-muted-foreground">CHOOSE THEME PARKS</p>
                        <p className="font-bold text-sm">
                            <SelectValue placeholder="Choose your experience" />
                        </p>
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {selectableParks.map(park => (
                        <SelectItem key={park.id} value={park.id}>{park.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <Popover>
                <PopoverTrigger asChild>
                    <button className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-auto">
                        <CalendarIcon className="h-5 w-5 text-primary" />
                        <div className="flex-grow">
                            <p className="text-xs font-semibold text-muted-foreground">DATE OF VISIT</p>
                            <p className="font-bold text-sm">
                                {ticketDate ? format(ticketDate, "dd MMM yyyy") : <span>DD/MM/YYYY</span>}
                            </p>
                        </div>
                        <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    </button>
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
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <Popover>
                        <PopoverTrigger asChild>
                            <button className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-auto">
                                <CalendarIcon className="h-5 w-5 text-primary" />
                                <div className="flex-grow">
                                    <p className="text-xs font-semibold text-muted-foreground">CHECK-IN / CHECK-OUT</p>
                                    <p className="font-bold text-sm">
                                        {hotelDates?.from ? (
                                            hotelDates.to ? (
                                            <>
                                                {format(hotelDates.from, "dd MMM yyyy")} -{" "}
                                                {format(hotelDates.to, "dd MMM yyyy")}
                                            </>
                                            ) : (
                                            format(hotelDates.from, "dd MMM yyyy")
                                            )
                                        ) : (
                                            <span>Select your dates</span>
                                        )}
                                    </p>
                                </div>
                                <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0" align="start">
                            <Calendar
                            mode="range"
                            defaultMonth={hotelDates?.from}
                            selected={hotelDates}
                            onSelect={setHotelDates}
                            numberOfMonths={2}
                            disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                            />
                        </PopoverContent>
                    </Popover>

                    <Popover>
                        <PopoverTrigger asChild>
                                <button className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-auto">
                                <User className="h-5 w-5 text-primary" />
                                <div className="flex-grow">
                                    <p className="text-xs font-semibold text-muted-foreground">GUESTS & ROOMS</p>
                                    <p className="font-bold text-sm">
                                        {totalGuests} Guest{totalGuests > 1 && 's'} in {rooms} Room{rooms > 1 && 's'}
                                    </p>
                                </div>
                                    <ChevronDown className="h-5 w-5 text-muted-foreground" />
                            </button>
                        </PopoverTrigger>
                        <PopoverContent className="w-80 p-4 space-y-4" align="center">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Adults</p>
                                        <p className="text-xs text-muted-foreground">Age 13+</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setAdults(Math.max(1, adults - 1)); }}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{adults}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setAdults(adults + 1); }}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <Separator />
                                <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Children</p>
                                        <p className="text-xs text-muted-foreground">Age 3-12</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setChildren(Math.max(0, children - 1)); }}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{children}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setChildren(children + 1); }}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <User className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Infants</p>
                                        <p className="text-xs text-muted-foreground">Below 3</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setInfants(Math.max(0, infants - 1)); }}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{infants}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setInfants(infants + 1); }}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                            <Separator />
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <BedDouble className="h-5 w-5 text-muted-foreground" />
                                    <div>
                                        <p className="font-semibold">Rooms</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setRooms(Math.max(1, rooms - 1)); }}><Minus className="h-4 w-4" /></Button>
                                    <span className="text-lg font-bold w-10 text-center">{rooms}</span>
                                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={(e) => { e.preventDefault(); setRooms(rooms + 1); }}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </PopoverContent>
                    </Popover>
                 </div>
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

    

    
