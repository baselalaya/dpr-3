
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

            <div className="p-4 space-y-4 rounded-lg border">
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
            </div>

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
                                        <div className="flex-grow">
                                            <p className="font-medium">{room.name}</p>
                                            <p className="text-xs text-muted-foreground">{boardNames[room.boardType as BoardType]}</p>
                                        </div>
                                        <div className="flex items-center gap-2">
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
