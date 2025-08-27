import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

const attractions = [
  {
    title: 'John Wick: Open Contract',
    description: 'Based on the hit movie franchise, choose to help or hunt John Wick on this 4D free-flying coaster.',
    park: 'MOTIONGATE™ Dubai',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/john_wick_0.webp',
    aiHint: "action movie roller coaster"
  },
  {
    title: 'Dragon\'s Apprentice',
    description: 'A captivating roller coaster for the younger guests, with dizzying twists and turns.',
    park: 'LEGOLAND® Dubai',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-08/Dragons%20Apprentice%20-%201%20Edited.webp',
    aiHint: "kids roller coaster"
  },
  {
    title: 'Hala Madrid Coaster',
    description: 'Experience the exhilarating journey of the Hala Madrid Coaster, the first of its kind in the region.',
    park: 'Real Madrid World',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2025-01/555x432px%20-%20Thrill%20Rides_0.webp',
    aiHint: "fast roller coaster"
  },
];

export default function AttractionsHighlight() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Unmissable Attractions</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Discover record-breaking roller coasters, thrilling water slides, and captivating live shows.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {attractions.map((attraction) => (
          <Card key={attraction.title} className="overflow-hidden group relative border-2 border-transparent hover:border-primary transition-all duration-300 shadow-lg hover:shadow-2xl rounded-xl">
             <CardContent className="p-0">
                <Image
                    src={attraction.image}
                    alt={attraction.title}
                    width={600}
                    height={400}
                    className="w-full h-96 object-cover transition-transform duration-500 ease-in-out group-hover:scale-110"
                    data-ai-hint={attraction.aiHint}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
                
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                     <h3 className="text-2xl font-headline font-bold drop-shadow-md">{attraction.title}</h3>
                     <p className="text-sm font-semibold opacity-90 drop-shadow-md">{attraction.park}</p>
                </div>

                <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center p-6 text-center text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <h3 className="text-2xl font-headline font-bold mb-2">{attraction.title}</h3>
                    <p className="mb-4 text-white/90">{attraction.description}</p>
                    <Button variant="secondary">
                        Learn More <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
