import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] max-h-[800px] w-full flex items-center justify-center text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=99"
          alt="A thrilling roller coaster at Dubai Parks and Resorts"
          fill
          priority
          className="object-cover"
          data-ai-hint="theme park amusement"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center">
        <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold font-headline drop-shadow-2xl">
          EXPERIENCE AMAZING
        </h1>
        <p className="mt-4 max-w-2xl mx-auto text-lg md:text-xl drop-shadow-lg">
          The Middle East's Largest Integrated Theme Park Destination
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" className="h-14 text-lg">
            Buy Tickets
          </Button>
          <Button size="lg" variant="secondary" className="h-14 text-lg bg-white/20 border-white border-2 hover:bg-white/30 text-white backdrop-blur-sm">
            Book a Hotel
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3 justify-center items-center">
            <Badge variant="outline" className="text-white border-white/50 bg-white/10 backdrop-blur-sm text-sm">3 Theme Parks</Badge>
            <Badge variant="outline" className="text-white border-white/50 bg-white/10 backdrop-blur-sm text-sm">1 Water Park</Badge>
            <Badge variant="outline" className="text-white border-white/50 bg-white/10 backdrop-blur-sm text-sm">Over 100+ Rides</Badge>
            <Badge variant="outline" className="text-white border-white/50 bg-white/10 backdrop-blur-sm text-sm">2 Hotels</Badge>
        </div>
      </div>
    </section>
  );
}
