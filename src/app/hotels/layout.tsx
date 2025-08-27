
"use client";

import HotelStepper from '@/components/booking/hotel-stepper';
import { HotelBookingProvider } from '@/context/hotel-booking-context';
import HotelBookingSummary from '@/components/booking/hotel-booking-summary';

export default function HotelBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HotelBookingProvider>
        <div className="container mx-auto px-4 py-8 md:py-12">
            <HotelStepper />
            <div className="mt-12 pb-24">
              {children}
            </div>
        </div>
        <HotelBookingSummary />
    </HotelBookingProvider>
  );
}
