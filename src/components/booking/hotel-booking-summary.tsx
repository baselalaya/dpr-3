
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "../ui/button";
import { Sparkles, FileText, CreditCard, ChevronRight } from "lucide-react";
import { useMemo } from "react";

export default function HotelBookingSummary() {
  const { total, selectedRooms } = useHotelBooking();
  const router = useRouter();
  const pathname = usePathname();

  const totalSelectedRooms = useMemo(() => {
    return Object.values(selectedRooms).reduce((acc, room) => acc + room.quantity, 0);
  }, [selectedRooms]);

  const handleNextStep = () => {
    if (pathname.includes('/hotels/') && !pathname.includes('select-hotel')) {
      router.push('/hotels/hotel-add-ons');
    } else if (pathname.includes('/hotel-add-ons')) {
      router.push('/hotels/hotel-summary');
    } else if (pathname.includes('/hotel-summary')) {
       router.push('/hotels/hotel-payment');
    }
  };

  const getButtonConfig = () => {
    if (pathname.includes('/hotels/') && !pathname.includes('select-hotel') && !pathname.includes('add-ons') && !pathname.includes('summary')) {
      return { text: "Select Add-ons", icon: <Sparkles className="ml-2 h-4 w-4" />, disabled: totalSelectedRooms === 0 };
    }
    if (pathname.includes('/hotel-add-ons')) {
      return { text: "Review Summary", icon: <FileText className="ml-2 h-4 w-4" />, disabled: false };
    }
    if (pathname.includes('/hotel-summary')) {
       return { text: "Proceed to Payment", icon: <CreditCard className="ml-2 h-4 w-4" />, disabled: false };
    }
     if (pathname.includes('/hotel-payment')) {
      return { text: "Pay Now", icon: <CreditCard className="ml-2 h-4 w-4" />, disabled: true };
    }
    return { text: "Continue", icon: <ChevronRight className="ml-2 h-4 w-4" />, disabled: true };
  }

  const buttonConfig = getButtonConfig();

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
                          <Button size="lg" className="h-12 text-base font-bold px-6" onClick={handleNextStep} disabled={buttonConfig.disabled}>
                              {buttonConfig.text}
                              {buttonConfig.icon}
                          </Button>
                      </div>
                  </div>
              </div>
          </div>
      </div>
    </>
  );
}
