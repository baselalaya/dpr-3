
"use client";

import HotelStepper from '@/components/booking/hotel-stepper';
import { HotelBookingProvider } from '@/context/hotel-booking-context';

export default function HotelBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HotelBookingProvider>
        <div className="container mx-auto px-4 py-8 md:py-12">
            <HotelStepper />
            <div className="mt-12">
              {children}
            </div>
        </div>
    </HotelBookingProvider>
  );
}
