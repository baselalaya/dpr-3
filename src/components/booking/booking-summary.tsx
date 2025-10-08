
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "../ui/button";
import { Users, Sparkles, ChevronRight, CreditCard, ShoppingCart, FileText, Ticket, PlusCircle, ArrowLeft } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import Stepper from "./stepper";
import { cn } from "@/lib/utils";

export default function BookingSummary() {
  const { total, ticketTotal, setShowHotelPrompt, selectedTickets, selectedAddOns, agreedToTerms } = useBooking();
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
  
  const showBackButton = !pathname.includes('/tickets');

  const getButtonConfig = () => {
    if (pathname.includes('/add-ons')) {
      return { 
        text: "Proceed", 
        icon: <FileText className="ml-2 h-4 w-4" />,
        disabled: false,
        action: handleNextStep,
        form: undefined,
      };
    }
    if (pathname.includes('/summary')) {
      return { 
        text: "Proceed", 
        icon: <Users className="ml-2 h-4 w-4" />,
        disabled: !agreedToTerms,
        action: handleCheckout,
        form: undefined,
      };
    }
    if (pathname.includes('/payment')) {
        return {
            text: "Pay Now",
            icon: <CreditCard className="ml-2 h-4 w-4" />,
            disabled: !agreedToTerms,
            action: () => {}, // Action handled by form submission
            form: "guest-details-form",
        }
    }
    // Default/fallback (tickets page)
    return { 
        text: "Enhance your visit", 
        icon: <Sparkles className="ml-2 h-4 w-4" />,
        disabled: ticketTotal === 0,
        action: handleNextStep,
        form: undefined,
    };
  }

  if (total === 0 || pathname === '/confirmation' || pathname === '/guest-details') return null;

  const isTicketsPage = pathname.includes('/tickets');
  const isGuestDetailsPage = pathname.includes('/guest-details');
  
  const { text, icon, disabled, action, form } = getButtonConfig();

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

  const renderDesktopView = () => (
     <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-4 space-y-4">
        <div className="flex items-center gap-6">
            <div className="w-16">
                 {showBackButton && (
                    <Button variant="outline" size="icon" onClick={() => router.back()} className="rounded-full h-10 w-10">
                        <ArrowLeft className="h-5 w-5" />
                    </Button>
                )}
            </div>
            <div className="flex-grow">
                 <Stepper />
            </div>
            <div className="w-16"></div>
        </div>
        <div className="grid grid-cols-3 items-center gap-4">
            <div className="col-span-1">
                {renderSummaryBrief()}
            </div>
            <div className="col-span-1 text-center">
                <div>
                     <p className="text-sm font-semibold">Total Amount</p>
                     <p className="text-xs text-muted-foreground">Incl. VAT</p>
                     <p className="text-xl font-bold font-headline text-primary flex items-center justify-center gap-1.5">
                        <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} />
                        {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                </div>
            </div>
            <div className="col-span-1 flex justify-end items-center gap-4">
                {isTicketsPage ? (
                    <>
                        <Button 
                          size="lg" 
                          variant="outline"
                          className="h-12 text-base font-bold px-6" 
                          onClick={() => router.push('/summary')}
                          disabled={ticketTotal === 0}
                        >
                            Check out
                             <ShoppingCart className="ml-2 h-4 w-4" />
                        </Button>
                        <Button 
                          size="lg" 
                          className="h-12 text-base font-bold px-6" 
                          onClick={handleNextStep} 
                          disabled={ticketTotal === 0}
                        >
                            Continue
                            <ChevronRight className="ml-2 h-4 w-4" />
                        </Button>
                    </>
                ) : (
                     <Button 
                        size="lg" 
                        className="h-12 text-base font-bold px-6" 
                        onClick={action} 
                        disabled={disabled}
                        type={form ? 'submit' : 'button'}
                        form={form}
                        >
                        {text}
                        {icon}
                    </Button>
                )}
            </div>
        </div>
    </div>
  );

  const renderMobileView = () => (
    <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-3">
        <div className="flex flex-col gap-2">
            <div className="flex items-center gap-4">
                <div className="w-10">
                    {showBackButton && (
                        <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                            <ArrowLeft className="h-5 w-5" />
                        </Button>
                    )}
                </div>
                <div className="flex-grow">
                    <Stepper />
                </div>
                <div className="w-10"></div>
            </div>
            <div className="px-1 my-2">
              {renderSummaryBrief()}
            </div>
             <div className="flex justify-between items-center text-sm">
                 <p className="font-semibold">Total Amount (Incl. VAT)</p>
                 <p className="text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                    <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} />
                    {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                 </p>
             </div>
              {isTicketsPage ? (
                  <div className="grid grid-cols-2 gap-2">
                      <Button 
                          size="lg" 
                          variant="outline"
                          className="h-12 w-full text-base font-bold" 
                          onClick={() => router.push('/summary')}
                          disabled={ticketTotal === 0}
                      >
                          Check out
                          <ShoppingCart className="ml-2 h-4 w-4" />
                      </Button>
                      <Button 
                          size="lg" 
                          className="h-12 w-full text-base font-bold" 
                          onClick={handleNextStep} 
                          disabled={ticketTotal === 0}
                      >
                          Continue
                          <ChevronRight className="ml-2 h-4 w-4" />
                      </Button>
                  </div>
              ) : (
                   <Button 
                      size="lg" 
                      className="h-12 w-full text-base font-bold" 
                      onClick={action} 
                      disabled={disabled}
                      type={form ? 'submit' : 'button'}
                      form={form}
                    >
                        {text}
                        {icon}
                    </Button>
              )}
        </div>
    </div>
  );

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 pb-4">
        {isMobile ? renderMobileView() : renderDesktopView()}
      </div>
    </div>
  );
}
