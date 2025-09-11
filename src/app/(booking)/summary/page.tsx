
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useBooking } from "@/context/booking-context";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Ticket, PlusCircle } from "lucide-react";
import Image from "next/image";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";

export default function SummaryPage() {
  const router = useRouter();
  const {
    selectedTickets,
    selectedAddOns,
    ticketTotal,
    addOnsTotal,
    subTotal,
    vat,
    total,
    totalGuests,
  } = useBooking();
  const [agreedToTerms, setAgreedToTerms] = useState(false);

  const ticketEntries = Object.values(selectedTickets);
  const addOnEntries = Object.values(selectedAddOns);

  if (totalGuests === 0) {
    // Redirect if no tickets are selected
    return (
      <div className="max-w-4xl mx-auto text-center">
        <Card>
          <CardHeader>
            <CardTitle>Your cart is empty</CardTitle>
          </CardHeader>
          <CardContent>
            <p>Please select some tickets to proceed.</p>
            <Button onClick={() => router.push('/tickets')} className="mt-4">
              <ArrowLeft className="mr-2 h-4 w-4" /> Go back to tickets
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
      <div className="md:col-span-2">
        <Card className="shadow-lg overflow-hidden">
          <CardHeader className="bg-muted/30 p-6">
            <CardTitle className="font-headline text-2xl">
              Order Summary
            </CardTitle>
            <CardDescription>
              Review your selections before proceeding to payment.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6">
            <div className="space-y-6">
              <div>
                <h3 className="font-headline text-lg mb-4 flex items-center gap-3">
                  <Ticket className="w-5 h-5 text-primary" /> Tickets
                </h3>
                <div className="space-y-4 pl-8">
                  {ticketEntries.map((ticket) => (
                    <div
                      key={ticket.id}
                      className="flex justify-between items-start"
                    >
                      <div>
                        <p className="font-semibold">
                          {ticket.quantity}x {ticket.title}
                        </p>
                        <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                          <Image
                            src="/images/currency.svg"
                            alt="USD"
                            width={12}
                            height={12}
                          />
                          {ticket.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} each
                        </p>
                      </div>
                      <p className="font-semibold text-right flex items-center gap-1.5">
                        <Image
                          src="/images/currency.svg"
                          alt="USD"
                          width={14}
                          height={14}
                        />
                        {(ticket.price * ticket.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {addOnEntries.length > 0 && (
                <div>
                  <Separator className="my-6" />
                  <h3 className="font-headline text-lg mb-4 flex items-center gap-2">
                    <PlusCircle className="w-5 h-5 text-primary" />{" "}
                    Enhancements
                  </h3>
                  <div className="space-y-4 pl-7">
                    {addOnEntries.map((addOn) => (
                      <div
                        key={addOn.id}
                        className="flex justify-between items-start"
                      >
                        <div>
                          <p className="font-semibold">
                            {addOn.quantity}x {addOn.title}
                          </p>
                          <p className="text-sm text-muted-foreground flex items-center gap-1.5">
                            <Image
                              src="/images/currency.svg"
                              alt="USD"
                              width={12}
                              height={12}
                            />
                            {addOn.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} each
                          </p>
                        </div>
                        <p className="font-semibold text-right flex items-center gap-1.5">
                          <Image
                            src="/images/currency.svg"
                            alt="USD"
                            width={14}
                            height={14}
                          />
                          {(addOn.price * addOn.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
          <CardFooter className="bg-muted/30 p-4 mt-6">
            <div className="flex items-center space-x-2">
              <Checkbox id="terms" checked={agreedToTerms} onCheckedChange={(checked) => setAgreedToTerms(checked as boolean)} />
              <label
                htmlFor="terms"
                className="text-xs text-muted-foreground"
              >
                By proceeding, you agree to our{' '}
                <Link href="#" className="underline hover:text-primary">
                  Terms of Service
                </Link>{' '}
                and{' '}
                <Link href="#" className="underline hover:text-primary">
                  Privacy Policy
                </Link>
                .
              </label>
            </div>
          </CardFooter>
        </Card>
      </div>

      <div className="md:col-span-1">
        <div className="space-y-6 sticky top-24">
          <Card>
            <CardHeader>
              <CardTitle className="font-headline">Promocode</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex gap-2">
                <Input placeholder="Gift or promo code" />
                <Button variant="secondary">Apply</Button>
              </div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-xl">Totals</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              <div className="flex justify-between">
                <p className="text-muted-foreground">Ticket Total</p>
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Image
                    src="/images/currency.svg"
                    alt="USD"
                    width={14}
                    height={14}
                  />
                  {ticketTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-muted-foreground">Enhancements Total</p>
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Image
                    src="/images/currency.svg"
                    alt="USD"
                    width={14}
                    height={14}
                  />
                  {addOnsTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-muted-foreground">Subtotal</p>
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Image
                    src="/images/currency.svg"
                    alt="USD"
                    width={14}
                    height={14}
                  />
                  {subTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <div className="flex justify-between">
                <p className="text-muted-foreground">VAT (5%)</p>
                <p className="font-semibold text-foreground flex items-center gap-1.5">
                  <Image
                    src="/images/currency.svg"
                    alt="USD"
                    width={14}
                    height={14}
                  />
                  {vat.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
              <Separator className="my-2" />
              <div className="flex justify-between items-center pt-2">
                <p className="text-xl font-bold font-headline text-primary">
                  Grand Total
                </p>
                <p className="text-xl font-bold font-headline text-primary flex items-center gap-1.5">
                  <Image
                    src="/images/currency.svg"
                    alt="USD"
                    width={18}
                    height={18}
                  />
                  {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
