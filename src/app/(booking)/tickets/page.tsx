
"use client";

import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Plus, Minus, Info, User } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { useBooking } from '@/context/booking-context';
import Image from 'next/image';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";

export default function SelectTicketsPage() {
  const router = useRouter();
  const {
    tickets,
    selectedTickets,
    updateTicketQuantity,
  } = useBooking();

  return (
    <div className="space-y-8">
      <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
        <div>
            <h2 className="text-xl md:text-2xl font-headline font-bold text-foreground">Please Select Your Tickets</h2>
            <p className="text-muted-foreground text-sm md:text-base">
                Choose Your Park Pass And Embark On An Unforgettable Journey!
            </p>
        </div>
        <div className="flex items-center space-x-2 shrink-0">
            <Switch id="buy-as-gift" />
            <Label htmlFor="buy-as-gift" className="text-sm md:text-base text-foreground">Buy as a gift</Label>
        </div>
      </div>

       <Carousel
        opts={{
          align: "start",
        }}
        className="w-full"
      >
        <CarouselContent>
        {tickets.map(ticket => {
            const isOffer = ticket.title.toLowerCase().includes('offer');
            return (
            <CarouselItem key={ticket.id} className="basis-11/12 md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="h-full py-4 px-0">
                <div className="relative h-full">
                  {isOffer && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 text-base shadow-lg bg-primary text-white">Special Offer</Badge>}
                  {ticket.popular && !isOffer && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 text-base shadow-lg bg-[#89187B] text-white">Most Popular</Badge>}
                  {ticket.tag && !isOffer && <Badge className="absolute -top-2 left-1/2 -translate-x-1/2 z-10 text-base shadow-lg bg-[#89187B] text-white">{ticket.tag}</Badge>}
                  <Card
                    key={ticket.id}
                    className={cn(
                      'flex flex-col transition-all duration-200 ease-in-out h-full',
                      (selectedTickets[ticket.id]?.quantity || 0) > 0 ? 'border-primary ring-2 ring-primary' : 'border-border',
                      isOffer ? 'border-primary/50 bg-[#89187B] text-white' : ''
                    )}
                  >
                    <CardHeader className="p-0">
                        <div className="relative h-48 w-full">
                            <Image src={ticket.image} alt={ticket.title} fill className="object-cover rounded-t-lg" data-ai-hint={ticket.aiHint} />
                        </div>
                        <div className="p-4 md:p-6">
                            <CardTitle className="font-headline text-lg md:text-xl">{ticket.title}</CardTitle>
                            <CardDescription className={cn("mt-1 md:mt-2 text-sm", isOffer ? 'text-white/90' : '')}>{ticket.description}</CardDescription>
                        </div>
                    </CardHeader>
                    <CardContent className="flex-grow space-y-4 px-4 md:px-6">
                      <div className="flex flex-wrap gap-2">
                        {ticket.features.map((feature, i) => (
                            <Badge key={i} variant="default" className={cn("font-normal", isOffer ? "bg-[#89187B] text-white hover:bg-[#89187B]/80" : "bg-primary text-primary-foreground")}>{feature}</Badge>
                        ))}
                      </div>
                      <Button variant="link" className={cn("p-0 h-auto text-sm", isOffer ? 'text-white/80 hover:text-white' : 'text-muted-foreground')}>
                        <Info className="h-4 w-4 mr-1" />
                        Ticket T&Cs
                      </Button>
                    </CardContent>
                    <CardFooter className="flex-col items-start space-y-4 p-4 md:p-6 bg-muted/10 rounded-b-lg mt-auto">
                        <Separator className={cn(isOffer ? 'bg-white/20' : '')} />
                        <div className="w-full">
                            <div className="flex items-center justify-between">
                                <div className={cn(isOffer ? 'text-white' : '')}>
                                    <p className="font-semibold text-sm md:text-base flex items-center gap-2">
                                      <User className={cn("h-4 w-4", isOffer ? "text-white/80" : "text-muted-foreground")} />
                                      No. of Guests
                                    </p>
                                    <p className={cn("text-xs pl-6", isOffer ? "text-white/80" : "text-muted-foreground")}>Kids under 3 enter free</p>
                                </div>
                                <div className="flex items-center gap-2">
                                    <Button variant="outline" size="icon" className={cn("h-8 w-8 rounded-full", isOffer ? "bg-transparent border-white text-white hover:bg-white/20" : "")} onClick={() => updateTicketQuantity(ticket.id, (selectedTickets[ticket.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                                    <span className={cn("text-lg font-bold w-8 text-center", isOffer ? 'text-white' : '')}>{selectedTickets[ticket.id]?.quantity || 0}</span>
                                    <Button variant="outline" size="icon" className={cn("h-8 w-8 rounded-full", isOffer ? "bg-transparent border-white text-white hover:bg-white/20" : "")} onClick={() => updateTicketQuantity(ticket.id, (selectedTickets[ticket.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </div>
                        <Separator className={cn(isOffer ? 'bg-white/20' : '')} />
                        <div className={cn("w-full flex items-end justify-between", isOffer ? 'text-white' : '')}>
                            <div>
                                <p className={cn("text-sm", isOffer ? "text-white/80" : "text-muted-foreground")}>Starting from</p>
                                <p className={cn("text-xs", isOffer ? "text-white/80" : "text-muted-foreground")}>including tax</p>
                            </div>
                            <p className={cn("text-xl md:text-2xl font-bold flex items-center gap-1.5", isOffer ? 'text-white' : 'text-primary')}>
                                <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} className={cn(isOffer ? 'brightness-0 invert' : '')}/>
                                {ticket.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            </p>
                        </div>
                        <div className="flex items-center justify-center text-xs md:text-sm text-muted-foreground p-2 bg-white rounded-lg w-full">
                            <Image src="https://www.dubaiparksandresorts.com/modules/custom/dpr_vgs/images/tabby.svg" alt="Tabby" width={50} height={20} className="mr-2"/>
                            Pay 4 interest-free payments of <Image src="/images/AED-currency.svg" alt="AED" width={12} height={12} className="mx-1 grayscale" /> {(ticket.price / 4).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </div>
                    </CardFooter>
                  </Card>
                </div>
              </div>
            </CarouselItem>
        )})}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
      </Carousel>
    </div>
  );
}
