
"use client";

import React, { useState } from "react";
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
} from "@/components/ui/select";
import { Card } from "@/components/ui/card";
import { useIsMobile } from "@/hooks/use-mobile";
import { Separator } from "@/components/ui/separator";
import Link from "next/link";
import { Label } from "@/components/ui/label";
import { hotels as allHotels } from "@/lib/hotel-data";
import { useHotelBooking } from "@/context/hotel-booking-context";


export default function BookingWidgetV2() {
  const [ticketDate, setTicketDate] = useState<Date | undefined>(new Date());
  const { parks, selectedPark, setSelectedParkById } = usePark();
  const { selectHotel } = useHotelBooking();

  const isMobile = useIsMobile();
  
  const displayParks = parks.filter(p => p.id !== 'dpr');
  const allParksOption = parks.find(p => p.id === 'all');
  
  const selectableParks = [
      ...(allParksOption ? [allParksOption] : []),
      ...displayParks.filter(p => p.id !== 'all' && p.id !== 'placeholder'),
      parks.find(p => p.id === 'placeholder')
  ].filter(Boolean) as (typeof parks[0])[];

  const router = useRouter();

  const handleTicketBooking = () => {
    router.push("/tickets");
  };

  const handleParkSelection = (parkId: string) => {
    if (parkId === 'placeholder') return;
    setSelectedParkById(parkId);
  }

  const handleHotelSelection = (hotelId: string) => {
    selectHotel(hotelId);
    router.push(`/hotel-info/${hotelId}`);
  };

  const selectedParkId = selectedPark.id === 'dpr' ? 'all' : selectedPark.id;

  const isParkSelected = (parkId: string) => {
    return selectedParkId === parkId;
  }
  
  const hotelsToShow = allHotels.filter(hotel => ['trex-glamping', 'lapita', 'legoland'].includes(hotel.id));

  const hotelLogos: { [key: string]: {color: string, white: string} } = {
        'trex-glamping': { color: '/images/t-rex-color.svg', white: '/images/trex-logo.svg' },
        'lapita': { color: '/images/lapita-logo-color.png', white: '/images/lapita-logo.png'},
        'legoland': { color: '/images/legoland-color.svg', white: '/images/legoland-white.svg' },
  };

  const footerLinks = [
    { name: "Dining", href: "#" },
    { name: "Add-Ons", href: "/add-ons" },
    { name: "Birthdays", href: "#" },
    { name: "School Trips", href: "#" },
    { name: "Book a Venue", href: "#" },
    { name: "Groups", href: "#" },
    { name: "Sponsorship", href: "#" },
  ];

  return (
    <div className="relative">
      <div className="container mx-auto">
        <div className="bg-gradient-to-r from-secondary to-primary pt-2.5 rounded-t-xl">
            <div className="mx-auto">
                <div className="hidden md:block">
                    <div className="relative bg-black/90 rounded-t-lg flex flex-col md:flex-row items-center py-4 shadow-inner">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
                    {/* Parks Section */}
                    <div className="flex-1 w-full relative z-10">
                        <Label className="text-white/70 font-bold text-xs mb-1 block text-center md:text-left pl-2">EXPLORE OUR PARKS</Label>
                        <div className="flex flex-wrap md:flex-nowrap px-2">
                        {selectableParks.map(park => (
                            <div 
                                key={park.id}
                                onClick={() => handleParkSelection(park.id)}
                                className={cn(
                                    "flex-1 flex flex-col items-center justify-center rounded-md p-2 cursor-pointer transition-all duration-200 h-24",
                                    isParkSelected(park.id) ? "bg-white" : "hover:bg-white/20"
                                )}
                            >
                                <Image 
                                    src={isParkSelected(park.id) ? park.logoColor : park.logo}
                                    alt={park.name}
                                    width={110}
                                    height={50}
                                    className="h-full w-auto object-contain max-w-[110px]"
                                />
                            </div>
                        ))}
                        </div>
                    </div>

                    <Separator orientation={isMobile ? "horizontal" : "vertical"} className={cn("bg-white/20 relative z-10", isMobile ? "w-full h-px my-2" : "h-24 w-px mx-2")} />

                    {/* Hotels Section */}
                    <div className="flex-1 w-full relative z-10">
                        <Label className="text-white/70 font-bold text-xs mb-1 block text-center md:text-left pl-2">STAY WITH US</Label>
                        <div className="flex flex-wrap md:flex-nowrap">
                        {hotelsToShow.map(hotel => (
                            <div 
                                key={hotel.id}
                                onClick={() => handleHotelSelection(hotel.id)}
                                className={cn(
                                    "flex-1 flex flex-col items-center justify-center rounded-md p-2 cursor-pointer transition-all duration-200 h-24 hover:bg-white/20"
                                )}
                            >
                                <Image 
                                    src={hotelLogos[hotel.id as keyof typeof hotelLogos].white}
                                    alt={hotel.name}
                                    width={110}
                                    height={60}
                                    className="h-full w-auto object-contain max-w-[110px]"
                                    data-ai-hint={hotel.aiHint}
                                />
                            </div>
                        ))}
                        </div>
                    </div>
                    </div>
                </div>
            </div>
        </div>
      </div>
      <div className="container mx-auto relative z-10">
        <Card className="w-full max-w-6xl mx-auto rounded-b-2xl shadow-2xl z-10 relative border-none overflow-visible rounded-t-none">
            <div className="bg-background rounded-b-xl p-4 md:px-4 md:pt-6 md:pb-6">
                <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-4">
                    <div className="md:col-span-8 grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <Select value={selectedParkId} onValueChange={handleParkSelection}>
                            <SelectTrigger className="w-full text-left px-3 py-2 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-14">
                                <Image src="/images/all-parks-icon.svg" width={20} height={20} alt="All Parks" className="h-5 w-5 text-primary"/>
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
                                <button className="w-full text-left px-3 py-2 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-14">
                                    <CalendarIcon className="h-5 w-5 text-primary" />
                                    <div className="flex-grow">
                                        <p className="text-xs font-semibold text-muted-foreground">DATE OF VISIT</p>
                                        <p className="font-bold text-sm">
                                            {ticketDate ? format(ticketDate, "dd MMM yyyy") : <span>DD/MM/YYYY</span>}
                                        </p>
                                    </div>
                                    <ChevronDown className="h-4 w-4 text-muted-foreground" />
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
                    
                    <div className="md:col-span-4 grid grid-cols-2 items-center gap-2">
                        <Button size="lg" className="h-14 text-base font-bold rounded-lg w-full" onClick={handleTicketBooking}>
                            Find Tickets
                        </Button>
                        <Button size="lg" variant="outline" className="h-14 text-base font-bold rounded-lg w-full border-primary text-primary hover:bg-primary hover:text-primary-foreground" asChild>
                            <Link href="#">Annual Pass</Link>
                        </Button>
                    </div>
                </div>
                
                <Separator className="my-4" />

                <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
                    {footerLinks.map(link => (
                        <Link key={link.name} href={link.href} className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">
                            {link.name}
                        </Link>
                    ))}
                </div>
            </div>
        </Card>
      </div>
    </div>
  );
}
