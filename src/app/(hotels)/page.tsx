
"use client";

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { CalendarIcon, Search, Users } from 'lucide-react';
import { DateRange } from 'react-day-picker';
import { addDays, format } from 'date-fns';
import { cn } from '@/lib/utils';
import GuestRoomSelector from '@/components/booking/guest-room-selector';

export default function HotelsPage() {
    const router = useRouter();
    const [date, setDate] = useState<DateRange | undefined>(undefined);

    const [adults, setAdults] = useState(2);
    const [children, setChildren] = useState(0);
    const [rooms, setRooms] = useState(1);

    useEffect(() => {
        // Set default dates only on the client to avoid hydration errors
        setDate({
            from: new Date(),
            to: addDays(new Date(), 3),
        });
    }, []);

    const handleSearch = () => {
        router.push('/hotels/search');
    }

    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <Card className="w-full max-w-4xl shadow-2xl">
                <CardHeader className="text-center px-6 pt-6">
                    <CardTitle className="text-3xl font-headline">Find your perfect stay</CardTitle>
                    <CardDescription>Select your dates and number of guests to begin.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 border rounded-lg p-2 gap-px bg-border">
                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                    id="date"
                                    variant={"outline"}
                                    className={cn(
                                        "w-full justify-start text-left font-normal text-base h-16 border-0 rounded-r-none",
                                        !date && "text-muted-foreground"
                                    )}
                                >
                                    <CalendarIcon className="mr-2 h-5 w-5" />
                                    <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground">Check-in - Check-out</span>
                                        <span>
                                            {date?.from ? (
                                                date.to ? (
                                                <>
                                                    {format(date.from, "LLL dd, y")} -{" "}
                                                    {format(date.to, "LLL dd, y")}
                                                </>
                                                ) : (
                                                format(date.from, "LLL dd, y")
                                                )
                                            ) : (
                                                <span>Pick a date</span>
                                            )}
                                        </span>
                                    </div>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                    initialFocus
                                    mode="range"
                                    defaultMonth={date?.from}
                                    selected={date}
                                    onSelect={setDate}
                                    numberOfMonths={2}
                                    disabled={(d) => d < new Date(new Date().setDate(new Date().getDate() - 1))}
                                />
                            </PopoverContent>
                        </Popover>

                        <Popover>
                            <PopoverTrigger asChild>
                                 <Button
                                    variant={"outline"}
                                    className="w-full justify-start text-left font-normal text-base h-16 border-0 rounded-none"
                                >
                                    <Users className="mr-2 h-5 w-5" />
                                     <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground">Guests & Rooms</span>
                                        <span>
                                            {adults} adults &middot; {children} children &middot; {rooms} room{rooms > 1 && 's'}
                                        </span>
                                    </div>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <GuestRoomSelector 
                                    adults={adults}
                                    setAdults={setAdults}
                                    childrenCount={children}
                                    setChildrenCount={setChildren}
                                    rooms={rooms}
                                    setRooms={setRooms}
                                />
                            </PopoverContent>
                        </Popover>

                        <Button size="lg" className="h-16 text-lg font-bold rounded-l-none" onClick={handleSearch}>
                            <Search className="mr-2 h-5 w-5" />
                            Search Hotels
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
