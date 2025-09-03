
"use client";

import Stepper from '@/components/booking/stepper';
import { BookingProvider, useBooking } from '@/context/booking-context';
import BookingSummary from '@/components/booking/booking-summary';
import HotelPromptDialog from '@/components/booking/hotel-prompt-dialog';

function BookingLayoutContent({ children }: { children: React.ReactNode }) {
    return (
        <>
            <div className="container mx-auto px-4 py-8 md:py-12">
                <Stepper />
                <div className="mt-8 md:mt-12 pb-24">
                    <div>
                        {children}
                    </div>
                </div>
            </div>
            <BookingSummary />
            <HotelPromptDialog />
        </>
    )
}

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingProvider>
        <BookingLayoutContent>{children}</BookingLayoutContent>
    </BookingProvider>
  );
}
