
"use client";

import Stepper from '@/components/booking/stepper';
import BookingSummary from '@/components/booking/booking-summary';
import { BookingProvider } from '@/context/booking-context';

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <BookingProvider>
        <div className="container mx-auto px-4 py-8 md:py-12">
            <Stepper />
            <div className="mt-8 md:mt-12">
                <div className="pb-24">
                    {children}
                </div>
            </div>
        </div>
        <BookingSummary />
    </BookingProvider>
  );
}
