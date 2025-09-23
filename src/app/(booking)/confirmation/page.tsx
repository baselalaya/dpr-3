
"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Ticket, PlusCircle, Home, Mail, Wallet, MapPin, Clock, Utensils, Sun, Info, Calendar, Printer, Bed, Phone } from "lucide-react";
import Link from 'next/link';
import Image from "next/image";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";
import { useBooking } from "@/context/booking-context";
import { format } from "date-fns";


export default function ConfirmationPage() {
  const { selectedTickets, selectedAddOns } = useBooking();

  const ticketEntries = Object.values(selectedTickets).map(ticket => ({
      ...ticket,
      ref: `REF-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
      date: format(new Date(), 'dd MMMM yyyy'),
  }));

  const addOnEntries = Object.values(selectedAddOns).map(addOn => ({
      ...addOn,
      ref: `REF-${Math.random().toString(36).substr(2, 8).toUpperCase()}`,
      date: format(new Date(), 'dd MMMM yyyy'),
  }));

  const allEntries = [...ticketEntries, ...addOnEntries];

  const quickActions = [
    { icon: Wallet, text: 'Add to Apple Wallet', href: '#' },
    { icon: Calendar, text: 'Add to Calendar', href: '#' },
    { icon: Download, text: 'Download', href: '#' },
    { icon: Printer, text: 'Print', href: '#' },
    { icon: Mail, text: 'Email', href: '#' }
  ];

  const adventureLinks = [
    { icon: MapPin, title: 'Get Directions', description: 'Find the best route to the park.', href: '#' },
    { icon: Calendar, title: 'Events Calendar', description: 'See what\'s happening during your visit.', href: '#' },
    { icon: Bed, title: 'Where to Stay', description: 'Explore our themed hotels.', href: '/hotels' },
    { icon: Utensils, title: 'Restaurants', description: 'Discover dining options.', href: '#' }
  ];

  if (allEntries.length === 0) {
    return (
        <div className="bg-background py-12 sm:py-16">
            <div className="container mx-auto px-4">
                <Card className="max-w-md mx-auto text-center">
                    <CardHeader>
                        <CardTitle>Nothing to confirm</CardTitle>
                        <CardDescription>Your cart is empty. Please book some tickets first.</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <Button asChild>
                            <Link href="/tickets">Go to Tickets</Link>
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
  }

  return (
    <div className="bg-white/30 py-12 sm:py-16 rounded-lg">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div>
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-8">
              <h1 className="text-3xl font-headline font-bold text-foreground mb-4 sm:mb-0">Your Journey Begins Here:</h1>
              <div className="flex items-center gap-2">
                <TooltipProvider>
                  {quickActions.map(action => (
                    <Tooltip key={action.text}>
                      <TooltipTrigger asChild>
                        <Button asChild variant="outline" size="icon" className="rounded-full h-10 w-10 group hover:bg-primary">
                           <Link href={action.href}>
                              <action.icon className="w-5 h-5 text-muted-foreground group-hover:text-white" />
                           </Link>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>{action.text}</p>
                      </TooltipContent>
                    </Tooltip>
                  ))}
                </TooltipProvider>
              </div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {allEntries.map(item => (
                Array.from({ length: item.quantity }).map((_, i) => (
                  <Card key={`${item.id}-${i}`} className="shadow-lg overflow-hidden flex">
                    <CardContent className="p-4 flex-1">
                      <p className="font-bold text-primary">{item.title}</p>
                      <p className="text-xs text-muted-foreground">Ref Number: {item.ref}</p>
                      <p className="text-xs text-muted-foreground">Date: {item.date}</p>
                    </CardContent>
                    <div className="bg-white p-4 flex items-center justify-center">
                        <Image src="/images/barcode-placeholder.png" alt="Barcode" width={150} height={50} data-ai-hint="barcode" />
                    </div>
                  </Card>
                ))
              ))}
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-headline font-bold text-foreground mb-6">Finding Your Way to Adventure</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              {adventureLinks.map(link => (
                <Link href={link.href} key={link.title}>
                  <Card className="text-center p-8 h-full hover:shadow-xl hover:border-primary/50 transition-all">
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mx-auto mb-4">
                      <link.icon className="w-8 h-8" />
                    </div>
                    <h3 className="text-xl font-headline font-bold">{link.title}</h3>
                    <p className="text-muted-foreground">{link.description}</p>
                  </Card>
                </Link>
              ))}
            </div>
          </div>
          
          <div>
            <h2 className="text-2xl font-headline font-bold text-foreground mb-6">Get in Touch</h2>
            <Card className="shadow-lg">
                <CardContent className="p-8 grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="flex items-start gap-4">
                        <Phone className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="font-headline text-lg font-bold">Call us</h3>
                            <p className="text-muted-foreground">Within UAE: 800 AMAZING (2629464)</p>
                            <p className="text-muted-foreground">International: +971 4 820 0000</p>
                            <p className="text-xs text-muted-foreground mt-1">10:00 am to 08:00 pm GST</p>
                        </div>
                    </div>
                     <div className="flex items-start gap-4">
                        <Mail className="w-8 h-8 text-primary mt-1"/>
                        <div>
                            <h3 className="font-headline text-lg font-bold">Email</h3>
                            <a href="mailto:AmazingService@DubaiParksandResorts.com" className="text-primary hover:underline">AmazingService@DubaiParksandResorts.com</a>
                        </div>
                    </div>
                </CardContent>
            </Card>
          </div>

          <div className="text-center">
            <Button asChild variant="outline">
              <Link href="/">
                <Home className="mr-2 h-4 w-4" />
                Back to Home
              </Link>
            </Button>
          </div>

        </div>
      </div>
    </div>
  );
}

    