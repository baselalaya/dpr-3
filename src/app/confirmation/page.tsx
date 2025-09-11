
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Ticket, PlusCircle, Home, Wallet, Mail } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";


export default function ConfirmationPage() {
  const ticketEntries = [
    { id: '2_parks_1_offer', title: '2 Parks for 1 - Offer', quantity: 2, price: 330.00 },
  ];
  const addOnEntries = [
    { id: 'qfast', title: 'Q-Fast', quantity: 2, price: 150.00 },
  ];

  const ticketTotal = ticketEntries.reduce((acc, ticket) => acc + (ticket.price * ticket.quantity), 0);
  const addOnsTotal = addOnEntries.reduce((acc, addOn) => acc + (addOn.price * addOn.quantity), 0);
  const subTotal = ticketTotal + addOnsTotal;
  const vat = subTotal * 0.05;
  const total = subTotal + vat;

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
                
                {ticketEntries.map(ticket => (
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
                    <p className="font-semibold text-lg flex items-center gap-1.5">
                        <Image src="/images/currency.svg" alt="AED" width={16} height={16} />
                        {(ticket.price * ticket.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                ))}
                
                {addOnEntries.map(addOn => (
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
                    <p className="font-semibold text-lg flex items-center gap-1.5">
                        <Image src="/images/currency.svg" alt="AED" width={16} height={16} />
                        {(addOn.price * addOn.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </p>
                  </div>
                ))}

              </div>
              <Separator />
               <div className="space-y-2 text-right">
                    <p className="text-muted-foreground flex items-center justify-end gap-2">Subtotal: 
                        <span className="w-24 inline-block text-right flex items-center gap-1.5">
                           <Image src="/images/currency.svg" alt="AED" width={12} height={12} /> {subTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </p>
                    <p className="text-muted-foreground flex items-center justify-end gap-2">VAT (5%): 
                        <span className="w-24 inline-block text-right flex items-center gap-1.5">
                           <Image src="/images/currency.svg" alt="AED" width={12} height={12} /> {vat.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </p>
                    <p className="text-xl font-bold font-headline text-primary flex items-center justify-end gap-2">Total: 
                        <span className="w-24 inline-block text-right flex items-center gap-1.5">
                            <Image src="/images/currency.svg" alt="AED" width={16} height={16} /> {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </span>
                    </p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 p-6">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 w-full">
                <Button size="lg" className="w-full">
                <Download className="mr-2 h-4 w-4" />
                Download PDF
                </Button>
                <Button size="lg" variant="default" className="w-full bg-black hover:bg-gray-800 text-white">
                <Wallet className="mr-2 h-4 w-4" />
                Add to Wallet
                </Button>
                <Button size="lg" variant="default" className="w-full bg-black hover:bg-gray-800 text-white">
                <Mail className="mr-2 h-4 w-4" />
                Send to Email
                </Button>
                <Button size="lg" variant="outline" className="w-full sm:col-span-3" asChild>
                    <Link href="/">
                        <Home className="mr-2 h-4 w-4" />
                        Back to Home
                    </Link>
                </Button>
            </div>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
