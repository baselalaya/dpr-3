
"use client";

import { useHotelBooking } from "@/context/hotel-booking-context";
import { Ticket } from "lucide-react";

const ParkBenefits = () => {
    const { numberOfNights } = useHotelBooking();

    const getBenefitText = () => {
        if (numberOfNights >= 3) {
            return 'Your stay includes complimentary Multi-Park Access for each guest throughout their stay.';
        }
        if (numberOfNights === 2) {
            return 'Your stay includes complimentary access to any Two Parks for each guest throughout their stay.';
        }
        return 'Your stay includes a complimentary Pick a Park Ticket for each guest.';
    }

    return (
        <div className="p-4 bg-green-50 border border-green-200 rounded-lg flex items-start gap-4">
            <Ticket className="h-6 w-6 text-green-600 flex-shrink-0 mt-1" />
            <div>
                <p className="font-semibold text-green-800">Park Access Included!</p>
                <p className="text-sm text-green-700">{getBenefitText()}</p>
            </div>
        </div>
    )
}

export default ParkBenefits;
