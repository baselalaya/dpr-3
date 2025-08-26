
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "../ui/button";
import { Users, Sparkles, ChevronRight, CreditCard } from "lucide-react";
import HotelPromptDialog from "./hotel-prompt-dialog";
import { useState } from "react";

export default function BookingSummary() {
  const { total, totalGuests } = useBooking();
  const router = useRouter();
  const pathname = usePathname();
  const [showHotelDialog, setShowHotelDialog] = useState(false);

  const onHotelDialogClose = (interested: boolean) => {
    setShowHotelDialog(false);
    if (interested) {
      router.push('/hotels');
    } else {
      router.push('/guest-details');
    }
  };

  const handleNextStep = () => {
    if (pathname.includes('/tickets')) {
      router.push('/add-ons');
    } else if (pathname.includes('/add-ons')) {
      setShowHotelDialog(true);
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
    <>
      <div className="fixed bottom-0 left-0 right-0 z-50">
          <div className="container mx-auto px-4 pb-4">
              <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4">
                  <div className="grid grid-cols-3 items-center gap-4">
                      <div className="col-span-1">
                          <p className="text-sm font-semibold">Total Amount</p>
                          <p className="text-xs text-muted-foreground">Incl. VAT</p>
                      </div>
                      <div className="col-span-1 text-center">
                          <p className="text-xl font-bold font-headline text-primary">
                              AED {total.toFixed(2)}
                          </p>
                      </div>
                      <div className="col-span-1 flex justify-end">
                          <Button size="lg" className="h-12 text-base font-bold px-6" onClick={handleNextStep} disabled={pathname.includes('/guest-details')}>
                              {getButtonText()}
                              {getButtonIcon()}
                          </Button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
      <HotelPromptDialog isOpen={showHotelDialog} onClose={onHotelDialogClose} />
    </>
  );
}
