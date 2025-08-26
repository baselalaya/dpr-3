
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';

const parks = [
  {
    name: 'Motiongate™ Dubai',
    description: 'Experience Hollywood like never before',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/motiongate-homepage-thumbnail_0.webp',
    aiHint: 'movie theme park'
  },
  {
    name: 'Real Madrid World',
    description: 'The world\'s first Real Madrid themed park',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2025-07/314x313%20-%20RMW-Thumbnail-HP.webp',
    aiHint: 'football stadium night'
  },
  {
    name: 'LEGOLAND® Dubai',
    description: 'Build your way through non-stop interactive fun',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolanddubai.webp',
    aiHint: 'lego world'
  },
  {
    name: 'LEGOLAND® Water Park',
    description: 'Splash into a world of LEGO® adventures',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolandwaterpark.webp',
    aiHint: 'water park kids'
  },
];

export default function ParksGrid() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Explore Our Parks</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Choose your thrill! From Hollywood blockbusters and football fever to LEGO® adventures, we have a world for everyone.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-8">
        {parks.map((park) => (
          <Card key={park.name} className="overflow-hidden group cursor-pointer transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <CardContent className="relative p-0 aspect-[3/4] flex flex-col justify-end items-center text-center text-white">
              <Image
                src={park.image}
                alt={park.name}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={park.aiHint}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent"></div>
              <div className="relative z-10 p-6 flex flex-col items-center h-full justify-end text-center">
                <h3 className="text-2xl font-headline font-bold text-white drop-shadow-lg">{park.name}</h3>
                <p className="mt-2 font-semibold text-white/90 drop-shadow-lg">{park.description}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
