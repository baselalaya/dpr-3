
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "../ui/button";
import { Ticket, Users, Sparkles, ChevronRight, CreditCard } from "lucide-react";

export default function BookingSummary() {
  const { total, adults, children } = useBooking();
  const router = useRouter();
  const pathname = usePathname();

  const totalGuests = adults + children;

  const handleNextStep = () => {
    if (pathname.includes('/tickets')) {
      router.push('/add-ons');
    } else if (pathname.includes('/add-ons')) {
      router.push('/guest-details');
    } else if (pathname.includes('/guest-details')) {
      // This button is handled by the form, but as a fallback:
      console.log("Submit guest details form to pay");
    }
  };

  const getButtonText = () => {
    if (pathname.includes('/tickets')) return "Select Add-ons";
    if (pathname.includes('/add-ons')) return "Enter Guest Details";
    if (pathname.includes('/guest-details')) return "Proceed to Payment";
    return "Continue";
  }
  
  const getButtonIcon = () => {
    if (pathname.includes('/tickets')) return <Sparkles className="ml-2 h-4 w-4" />;
    if (pathname.includes('/add-ons')) return <Users className="ml-2 h-4 w-4" />;
    if (pathname.includes('/guest-details')) return <CreditCard className="ml-2 h-4 w-4" />;
    return <ChevronRight className="ml-2 h-4 w-4" />;
  }

  if (total === 0) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="container mx-auto px-4 pb-4">
             <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4">
                <div className="flex items-center justify-between gap-4">
                    <div className="flex-grow md:flex-grow-0">
                        <p className="text-sm text-muted-foreground">{totalGuests} Guest{totalGuests > 1 ? 's' : ''}</p>
                        <p className="text-xl font-bold font-headline text-primary">
                            AED {total.toFixed(2)}
                        </p>
                    </div>
                     <div className="hidden md:flex flex-col text-right">
                         <p className="text-sm font-semibold">Total Amount</p>
                         <p className="text-xs text-muted-foreground">Incl. VAT</p>
                     </div>
                    <Button size="lg" className="h-12 text-base font-bold px-8" onClick={handleNextStep} disabled={pathname.includes('/guest-details')}>
                        {getButtonText()}
                        {getButtonIcon()}
                    </Button>
                </div>
            </div>
        </div>
    </div>
  );
}
