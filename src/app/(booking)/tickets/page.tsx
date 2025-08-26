
"use client";

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, Plus, Minus, Ticket as TicketIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useBooking } from '@/context/booking-context';

export default function SelectTicketsPage() {
  const router = useRouter();
  const {
    tickets,
    selectedTicket,
    setSelectedTicket,
    adults,
    children,
    setGuests,
  } = useBooking();

  const handleTicketSelection = (id: string) => {
    const ticket = tickets.find(t => t.id === id);
    if (ticket) {
      setSelectedTicket(ticket);
    }
  };
  
  const handleContinue = () => {
      router.push('/add-ons');
  }

  // Set a default ticket on initial load
  useEffect(() => {
    if (!selectedTicket && tickets.length > 0) {
      setSelectedTicket(tickets.find(t => t.popular) || tickets[0]);
    }
  }, [selectedTicket, tickets, setSelectedTicket]);

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-headline font-bold">Select Your Tickets</h2>
        <p className="text-muted-foreground">
            Choose the perfect pass for your amazing day out. Prices are per person.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tickets.map(ticket => (
          <Card
            key={ticket.id}
            onClick={() => handleTicketSelection(ticket.id)}
            className={cn(
              'flex flex-col cursor-pointer transition-all duration-200 ease-in-out hover:shadow-lg',
              selectedTicket?.id === ticket.id ? 'border-primary ring-2 ring-primary' : 'border-border'
            )}
          >
             {ticket.popular && <Badge className="absolute -top-3 right-4 z-10">Most Popular</Badge>}
            <CardHeader>
              <CardTitle className="font-headline text-xl">{ticket.title}</CardTitle>
              <CardDescription>{ticket.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-3xl font-bold mb-4">
                AED {ticket.price}
                <span className="text-sm font-normal text-muted-foreground">/person</span>
              </p>
              <ul className="space-y-2 text-sm text-muted-foreground">
                {ticket.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-2">
                    <Check className="h-4 w-4 text-green-500" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
            <CardFooter>
                 <Button variant={selectedTicket?.id === ticket.id ? "default" : "outline"} className="w-full">
                    {selectedTicket?.id === ticket.id ? 'Selected' : 'Select'}
                </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
      
      <Card className="w-full">
        <CardHeader>
            <CardTitle className="font-headline">How Many Guests?</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold">Adults</p>
                    <p className="text-sm text-muted-foreground">Ages 12+</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(Math.max(1, adults - 1), children)}><Minus className="h-4 w-4" /></Button>
                    <span className="text-lg font-bold w-10 text-center">{adults}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(adults + 1, children)}><Plus className="h-4 w-4" /></Button>
                </div>
            </div>
            <Separator />
            <div className="flex items-center justify-between">
                <div>
                    <p className="font-semibold">Children</p>
                    <p className="text-sm text-muted-foreground">Ages 3-11</p>
                </div>
                <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(adults, Math.max(0, children - 1))}><Minus className="h-4 w-4" /></Button>
                    <span className="text-lg font-bold w-10 text-center">{children}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => setGuests(adults, children + 1)}><Plus className="h-4 w-4" /></Button>
                </div>
            </div>
        </CardContent>
      </Card>

      <div className="flex justify-end">
        <Button size="lg" onClick={handleContinue} disabled={!selectedTicket}>
          Continue
          <TicketIcon className="ml-2 h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}
