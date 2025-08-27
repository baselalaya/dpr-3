
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Ticket, User, Calendar, PlusCircle } from "lucide-react";
import { useBooking } from "@/context/booking-context";
import { BookingProvider } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

function ConfirmationContent() {
  const { 
    selectedTickets,
    selectedAddOns, 
    subTotal, 
    vat, 
    total,
    resetBooking
  } = useBooking();
  const router = useRouter();

  const ticketEntries = Object.values(selectedTickets);
  const addOnEntries = Object.values(selectedAddOns);

  useEffect(() => {
    // Redirect to home if there's nothing in the cart, as there's nothing to confirm.
    if (total === 0) {
      router.replace('/');
    }

    // Clean up the booking context after leaving the confirmation page
    return () => {
      resetBooking();
    }
  }, [total, router, resetBooking]);

  if (total === 0) {
    return (
        <div className="text-center py-20">
            <p>Loading confirmation...</p>
        </div>
    );
  }

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto overflow-hidden shadow-lg border-2 border-green-500">
          <CardHeader className="bg-green-50 text-center p-6">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-3xl font-headline text-green-800">Booking Confirmed!</CardTitle>
            <CardDescription className="text-green-700">
              Your tickets have been sent to your email address.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-headline text-lg mb-2 text-foreground">Order Summary</h3>
                <p className="text-muted-foreground">Order Number: <span className="font-semibold text-foreground">DP-12345678</span></p>
              </div>
              <Separator />
              <div className="space-y-4">
                
                {ticketEntries.length > 0 && ticketEntries.map(ticket => (
                  <div key={ticket.id} className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <Ticket className="w-6 h-6 text-primary" />
                      <div>
                        <p className="font-semibold">{ticket.title}</p>
                        <div className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                          <span>Qty: {ticket.quantity}</span>
                        </div>
                      </div>
                    </div>
                    <p className="font-semibold text-lg">AED {(ticket.price * ticket.quantity).toFixed(2)}</p>
                  </div>
                ))}
                
                {addOnEntries.length > 0 && addOnEntries.map(addOn => (
                   <div key={addOn.id} className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <PlusCircle className="w-6 h-6 text-accent" />
                      <div>
                        <p className="font-semibold">{addOn.title}</p>
                         <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                          <span>Qty: {addOn.quantity}</span>
                        </div>
                      </div>
                    </div>
                    <p className="font-semibold text-lg">AED {(addOn.price * addOn.quantity).toFixed(2)}</p>
                  </div>
                ))}

              </div>
              <Separator />
               <div className="space-y-2 text-right">
                  <p className="text-muted-foreground">Subtotal: <span className="w-24 inline-block text-right">AED {subTotal.toFixed(2)}</span></p>
                  <p className="text-muted-foreground">VAT (5%): <span className="w-24 inline-block text-right">AED {vat.toFixed(2)}</span></p>
                  <p className="text-xl font-bold font-headline text-primary">Total: <span className="w-24 inline-block text-right">AED {total.toFixed(2)}</span></p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 p-6 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="w-full sm:w-auto flex-grow">
              <Download className="mr-2 h-4 w-4" />
              Download Tickets (PDF)
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto flex-grow">
              Add to Apple Wallet
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}


export default function ConfirmationPage() {
    return (
        <BookingProvider>
            <ConfirmationContent />
        </BookingProvider>
    )
}
