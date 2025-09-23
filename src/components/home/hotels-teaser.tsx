
import Image from 'next/image';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { hotels as hotelData } from '@/lib/hotel-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";

export default function HotelsTeaser() {
  // Create a stable copy for rendering to avoid hydration issues from other components potentially modifying the imported array.
  const hotels = [...hotelData];
  
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Stay and Play</h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground">
          Extend your adventure with a stay at one of our amazing family-friendly hotels.
        </p>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent className="-ml-4">
          {hotels.map((hotel) => (
            <CarouselItem key={hotel.name} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
              <div className="h-full">
               <Card 
                key={hotel.name} 
                className="overflow-hidden shadow-xl group h-full flex flex-col"
              >
                <CardHeader className="p-0">
                  <div className="relative w-full h-64">
                    <Image
                      src={hotel.image}
                      alt={hotel.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={hotel.aiHint}
                    />
                  </div>
                </CardHeader>
                <CardContent className="p-6 flex-grow flex flex-col">
                    <CardTitle className="font-headline text-2xl mb-2">{hotel.name}</CardTitle>
                    <CardDescription className="flex-grow">{hotel.description}</CardDescription>
                </CardContent>
                <CardFooter className="p-6 bg-muted/30 mt-auto">
                    <Button asChild variant="secondary" size="lg" className="w-full">
                        <Link href="/hotels">
                            Explore Stays <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </CardFooter>
              </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
      </Carousel>
    </section>
  );
}
