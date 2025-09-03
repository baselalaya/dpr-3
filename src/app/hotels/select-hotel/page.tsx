
"use client"
import Image from 'next/image';
import Link from 'next/link';
import { hotels } from '@/lib/hotel-data';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ArrowRight, ArrowLeft } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { useHotelBooking } from '@/context/hotel-booking-context';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

export default function SelectHotelPage() {
    const { selectHotel } = useHotelBooking();
    const router = useRouter();

  return (
    <div className="space-y-8">
      <Button variant="link" asChild className="p-0 h-auto mb-4 text-muted-foreground">
        <Link href="/hotels">
          <ArrowLeft className="mr-2 h-4 w-4" /> Back to dates
        </Link>
      </Button>
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Available Hotels
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Showing hotels based on your guest selection. Please select a hotel to see room availability.
        </p>
      </div>

      <Carousel
        opts={{
          align: "start",
        }}
        className="w-full max-w-6xl mx-auto"
      >
        <CarouselContent className="-ml-4">
          {[...hotels].reverse().map((hotel) => (
            <CarouselItem key={hotel.id} className="md:basis-1/2 lg:basis-1/3 pl-4">
              <div className="h-full">
                <Card
                  className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col h-full"
                >
                  <CardHeader className="p-0">
                    <div className="relative h-64 w-full">
                      <Image
                        src={hotel.image}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                        data-ai-hint={hotel.aiHint}
                      />
                    </div>
                  </CardHeader>
                  <CardContent className="p-6 flex-grow">
                    <CardTitle className="font-headline text-2xl mb-2">
                      {hotel.name}
                    </CardTitle>
                    <CardDescription>{hotel.description}</CardDescription>
                  </CardContent>
                  <CardFooter className="p-6 bg-muted/50 flex justify-between items-center mt-auto">
                    <div>
                      <p className="text-sm text-muted-foreground">Rooms from</p>
                      <p className="text-2xl font-bold text-primary flex items-center gap-1.5">
                         <Image src="/images/currency.svg" alt="AED" width={20} height={20} />
                        {hotel.price.toFixed(2)}
                        <span className="text-sm font-normal text-muted-foreground">
                          {' '}
                          / night
                        </span>
                      </p>
                    </div>
                    <Button asChild size="lg">
                      <Link href={`/hotels/${hotel.id}`} onClick={() => selectHotel(hotel.id)}>
                          Select Hotel <ArrowRight className="ml-2 h-5 w-5" />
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
      </Carousel>
    </div>
  );
}
