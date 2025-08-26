
import Image from 'next/image';
import Link from 'next/link';
import { HOTEL_DATA } from '@/data/hotel-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import StarRating from '@/components/star-rating';

export default function SelectHotelPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Stay and Play at Dubai Parks and Resorts</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Choose from our unique hotels, each offering a magical experience just steps away from the theme parks.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-8">
        {HOTEL_DATA.map(hotel => (
          <Card key={hotel.id} className="overflow-hidden shadow-lg transition-all hover:shadow-xl">
            <div className="grid grid-cols-1 md:grid-cols-12">
               <div className="md:col-span-5 lg:col-span-4">
                 <div className="relative h-64 md:h-full w-full">
                    <Image
                        src={hotel.image}
                        alt={hotel.name}
                        fill
                        className="object-cover"
                        data-ai-hint={hotel.aiHint}
                    />
                 </div>
               </div>
               <div className="md:col-span-7 lg:col-span-8">
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-2xl font-headline">{hotel.name}</CardTitle>
                            <CardDescription className="mt-2">
                                <StarRating rating={5} />
                            </CardDescription>
                        </div>
                        <Image src={hotel.logo} alt={`${hotel.name} logo`} width={120} height={50} className="h-10 w-auto invert brightness-0" />
                    </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground max-w-prose">{hotel.description}</p>
                </CardContent>
                <CardFooter className="flex-col sm:flex-row items-start sm:items-center sm:justify-between gap-4">
                    <div>
                        <p className="text-sm text-muted-foreground">Rooms from</p>
                        <p className="text-2xl font-bold font-headline text-primary">
                            AED {Math.min(...hotel.rooms.map(r => r.price)).toFixed(2)}
                            <span className="text-sm font-normal text-muted-foreground"> / night</span>
                        </p>
                    </div>
                  <Button asChild size="lg" className="font-bold">
                    <Link href={`/hotels/${hotel.id}`}>
                      View Rooms <ArrowRight className="ml-2 h-5 w-5" />
                    </Link>
                  </Button>
                </CardFooter>
               </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
