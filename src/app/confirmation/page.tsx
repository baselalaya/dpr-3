
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Ticket, PlusCircle, Home, Mail, Wallet, MapPin, Clock, Utensils, Sun, Info } from "lucide-react";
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

  const whatsNextItems = [
    {
      icon: Clock,
      title: 'Park Timings',
      description: 'Check the park hours to plan your arrival.',
      href: '#'
    },
    {
      icon: MapPin,
      title: 'Park Map',
      description: 'Familiarize yourself with the park layout.',
      href: '#'
    },
    {
      icon: Sun,
      title: 'Weather',
      description: 'Dubai is sunny! Dress comfortably.',
      href: '#'
    },
    {
      icon: Info,
      title: 'Helpful Tips',
      description: 'View our tips for a smooth visit.',
      href: '#'
    }
  ]

  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <div className="max-w-2xl mx-auto space-y-8">
            <Card className="overflow-hidden shadow-lg border-2 border-primary">
            <CardHeader className="bg-primary/10 text-center p-6">
                <CheckCircle className="w-16 h-16 text-primary mx-auto mb-4" />
                <CardTitle className="text-3xl font-headline text-primary">Booking Confirmed!</CardTitle>
                <CardDescription className="text-primary/90">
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
                        <p className="font-semibold text-lg flex items-center gap-1.5 text-primary">
                            <Image src="/images/AED-currency.svg" alt="AED" width={16} height={16} />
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
                        <p className="font-semibold text-lg flex items-center gap-1.5 text-primary">
                            <Image src="/images/AED-currency.svg" alt="AED" width={16} height={16} />
                            {(addOn.price * addOn.quantity).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                    </div>
                    ))}

                </div>
                <Separator />
                <div className="space-y-2 text-right">
                        <p className="text-muted-foreground flex items-center justify-end gap-2">Subtotal: 
                            <span className="w-24 inline-block text-right flex items-center gap-1.5 text-primary">
                            <Image src="/images/AED-currency.svg" alt="AED" width={12} height={12} /> {subTotal.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </p>
                        <p className="text-muted-foreground flex items-center justify-end gap-2">VAT (5%): 
                            <span className="w-24 inline-block text-right flex items-center gap-1.5 text-primary">
                            <Image src="/images/AED-currency.svg" alt="AED" width={12} height={12} /> {vat.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </p>
                        <p className="text-xl font-bold font-headline text-primary flex items-center justify-end gap-2">Total: 
                            <span className="w-24 inline-block text-right flex items-center gap-1.5">
                                <Image src="/images/AED-currency.svg" alt="AED" width={16} height={16} /> {total.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </span>
                        </p>
                </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-6 flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full">
                    <Button size="lg" className="w-full">
                    <Download className="mr-2 h-4 w-4" />
                    Download PDF
                    </Button>
                    <Button size="lg" variant="default" className="w-full bg-black hover:bg-gray-800 text-white">
                        <Image src="/images/apple-wallet.svg" alt="Apple Wallet" width={20} height={20} className="mr-2 filter-white" />
                        Add to Apple Wallet
                    </Button>
                </div>
                <div className="grid grid-cols-1 gap-4 w-full">
                    <Button size="lg" variant="outline" className="w-full">
                        <Mail className="mr-2 h-4 w-4" />
                        Send to Email
                    </Button>
                     <Button size="lg" variant="link" className="w-full sm:col-span-2" asChild>
                        <Link href="/">
                            <Home className="mr-2 h-4 w-4" />
                            Back to Home
                        </Link>
                    </Button>
                </div>
                 <style jsx>{`.filter-white { filter: brightness(0) invert(1); }`}</style>
            </CardFooter>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">What's next?</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="flex flex-col items-center justify-center bg-gray-50 p-6 rounded-lg text-center">
                        <Image src="/images/qr-code-placeholder.svg" alt="QR Code" width={120} height={120} />
                        <h3 className="font-bold mt-4">This is your ticket</h3>
                        <p className="text-sm text-muted-foreground">Present this QR code at the park entrance for seamless entry.</p>
                    </div>
                     <Card className="flex flex-col items-center justify-center p-6 text-center bg-secondary/10 border-secondary">
                        <Utensils className="w-10 h-10 text-secondary mb-3" />
                        <h3 className="font-headline font-bold text-secondary text-lg">Feeling Hungry?</h3>
                        <p className="text-sm text-secondary-foreground-dark mb-4">Explore our dining options and book a table in advance!</p>
                        <Button variant="secondary">Explore Dining</Button>
                    </Card>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle  className="font-headline text-xl">Plan Your Day</CardTitle>
                </CardHeader>
                <CardContent className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {whatsNextItems.map(item => (
                        <Link href={item.href} key={item.title} className="flex flex-col items-center text-center p-4 rounded-lg bg-muted hover:bg-primary/10 group transition-colors">
                            <item.icon className="w-8 h-8 text-muted-foreground group-hover:text-primary transition-colors mb-2" />
                            <p className="font-semibold text-sm">{item.title}</p>
                            <p className="text-xs text-muted-foreground">{item.description}</p>
                        </Link>
                    ))}
                </CardContent>
            </Card>
        </div>
        
      </div>
    </div>
  );
}

