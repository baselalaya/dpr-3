
"use client";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { PopoverClose } from "@radix-ui/react-popover";
import { Minus, Plus } from "lucide-react";

interface GuestRoomSelectorProps {
    adults: number;
    setAdults: (value: number) => void;
    childrenCount: number;
    setChildrenCount: (value: number) => void;
    rooms: number;
    setRooms: (value: number) => void;
}

export default function GuestRoomSelector({
    adults,
    setAdults,
    childrenCount,
    setChildrenCount,
    rooms,
    setRooms
}: GuestRoomSelectorProps) {

    const handleUpdate = (setter: (value: number) => void, currentValue: number, change: number, min: number = 0) => {
        const newValue = currentValue + change;
        if(newValue >= min) {
            setter(newValue);
        }
    }

    return (
        <div className="space-y-4">
            <div className="grid gap-4">
                 <div className="flex items-center justify-between">
                    <Label htmlFor="adults" className="text-base">Adults</Label>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setAdults, adults, -1, 1)} disabled={adults <= 1}><Minus className="h-4 w-4" /></Button>
                        <span className="text-lg font-bold w-10 text-center">{adults}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setAdults, adults, 1, 1)}><Plus className="h-4 w-4" /></Button>
                    </div>
                </div>
                 <div className="flex items-center justify-between">
                    <Label htmlFor="children" className="text-base">Children</Label>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setChildrenCount, childrenCount, -1, 0)} disabled={childrenCount <= 0}><Minus className="h-4 w-4" /></Button>
                        <span className="text-lg font-bold w-10 text-center">{childrenCount}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setChildrenCount, childrenCount, 1, 0)}><Plus className="h-4 w-4" /></Button>
                    </div>
                </div>
                 <div className="flex items-center justify-between">
                    <Label htmlFor="rooms" className="text-base">Rooms</Label>
                    <div className="flex items-center gap-2">
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setRooms, rooms, -1, 1)} disabled={rooms <= 1}><Minus className="h-4 w-4" /></Button>
                        <span className="text-lg font-bold w-10 text-center">{rooms}</span>
                        <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleUpdate(setRooms, rooms, 1, 1)}><Plus className="h-4 w-4" /></Button>
                    </div>
                </div>
            </div>
             <PopoverClose asChild>
                <Button className="w-full">Done</Button>
            </PopoverClose>
        </div>
    )
}
