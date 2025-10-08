
"use client";

import { usePathname, useRouter } from "next/navigation";
import { useHotelBooking } from "@/context/hotel-booking-context";
import { Button } from "../ui/button";
import { FileText, CreditCard, User, BedDouble, Calendar, Hotel, ArrowLeft, ChevronUp } from "lucide-react";
import { useIsMobile } from "@/hooks/use-mobile";
import Image from "next/image";
import HotelStepper from "./hotel-stepper";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { HotelGuestSelectorPanel } from "./hotel-guest-selector-panel";

export default function HotelBookingSummary() {
  const { total, totalSelectedRooms, numberOfNights, adults, children, rooms, selectedHotel, agreedToTerms } = useHotelBooking();
  const router = useRouter();
  const pathname = usePathname();
  const isMobile = useIsMobile();


  const isHotelSelectionPage = pathname === '/hotels';
  const isSelectHotelPage = pathname === '/hotels/select-hotel';
  const isRoomSelectionPage = /^\/hotels\/[^/]+$/.test(pathname) && !pathname.endsWith('/select-hotel') && !pathname.endsWith('/hotel-summary') && !pathname.endsWith('/payment') && !pathname.endsWith('/confirmation');
  const isSummaryPage = pathname.endsWith('/hotel-summary');
  const isPaymentPage = pathname.endsWith('/payment');
  const isGuestDetailsPage = pathname.endsWith('/hotel-guest-details');

  const showBackButton = !isHotelSelectionPage;

  let buttonConfig = {
    text: "Continue",
    icon: <CreditCard className="ml-2 h-4 w-4" />,
    disabled: true,
    action: () => {},
    form: undefined,
  };

  if (isHotelSelectionPage) {
    buttonConfig = {
        text: "Find Hotels",
        icon: <Hotel className="ml-2 h-4 w-4" />,
        disabled: false,
        action: () => router.push('/hotels/select-hotel'),
        form: undefined,
    }
  } else if (isSelectHotelPage) {
    buttonConfig = {
        text: "Select a Hotel",
        icon: <Hotel className="ml-2 h-4 w-4" />,
        disabled: true,
        action: () => {},
        form: undefined,
    }
  } else if (isRoomSelectionPage) {
    buttonConfig = {
      text: "Proceed",
      icon: <FileText className="ml-2 h-4 w-4" />,
      disabled: totalSelectedRooms === 0,
      action: () => router.push('/hotels/hotel-summary'),
      form: undefined,
    };
  } else if (isSummaryPage) {
     buttonConfig = {
      text: "Proceed",
      icon: <CreditCard className="ml-2 h-4 w-4" />,
      disabled: !agreedToTerms,
      action: () => router.push('/hotels/payment'),
      form: undefined,
    };
  } else if (isPaymentPage) {
    buttonConfig = {
      text: "Pay Now",
      icon: <CreditCard className="ml-2 h-4 w-4" />,
      disabled: !agreedToTerms,
      action: () => {},
      form: "guest-details-form-hotel",
    };
  }


  if (pathname === '/hotels/confirmation' || isGuestDetailsPage) {
      return null;
  }

  const totalGuests = adults + children;

  const renderSummaryBrief = (as: 'button' | 'div' = 'button') => {
    const Component = as;
    return (
      <Component className="flex items-center gap-4 text-sm text-muted-foreground flex-nowrap bg-muted p-2 rounded-lg transition-colors text-center border">
            <div className="flex items-center gap-2 flex-wrap">
              {selectedHotel === null ? (
                  <div className="flex items-center gap-2">
                      <User className="h-5 w-5 text-primary"/>
                      <span className="font-semibold text-foreground">{totalGuests}</span> {totalGuests > 1 ? 'Guests' : 'Guest'}
                  </div>
              ) : (
                  <>
                      <div className="flex items-center gap-2">
                          <Calendar className="h-5 w-5 text-primary"/>
                          <span className="font-semibold text-foreground">{numberOfNights}</span> {numberOfNights > 1 ? 'Nights' : 'Night'}
                      </div>
                      <div className="flex items-center gap-2">
                          <User className="h-5 w-5 text-primary"/>
                          <span className="font-semibold text-foreground">{totalGuests}</span> {totalGuests > 1 ? 'Guests' : 'Guest'}
                      </div>
                      <div className="flex items-center gap-2">
                          <BedDouble className="h-5 w-5 text-primary"/>
                          <span className="font-semibold text-foreground">{rooms}</span> {rooms > 1 ? 'Rooms' : 'Room'}
                      </div>
                  </>
              )}
            </div>
           <ChevronUp className="h-4 w-4 text-primary flex-shrink-0"/>
      </Component>
    )
  }
  
  if (isMobile) {
    return (
        <Sheet>
            <div className="fixed bottom-0 left-0 right-0 z-50">
            <div className="container mx-auto px-4 pb-4">
                <div className="bg-background/90 backdrop-blur-xl border border-border rounded-xl shadow-2xl p-3 space-y-3">
                    <div className="flex items-center gap-4">
                        <div className="w-10">
                        {showBackButton && (
                            <Button variant="ghost" size="icon" onClick={() => router.back()} className="rounded-full">
                                <ArrowLeft className="h-5 w-5" />
                            </Button>
                        )}
                        </div>
                        <div className="flex-grow">
                        <HotelStepper />
                        </div>
                        <div className="w-10" />
                    </div>
                    <div className="px-1">
                        <SheetTrigger asChild>
                            {renderSummaryBrief()}
                        </SheetTrigger>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                        <p className="font-semibold">Total Amount (Incl. VAT)</p>
                        <p className="text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                            <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} />
                            {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                    </div>
                    {!isSelectHotelPage && (
                        <Button 
                            size="lg" 
                            className="h-12 w-full text-base font-bold" 
                            onClick={buttonConfig.action} 
                            disabled={buttonConfig.disabled}
                            type={buttonConfig.form ? 'submit' : 'button'}
                            form={buttonConfig.form}
                        >
                            {buttonConfig.text}
                            {buttonConfig.icon}
                        </Button>
                    )}
                </div>
            </div>
            </div>
            <SheetContent side="bottom" className="rounded-t-2xl">
                <HotelGuestSelectorPanel />
            </SheetContent>
        </Sheet>
    )
  }

  return (
    <Popover>
        <div className="fixed bottom-0 left-0 right-0 z-50">
            <div className="container mx-auto px-4 pb-4">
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
                            <HotelStepper />
                        </div>
                        <div className="w-16" />
                    </div>
                    <div className="grid grid-cols-3 items-center gap-4">
                        <div className="col-span-1">
                             <PopoverTrigger asChild>
                                {renderSummaryBrief()}
                            </PopoverTrigger>
                        </div>
                        <div className="col-span-1 text-center">
                            <p className="text-sm font-semibold">Total Amount</p>
                            <p className="text-xs text-muted-foreground">Incl. VAT</p>
                            <p className="text-xl font-bold font-headline text-primary flex items-center justify-center gap-1.5">
                                <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} />
                                {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="col-span-1 flex justify-end">
                        {!isSelectHotelPage && (
                            <Button 
                                size="lg" 
                                className="h-12 text-base font-bold px-6" 
                                onClick={buttonConfig.action} 
                                disabled={buttonConfig.disabled}
                                type={buttonConfig.form ? 'submit' : 'button'}
                                form={buttonConfig.form}
                            >
                                {buttonConfig.text}
                                {buttonConfig.icon}
                            </Button>
                        )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <PopoverContent className="w-auto p-0" align="start">
            <HotelGuestSelectorPanel />
        </PopoverContent>
    </Popover>
  );
}
