
import Stepper from '@/components/booking/stepper';

export default function BookingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="container mx-auto px-4 py-8 md:py-12">
        <Stepper />
        <div className="mt-8 md:mt-12">
            {children}
        </div>
    </div>
  );
}
