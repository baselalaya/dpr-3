
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "../ui/button";
import { FileText, CreditCard, Sparkles, Ticket } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";

export default function HotelBookingSummary() {
  const { total, totalSelectedRooms } = useHotelBooking();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const isRoomSelectionPage = /^\/hotels\/[^/]+$/.test(pathname) && !pathname.endsWith('/select-hotel') && !pathname.endsWith('/hotel-summary') && !pathname.endsWith('/payment');
  const isSummaryPage = pathname.endsWith('/hotel-summary');
  const isPaymentPage = pathname.endsWith('/payment');

  let buttonConfig = {
    text: "Continue",
    icon: <CreditCard className="ml-2 h-4 w-4" />,
    disabled: true,
    action: () => {}
  };

  if (isRoomSelectionPage) {
    buttonConfig = {
      text: "Review Summary",
      icon: <FileText className="ml-2 h-4 w-4" />,
      disabled: totalSelectedRooms === 0,
      action: () => router.push('/hotels/hotel-summary')
    };
  } else if (isSummaryPage) {
     buttonConfig = {
      text: "Proceed to Checkout",
      icon: <CreditCard className="ml-2 h-4 w-4" />,
      disabled: false,
      action: () => router.push('/hotels/payment')
    };
  }


  if (total === 0 || pathname === '/hotels' || pathname === '/hotels/select-hotel' || isPaymentPage) {
      return null;
  }
  
  if (isMobile) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <div className="container mx-auto px-4 pb-4">
              <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-3">
                  <div className="flex flex-col gap-2">
                       <div className="flex justify-between items-center text-sm">
                           <p className="font-semibold">Total Amount (Incl. VAT)</p>
                           <p className="text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                              <Image src="/images/currency.svg" alt="AED" width={18} height={18} />
                              {total.toFixed(2)}
                           </p>
                       </div>
                        <Button 
                            size="lg" 
                            className="h-12 w-full text-base font-bold" 
                            onClick={buttonConfig.action} 
                            disabled={buttonConfig.disabled}
                          >
                              {buttonConfig.text}
                              {buttonConfig.icon}
                          </Button>
                  </div>
              </div>
          </div>
      </div>
    )
  }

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
                          <p className="text-xl font-bold font-headline text-primary flex items-center justify-center gap-1.5">
                              <Image src="/images/currency.svg" alt="AED" width={18} height={18} />
                              {total.toFixed(2)}
                          </p>
                      </div>
                      <div className="col-span-1 flex justify-end">
                          <Button size="lg" className="h-12 text-base font-bold px-6" onClick={buttonConfig.action} disabled={buttonConfig.disabled}>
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
