
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "../ui/button";
import { Users, Sparkles, ChevronRight, CreditCard, ShoppingCart, FileText, Ticket, PlusCircle } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";

export default function BookingSummary() {
  const { total, ticketTotal, setShowHotelPrompt, selectedTickets, selectedAddOns } = useBooking();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const totalTickets = Object.values(selectedTickets).reduce((acc, ticket) => acc + ticket.quantity, 0);
  const totalAddOns = Object.values(selectedAddOns).reduce((acc, addOn) => acc + addOn.quantity, 0);

  const handleNextStep = () => {
    if (pathname.includes('/tickets')) {
      router.push('/add-ons');
    } else if (pathname.includes('/add-ons')) {
      router.push('/summary');
    } else if (pathname.includes('/summary')) {
        setShowHotelPrompt(true);
    }
  };
  
  const handleCheckout = () => {
      router.push('/guest-details');
  }

  const getButtonConfig = () => {
    if (pathname.includes('/add-ons')) {
      return { 
        text: "Review Summary", 
        icon: <FileText className="ml-2 h-4 w-4" />,
        disabled: false,
        action: handleNextStep,
      };
    }
    if (pathname.includes('/summary')) {
      return { 
        text: "Guest Details", 
        icon: <Users className="ml-2 h-4 w-4" />,
        disabled: false,
        action: handleCheckout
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
        text: "Enhance your visit", 
        icon: <Sparkles className="ml-2 h-4 w-4" />,
        disabled: ticketTotal === 0,
        action: handleNextStep,
    };
  }

  if (total === 0 || pathname === '/confirmation' || pathname.includes('/guest-details')) return null;

  const isTicketsPage = pathname.includes('/tickets');
  const { text, icon, disabled, action } = getButtonConfig();

  const renderSummaryBrief = () => (
    <div className="flex items-center gap-4 text-sm text-muted-foreground">
        {totalTickets > 0 && (
            <div className="flex items-center gap-2">
                <Ticket className="h-5 w-5 text-primary"/>
                <span className="font-semibold text-foreground">{totalTickets}</span> {totalTickets > 1 ? 'Tickets' : 'Ticket'}
            </div>
        )}
        {totalAddOns > 0 && (
             <div className="flex items-center gap-2">
                <PlusCircle className="h-5 w-5 text-accent"/>
                <span className="font-semibold text-foreground">{totalAddOns}</span> {totalAddOns > 1 ? 'Enhancements' : 'Enhancement'}
            </div>
        )}
    </div>
  )

  if (isMobile) {
    return (
        <div className="fixed bottom-0 left-0 right-0 z-50">
          <div className="container mx-auto px-4 pb-4">
              <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-3">
                  <div className="flex flex-col gap-2">
                      <div className="px-1 mb-1">
                        {renderSummaryBrief()}
                      </div>
                       <div className="flex justify-between items-center text-sm">
                           <p className="font-semibold">Total Amount (Incl. VAT)</p>
                           <p className="text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                              <Image src="/images/currency.svg" alt="AED" width={18} height={18} />
                              {total.toFixed(2)}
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
                                    Enhance Visit
                                    <Sparkles className="ml-2 h-4 w-4" />
                                </Button>
                                <Button 
                                    size="lg" 
                                    variant="outline"
                                    className="h-12 w-full text-base font-bold" 
                                    onClick={() => router.push('/summary')}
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
                                onClick={action} 
                                disabled={disabled}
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
                        {renderSummaryBrief()}
                    </div>
                    <div className="col-span-1 text-center">
                        <div>
                             <p className="text-sm font-semibold">Total Amount</p>
                             <p className="text-xs text-muted-foreground">Incl. VAT</p>
                             <p className="text-xl font-bold font-headline text-primary flex items-center justify-center gap-1.5">
                                <Image src="/images/currency.svg" alt="AED" width={18} height={18} />
                                {total.toFixed(2)}
                            </p>
                        </div>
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
                                    Continue to Enhance Visit
                                    <Sparkles className="ml-2 h-4 w-4" />
                                </Button>
                                <Button 
                                  size="lg" 
                                  variant="outline"
                                  className="h-12 text-base font-bold px-6" 
                                  onClick={() => router.push('/summary')}
                                  disabled={ticketTotal === 0}
                                >
                                    Skip to Summary
                                </Button>
                            </>
                        ) : (
                             <Button 
                                size="lg" 
                                className="h-12 text-base font-bold px-6" 
                                onClick={action} 
                                disabled={disabled}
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
