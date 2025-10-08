

"use client";

import React from "react";
import HotelBookingWidget from "@/components/booking/hotel-booking-widget";
import { HotelBookingProvider } from "@/context/hotel-booking-context";

export default function SelectDatesAndGuestsPage() {
    return (
        <div className="max-w-4xl mx-auto space-y-12">
            <div className="text-center">
                <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold text-foreground">
                  Your Awesome Stay Awaits
                </h1>
                <p className="mt-2 text-muted-foreground text-sm md:text-base">
                  Select your dates and number of guests to find the perfect hotel.
                </p>
            </div>
            
            <HotelBookingWidget />

            <p className="text-center text-muted-foreground mt-6 px-6">
                All our hotel stays include complimentary access to our theme parks.
                <br />
                The longer you stay, the more parks you get to play in!
            </p>

        </div>
    );
}
