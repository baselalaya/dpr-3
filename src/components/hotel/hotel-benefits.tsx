
"use client";

import { useHotelBooking } from "@/context/hotel-booking-context";
import { Ticket } from "lucide-react";

const HotelBenefits = () => {
    const { numberOfNights } = useHotelBooking();

    const benefits = [
        { nights: 1, text: 'Complimentary Pick a Park Ticket per guest (choose from 4 parks)' },
        { nights: 2, text: 'Complimentary Access to Any Two Parks for each guest throughout their stay (choose from 4 parks)' },
        { nights: 3, text: 'Complimentary Multi-Park Access for each guest throughout their stay (choose from 4 parks)' },
    ]

    return (
        <div className="bg-muted/50 border border-border rounded-xl p-6">
            <ul className="space-y-2 list-disc pl-5 mb-6 text-muted-foreground">
                <li>Stay includes complimentary access to four theme parks at Dubai Parks™ and Resorts</li>
                <li>Complimentary access to Riverland and selected Riverland activities.</li>
            </ul>

            <div className="border border-muted rounded-lg overflow-hidden">
                {benefits.map((benefit, index) => {
                    const isActive = (numberOfNights === benefit.nights) || (benefit.nights === 3 && numberOfNights >= 3);
                    return (
                        <div key={benefit.nights} className={`flex flex-col sm:flex-row ${index !== benefits.length - 1 ? 'border-b border-muted' : ''}`}>
                            <div className={`p-4 bg-background/50 sm:w-1/4 text-center flex items-center justify-center font-bold text-foreground ${isActive ? 'bg-primary/10' : ''}`}>
                                Stays {benefit.nights === 3 ? '≥ 3' : benefit.nights} night{benefit.nights > 1 && 's'}
                            </div>
                            <div className={`p-4 sm:w-3/4 flex items-center gap-4 ${isActive ? 'bg-primary/5' : ''}`}>
                                <Ticket className="w-8 h-8 text-primary opacity-70 flex-shrink-0" />
                                <p className="text-muted-foreground">{benefit.text}</p>
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}

export default HotelBenefits;
