
import Image from 'next/image';
import Link from 'next/link';
import { HOTEL_DATA } from '@/data/hotel-data';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight, Star } from 'lucide-react';
import StarRating from '@/components/star-rating';

// This is now the search results page.
// In a real app, it would take search params and filter results.
export default function HotelSearchResultsPage() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-headline font-bold">Available Hotels</h1>
        <p className="text-muted-foreground mt-2 max-w-2xl">
          Showing hotels based on your guest selection. Please select a hotel to see date availability.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {HOTEL_DATA.map(hotel => (
          <Card key={hotel.id} className="overflow-hidden shadow-lg transition-all hover:shadow-xl flex flex-col">
            <CardHeader className="p-0">
              <div className="relative h-56 w-full">
                  <Image
                      src={hotel.image}
                      alt={hotel.name}
                      fill
                      className="object-cover"
                      data-ai-hint={hotel.aiHint}
                  />
              </div>
              <div className="p-6">
                <div className="flex justify-between items-start">
                    <div>
                        <CardTitle className="text-xl font-headline">{hotel.name}</CardTitle>
                        <CardDescription className="mt-2">
                            <StarRating rating={5} />
                        </CardDescription>
                    </div>
                    <Image src={hotel.logo} alt={`${hotel.name} logo`} width={100} height={40} className="h-8 w-auto invert brightness-0" />
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-muted-foreground text-sm max-w-prose">{hotel.description}</p>
            </CardContent>
            <CardFooter className="flex-col items-start gap-4 p-6 bg-muted/50">
                <div>
                    <p className="text-xs text-muted-foreground">Rooms from</p>
                    <p className="text-xl font-bold font-headline text-primary">
                        AED {Math.min(...hotel.rooms.map(r => r.price)).toFixed(2)}
                        <span className="text-xs font-normal text-muted-foreground"> / night</span>
                    </p>
                </div>
              <Button asChild size="lg" className="font-bold w-full">
                <Link href={`/hotels/${hotel.id}`}>
                  See Availability <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </div>
  );
}
