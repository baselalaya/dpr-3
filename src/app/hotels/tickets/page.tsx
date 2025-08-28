
"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Info, User, ArrowLeft } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useHotelBooking } from '@/context/hotel-booking-context';
import Image from 'next/image';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';

export default function HotelSelectTicketsPage() {
  const router = useRouter();
  const {
    tickets,
    selectedTickets,
    updateTicketQuantity,
  } = useHotelBooking();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex justify-between items-start">
        <div>
            <Button
              variant="link"
              onClick={() => router.back()}
              className="p-0 h-auto mb-4 text-muted-foreground"
            >
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to room selection
            </Button>
            <h2 className="text-2xl font-headline font-bold">Please Select Your Tickets</h2>
            <p className="text-muted-foreground">
                Choose Your Park Pass And Embark On An Unforgettable Journey!
            </p>
        </div>
        <div className="flex items-center space-x-2 pt-2">
            <Switch id="buy-as-gift" />
            <Label htmlFor="buy-as-gift" className="text-base">Buy as a gift</Label>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
        {tickets.map(ticket => (
          <Card
            key={ticket.id}
            className={cn(
              'flex flex-col transition-all duration-200 ease-in-out',
              (selectedTickets[ticket.id]?.quantity || 0) > 0 ? 'border-primary ring-2 ring-primary' : 'border-border'
            )}
          >
             {ticket.popular && <Badge className="absolute -top-3 right-4 z-10">Most Popular</Badge>}
             {ticket.tag && <Badge variant="secondary" className="absolute -top-3 left-4 z-10">{ticket.tag}</Badge>}
            <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                    <Image src={ticket.image} alt={ticket.title} fill className="object-cover rounded-t-lg" data-ai-hint={ticket.aiHint} />
                </div>
                <div className="p-6">
                    <CardTitle className="font-headline text-xl">{ticket.title}</CardTitle>
                    <CardDescription className="mt-2">{ticket.description}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow space-y-4">
              <div className="flex flex-wrap gap-2">
                {ticket.features.map((feature, i) => (
                    <Badge key={i} variant="outline" className="font-normal">{feature}</Badge>
                ))}
              </div>
              <Button variant="link" className="p-0 h-auto text-muted-foreground">
                <Info className="h-4 w-4 mr-1" />
                Ticket T&Cs
              </Button>
            </CardContent>
            <CardFooter className="flex-col items-start space-y-4 p-6 bg-muted/50 rounded-b-lg">
                <Separator />
                <div className="w-full">
                    <div className="flex items-center justify-between">
                         <div>
                            <p className="font-semibold text-base flex items-center gap-2"><User className="h-4 w-4 text-muted-foreground"/> No. of Guests</p>
                            <p className="text-xs text-muted-foreground pl-6">Kids under 3 enter free (ID Required)</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateTicketQuantity(ticket.id, (selectedTickets[ticket.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedTickets[ticket.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateTicketQuantity(ticket.id, (selectedTickets[ticket.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                    </div>
                </div>
                <Separator />
                <div className="w-full flex items-end justify-between">
                     <div>
                        <p className="text-sm text-muted-foreground">Starting from AED</p>
                        <p className="text-xs text-muted-foreground">including tax</p>
                    </div>
                    <p className="text-2xl font-bold text-primary">{ticket.price.toFixed(2)}</p>
                </div>
                <div className="flex items-center justify-center text-sm text-muted-foreground p-2 bg-white rounded-lg w-full">
                    <Image src="https://www.dubaiparksandresorts.com/modules/custom/dpr_vgs/images/tabby.svg" alt="Tabby" width={50} height={20} className="mr-2"/>
                    Pay 4 interest-free payments of AED {(ticket.price / 4).toFixed(2)}
                </div>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
