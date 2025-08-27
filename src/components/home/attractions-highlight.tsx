import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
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
          <Card key={attraction.title} className="overflow-hidden flex flex-col group transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
            <div className="relative">
              <Image
                src={attraction.image}
                alt={attraction.title}
                width={600}
                height={400}
                className="w-full h-56 object-cover"
                data-ai-hint={attraction.aiHint}
              />
            </div>
            <div className="flex flex-col flex-grow">
              <CardHeader>
                <CardTitle className="font-headline">{attraction.title}</CardTitle>
                <CardDescription>{attraction.park}</CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground">{attraction.description}</p>
              </CardContent>
              <CardFooter>
                  <Button variant="outline" className="w-full">
                      Learn More <ArrowRight className="ml-2 h-4 w-4" />
                  </Button>
              </CardFooter>
            </div>
          </Card>
        ))}
      </div>
    </section>
  );
}
