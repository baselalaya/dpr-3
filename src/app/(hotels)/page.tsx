
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Search, Users, Calendar as CalendarIcon } from 'lucide-react';
import GuestRoomSelector from '@/components/booking/guest-room-selector';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { format } from 'date-fns';
import { cn } from '@/lib/utils';

export default function HotelsPage() {
    const router = useRouter();
    
    const [adults, setAdults] = useState(2);
    const [childrenCount, setChildrenCount] = useState(0);
    const [rooms, setRooms] = useState(1);
    const [date, setDate] = useState<Date | undefined>(new Date());

    const handleSearch = () => {
        router.push('/hotels/search');
    }

    return (
        <div className="min-h-[60vh] flex items-center justify-center">
            <Card className="w-full max-w-2xl shadow-2xl">
                <CardHeader className="text-center px-6 pt-6">
                    <CardTitle className="text-3xl font-headline">Find your perfect stay</CardTitle>
                    <CardDescription>Select your dates and guests to begin.</CardDescription>
                </CardHeader>
                <CardContent className="p-4 sm:p-6">
                     <div className="grid grid-cols-1 md:grid-cols-3 border rounded-lg p-2 gap-px bg-border">
                        <Popover>
                            <PopoverTrigger asChild>
                                 <Button
                                    variant={"outline"}
                                    className="w-full justify-start text-left font-normal text-base h-16 border-0 rounded-r-none"
                                >
                                    <Users className="mr-2 h-5 w-5" />
                                     <div className="flex flex-col">
                                        <span className="text-xs text-muted-foreground">Guests & Rooms</span>
                                        <span>
                                            {adults} adults, {childrenCount} children, {rooms} room{rooms > 1 && 's'}
                                        </span>
                                    </div>
                                </Button>
                            </PopoverTrigger>
                            <PopoverContent className="w-80">
                                <GuestRoomSelector 
                                    adults={adults}
                                    setAdults={setAdults}
                                    childrenCount={childrenCount}
                                    setChildrenCount={setChildrenCount}
                                    rooms={rooms}
                                    setRooms={setRooms}
                                />
                            </PopoverContent>
                        </Popover>

                        <Popover>
                            <PopoverTrigger asChild>
                                <Button
                                variant={"outline"}
                                className={cn(
                                    "w-full justify-start text-left font-normal h-16 text-base border-0 rounded-none",
                                    !date && "text-muted-foreground"
                                )}
                                >
                                <CalendarIcon className="mr-2 h-5 w-5" />
                                {date ? format(date, "MMM dd, yyyy") : <span>Pick a date</span>}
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

                        <Button size="lg" className="h-16 text-lg font-bold rounded-l-none" onClick={handleSearch}>
                            <Search className="mr-2 h-5 w-5" />
                            Search
                        </Button>
                    </div>
                </CardContent>
            </Card>
        </div>
    );
}
