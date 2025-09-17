
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { hotels } from '@/lib/hotel-data';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";

export default function HotelsTeaser() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Stay and Play</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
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
        <CarouselContent className="gap-0 -ml-4">
          {hotels.map((hotel) => (
            <CarouselItem key={hotel.name} className="pl-4 basis-full md:basis-1/2 lg:basis-1/3">
              <div className="h-full">
               <Card 
                key={hotel.name} 
                className="overflow-hidden border-none shadow-xl group h-full flex flex-col"
              >
                <CardContent className="p-0 relative h-full flex-grow">
                  <div className="w-full h-96 md:h-[450px]">
                    <Image
                      src={hotel.image}
                      alt={hotel.name}
                      fill
                      className="object-cover transition-transform duration-300 group-hover:scale-105"
                      data-ai-hint={hotel.aiHint}
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/40 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-8 text-white w-full flex flex-col md:flex-row md:items-end md:justify-between">
                    <div>
                        <h3 className="text-2xl font-headline font-bold mb-2">{hotel.name}</h3>
                        <p className="max-w-md text-lg mb-6 md:mb-0">{hotel.description}</p>
                    </div>
                    <Button asChild variant="secondary" size="lg" className="flex-shrink-0">
                        <Link href="/hotels">
                            Explore Stays <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                  </div>
                </CardContent>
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
