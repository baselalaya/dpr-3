
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "../ui/button";
import { Users, Sparkles, ChevronRight, CreditCard, ShoppingCart, FileText } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";

export default function BookingSummary() {
  const { total, ticketTotal } = useBooking();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const handleNextStep = () => {
    if (pathname.includes('/tickets')) {
      router.push('/add-ons');
    } else if (pathname.includes('/add-ons')) {
      router.push('/summary');
    } else if (pathname.includes('/summary')) {
        router.push('/guest-details');
    }
  };
  
  const handleCheckout = () => {
      router.push('/summary');
  }

  const getButtonConfig = () => {
    if (pathname.includes('/add-ons')) {
      return { 
        text: "Review Summary", 
        icon: <FileText className="ml-2 h-4 w-4" />,
        disabled: false
      };
    }
    if (pathname.includes('/summary')) {
      return { 
        text: "Guest Details", 
        icon: <Users className="ml-2 h-4 w-4" />,
        disabled: false
      };
    }
    if (pathname.includes('/guest-details')) {
      return { 
        text: "Proceed to Payment", 
        icon: <CreditCard className="ml-2 h-4 w-4" />,
        disabled: true // This button is not the final payment trigger
      };
    }
    // Default/fallback (tickets page)
    return { 
        text: "Continue", 
        icon: <ChevronRight className="ml-2 h-4 w-4" />,
        disabled: true,
    };
  }

  if (total === 0 || pathname === '/confirmation') return null;

  const isTicketsPage = pathname.includes('/tickets');
  const isGuestDetailsPage = pathname.includes('/guest-details');
  const { text, icon, disabled } = getButtonConfig();

  if (isMobile) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <div className="container mx-auto px-4 pb-4">
              <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-3">
                  <div className="flex flex-col gap-2">
                       <div className="flex justify-between items-center text-sm">
                           <p className="font-semibold">Total Amount (Incl. VAT)</p>
                           <p className="text-xl font-bold font-headline text-primary">
                              AED {total.toFixed(2)}
                           </p>
                       </div>
                        {isTicketsPage ? (
                            <div className="grid grid-cols-2 gap-2">
                                <Button 
                                    size="lg" 
                                    className="h-12 w-full text-base font-bold" 
                                    onClick={handleNextStep} 
                                    disabled={ticketTotal === 0}
                                >
                                    Add-ons
                                    <Sparkles className="ml-2 h-4 w-4" />
                                </Button>
                                <Button 
                                    size="lg" 
                                    variant="outline"
                                    className="h-12 w-full text-base font-bold" 
                                    onClick={handleCheckout} 
                                    disabled={ticketTotal === 0}
                                >
                                    Skip to Summary
                                    <FileText className="ml-2 h-4 w-4" />
                                </Button>
                            </div>
                        ) : (
                             <Button 
                                size="lg" 
                                className="h-12 w-full text-base font-bold" 
                                onClick={handleNextStep} 
                                disabled={disabled}
                                style={{ display: isGuestDetailsPage ? 'none' : 'flex' }}
                              >
                                  {text}
                                  {icon}
                              </Button>
                        )}
                  </div>
              </div>
          </div>
      </div>
    )
  }

  return (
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
                    <div className="col-span-1 flex justify-end items-center gap-4">
                        {isTicketsPage ? (
                            <>
                                <Button 
                                  size="lg" 
                                  className="h-12 text-base font-bold px-6" 
                                  onClick={handleNextStep} 
                                  disabled={ticketTotal === 0}
                                >
                                    Continue to Add-ons
                                    <Sparkles className="ml-2 h-4 w-4" />
                                </Button>
                                <Button 
                                  size="lg" 
                                  variant="outline"
                                  className="h-12 text-base font-bold px-6" 
                                  onClick={handleCheckout} 
                                  disabled={ticketTotal === 0}
                                >
                                    Skip to Summary
                                </Button>
                            </>
                        ) : (
                             <Button 
                                size="lg" 
                                className="h-12 text-base font-bold px-6" 
                                onClick={handleNextStep} 
                                disabled={disabled}
                                style={{ display: isGuestDetailsPage ? 'none' : 'inline-flex' }}
                                >
                                {text}
                                {icon}
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </div>
  );
}
