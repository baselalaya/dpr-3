
"use client";

import { HotelBookingProvider } from '@/context/hotel-booking-context';
import HotelBookingSummary from '@/components/booking/hotel-booking-summary';

function HotelBookingLayoutContent({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-section-bg bg-cover bg-center bg-fixed">
            <div className="bg-white/20">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="pb-48">
                        {children}
                    </div>
                </div>
                <HotelBookingSummary />
            </div>
        </div>
    )
}


export default function HotelBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HotelBookingProvider>
        <HotelBookingLayoutContent>{children}</HotelBookingLayoutContent>
    </HotelBookingProvider>
  );
}
