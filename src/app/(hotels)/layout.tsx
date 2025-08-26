
import HotelStepper from "@/components/booking/hotel-stepper";

export default function HotelBookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="bg-muted/40">
        <div className="container mx-auto px-4 py-8 md:py-12">
            <HotelStepper />
            <div className="mt-8 md:mt-12">
                {children}
            </div>
        </div>
    </div>
  );
}
