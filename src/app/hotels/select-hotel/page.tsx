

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
  CarouselDots,
} from "@/components/ui/carousel";

export default function SelectHotelPage() {
    const { selectHotel } = useHotelBooking();
    const router = useRouter();

  const handleSelectHotel = (hotelId: string) => {
    selectHotel(hotelId);
    router.push(`/hotels/${hotelId}`);
  };

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-headline font-bold text-foreground">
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
          {hotels.map((hotel) => (
            <CarouselItem key={hotel.id} className="pl-4 basis-11/12 md:basis-1/2 lg:basis-1/3">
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
                      <p className="text-xl font-bold text-primary flex items-center gap-1.5">
                         <Image src="/images/AED-currency.svg" alt="AED" width={20} height={20} />
                         <span>
                            {hotel.price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                            <span className="text-sm font-normal text-muted-foreground">
                            {' '}
                            / night
                            </span>
                         </span>
                      </p>
                    </div>
                    <Button asChild size="lg">
                      <Link href="#" onClick={(e) => {
                          e.preventDefault();
                          handleSelectHotel(hotel.id);
                      }}>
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
        <CarouselDots />
      </Carousel>
    </div>
  );
}
