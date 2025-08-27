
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
import { ArrowRight } from 'lucide-react';

export default function HotelsPage() {
  return (
    <div className="space-y-12">
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-headline font-bold">
          Stay With Us
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Choose from our unique hotels and stay in the heart of the action.
          Perfect for families and thrill-seekers alike.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {hotels.map((hotel) => (
          <Card
            key={hotel.id}
            className="overflow-hidden shadow-lg hover:shadow-2xl transition-shadow duration-300 flex flex-col"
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
            <CardFooter className="p-6 bg-muted/50 flex justify-between items-center">
              <div>
                <p className="text-sm text-muted-foreground">Rooms from</p>
                <p className="text-2xl font-bold text-primary">
                  AED {hotel.price.toFixed(2)}
                  <span className="text-sm font-normal text-muted-foreground">
                    {' '}
                    / night
                  </span>
                </p>
              </div>
              <Button asChild size="lg">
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
