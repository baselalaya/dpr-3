
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';

const hotels = [
  {
    name: 'Lapita™, Dubai Parks and Resorts',
    description: 'A Polynesian-themed family resort, offering a unique and immersive experience right at the heart of the action.',
    image: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/lapita/lapita-teaser-555x432.jpg',
    logo: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/lapita/lapita-logo.svg',
    aiHint: 'tropical resort pool',
  },
  {
    name: 'Rove At The Park',
    description: 'A vibrant and modern hotel perfect for adventurous travelers looking for a convenient and fun place to stay.',
    image: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/rove/rove-teaser-555x432.jpg',
    logo: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/rove/logo/rove-logo-w.svg',
    aiHint: 'modern hotel exterior',
  },
    {
    name: 'LEGOLAND® Hotel',
    description: 'The ultimate family adventure! Stay in a fully LEGO® themed room just steps away from LEGOLAND® Dubai.',
    image: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/hotels/legoland-hotel/legoland-hotel-teaser-555x432.jpg',
    logo: 'https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/our-hotels/legoland-hotel-logo.svg',
    aiHint: 'lego hotel exterior',
    fullWidth: true,
  },
];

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
        {hotels.map((hotel) => (
          <Card 
            key={hotel.name} 
            className={cn(
              "overflow-hidden border-none shadow-xl group",
              hotel.fullWidth && "md:col-span-2"
            )}
          >
            <CardContent className="p-0 relative">
              <div className={cn("w-full h-96", hotel.fullWidth && "md:h-[450px]")}>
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
                    <Image
                    src={hotel.logo}
                    alt={`${hotel.name} logo`}
                    width={150}
                    height={50}
                    className="h-12 w-auto mb-4 invert"
                    />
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
