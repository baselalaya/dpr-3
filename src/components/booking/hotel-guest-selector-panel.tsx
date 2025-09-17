
"use client";

import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarIcon, User, Plus, Minus, BedDouble, ChevronDown, Building, ShoppingCart } from "lucide-react";
import { useHotelBooking, BoardType } from "@/context/hotel-booking-context";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { format } from "date-fns";
import Image from "next/image";

const boardNames: Record<BoardType, string> = {
    halfBoard: 'Half Board',
    fullBoard: 'Full Board',
    allInclusive: 'All-Inclusive',
};

export function HotelGuestSelectorPanel() {
    const { 
        dates, setDates, 
        adults, setAdults, 
        children, setChildren, 
        infants, setInfants, 
        rooms, setRooms,
        selectedHotel,
        roomEntries,
        updateRoomQuantity
    } = useHotelBooking();

    return (
        <div className="flex flex-col gap-4 p-4 max-w-sm">
             <Popover>
                <PopoverTrigger asChild>
                    <button className="w-full text-left p-3 rounded-lg border hover:bg-muted transition-colors flex items-center gap-3 h-auto">
                        <CalendarIcon className="h-5 w-5 text-primary" />
                        <div className="flex-grow">
                            <p className="text-xs font-semibold text-muted-foreground">CHECK-IN / CHECK-OUT</p>
                            <p className="font-bold text-sm">
                                {dates?.from ? (
                                    dates.to ? (
                                    <>
                                        {format(dates.from, "dd MMM yyyy")} -{" "}
                                        {format(dates.to, "dd MMM yyyy")}
                                    </>
                                    ) : (
                                    format(dates.from, "dd MMM yyyy")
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
                    defaultMonth={dates?.from}
                    selected={dates}
                    onSelect={setDates}
                    numberOfMonths={1}
                    disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                    />
                </PopoverContent>
            </Popover>

            

            {selectedHotel && (
                <div className="p-4 space-y-4 rounded-lg border">
                    <div className="flex items-center gap-3">
                        <Building className="h-5 w-5 text-muted-foreground" />
                        <h3 className="font-semibold">{selectedHotel.name}</h3>
                    </div>
                    
                    {roomEntries.length > 0 ? (
                        <div className="space-y-3">
                            <Separator />
                            {roomEntries.map(room => {
                                const [originalRoomId, boardType] = room.id.split('_');
                                return (
                                    <div key={room.id} className="flex justify-between items-center text-sm">
                                        <div className="flex-grow mr-4">
                                            <p className="font-medium">{room.name}</p>
                                            <p className="text-xs text-muted-foreground">{boardNames[room.boardType as BoardType]}</p>
                                        </div>
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <Button 
                                                variant="outline" 
                                                size="icon" 
                                                className="h-7 w-7 rounded-full" 
                                                onClick={() => updateRoomQuantity(originalRoomId, room.boardType, room.quantity - 1)}
                                            >
                                                <Minus className="h-3 w-3" />
                                            </Button>
                                            <span className="font-bold text-base w-6 text-center">{room.quantity}</span>
                                            <Button 
                                                variant="outline" 
                                                size="icon" 
                                                className="h-7 w-7 rounded-full" 
                                                onClick={() => updateRoomQuantity(originalRoomId, room.boardType, room.quantity + 1)}
                                            >
                                                <Plus className="h-3 w-3" />
                                            </Button>
                                        </div>
                                    </div>
                                )
                            })}
                        </div>
                    ) : (
                         <div className="text-center text-sm text-muted-foreground py-4">
                            <ShoppingCart className="mx-auto h-8 w-8 mb-2" />
                            <p>No rooms selected yet.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    )
}
