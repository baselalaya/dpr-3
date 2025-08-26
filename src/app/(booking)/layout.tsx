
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
            <div className="mt-8 md:mt-12 grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-12">
                <div className="lg:col-span-2">
                    {children}
                </div>
                <div className="lg:col-span-1">
                    <div className="sticky top-24">
                       <BookingSummary />
                    </div>
                </div>
            </div>
        </div>
    </BookingProvider>
  );
}
