
"use client";

import { BookingProvider } from '@/context/booking-context';
import BookingSummary from '@/components/booking/booking-summary';
import HotelPromptDialog from '@/components/booking/hotel-prompt-dialog';

function BookingLayoutContent({ children }: { children: React.ReactNode }) {
    return (
        <div className="bg-section-bg bg-cover bg-center bg-fixed">
            <div className="bg-white/20">
                <div className="container mx-auto px-4 py-8 md:py-12">
                    <div className="pb-48">
                        <div>
                            {children}
                        </div>
                    </div>
                </div>
                <BookingSummary />
                <HotelPromptDialog />
            </div>
        </div>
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
