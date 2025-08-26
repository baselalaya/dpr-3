
"use client";

import { useBooking } from "@/context/booking-context";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Ticket, PlusCircle } from "lucide-react";

export default function BookingSummary() {
  const {
    selectedTicket,
    adults,
    children,
    selectedAddOns,
    ticketTotal,
    addOnsTotal,
    vat,
    total,
  } = useBooking();

  const hasAddOns = Object.values(selectedAddOns).some(
    (addOn) => addOn.quantity > 0
  );

  const totalGuests = adults + children;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="font-headline">Summary</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {selectedTicket && totalGuests > 0 && (
          <div className="space-y-2">
            <h3 className="font-semibold text-muted-foreground text-sm">
              Your Tickets
            </h3>
            <div className="flex items-start justify-between bg-muted/50 p-3 rounded-lg">
              <div className="text-sm">
                <p className="font-semibold text-foreground">
                  {selectedTicket.title}
                </p>
                <p className="text-muted-foreground mt-1">
                  {adults > 0 && `${adults} Adult${adults > 1 ? "s" : ""}`}
                  {adults > 0 && children > 0 && ", "}
                  {children > 0 &&
                    `${children} Child${children > 1 ? "ren" : ""}`}
                </p>
              </div>
              <p className="font-bold text-sm">
                AED {ticketTotal.toFixed(2)}
              </p>
            </div>
          </div>
        )}

        {hasAddOns && (
          <div className="space-y-2">
            <h3 className="font-semibold text-muted-foreground text-sm">
              Your Add-ons
            </h3>
            {Object.values(selectedAddOns)
              .filter((addOn) => addOn.quantity > 0)
              .map((addOn) => (
                <div
                  key={addOn.id}
                  className="flex items-center justify-between bg-muted/50 p-3 rounded-lg"
                >
                  <div className="text-sm">
                    <p className="font-semibold text-foreground">
                      {addOn.title}
                    </p>
                    <p className="text-muted-foreground mt-1">
                      {addOn.quantity} Pass{addOn.quantity > 1 ? "es" : ""}
                    </p>
                  </div>
                  <p className="font-bold text-sm">
                    AED {(addOn.price * addOn.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
          </div>
        )}

        {(ticketTotal > 0 || addOnsTotal > 0) && <Separator />}
        
        <div className="space-y-4">
            <h3 className="font-semibold text-muted-foreground text-sm">Your Promocode</h3>
                <div className="flex gap-2">
                <Input placeholder="Gift or promo code" />
                <Button variant="secondary">Apply</Button>
            </div>
        </div>

        <Separator />

        <div className="space-y-1 text-sm">
          <div className="flex justify-between">
            <p className="text-muted-foreground">Subtotal</p>
            <p className="font-semibold">
              AED {(ticketTotal + addOnsTotal).toFixed(2)}
            </p>
          </div>
          <div className="flex justify-between">
            <p className="text-muted-foreground">VAT (5%)</p>
            <p className="font-semibold">AED {vat.toFixed(2)}</p>
          </div>
          <div className="flex justify-between text-lg font-bold text-primary pt-2">
            <p>Total</p>
            <p>AED {total.toFixed(2)}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
