
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { hotels } from '@/lib/hotel-data';

export default function HotelsTeaser() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Stay and Play</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Extend your adventure with a stay at one of our amazing family-friendly hotels.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {hotels.map((hotel, index) => (
          <Card 
            key={hotel.name} 
            className={cn(
              "overflow-hidden border-none shadow-xl group",
              index === 2 && "md:col-span-2"
            )}
          >
            <CardContent className="p-0 relative">
              <div className={cn("w-full h-96", index === 2 && "md:h-[450px]")}>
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
        ))}
      </div>
    </section>
  );
}
