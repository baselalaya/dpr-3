import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import Link from 'next/link';

const attractions = [
  {
    title: 'Discovery Centre Aquarium',
    description: 'A fascinating interactive learning zone where you get to explore exotic aquatic life amongst vibrant coral reefs.',
    park: 'LEGOLAND® Dubai',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-discovery-centre-aquarium-attraction-thumbnail_0.webp',
    link: 'https://www.dubaiparksandresorts.com/en/legoland-dubai/attraction/discovery-centre-aquarium',
    aiHint: "aquarium fish"
  },
  {
    title: 'Duplo Splash Safari',
    description: 'A splashy play area dedicated to toddlers, with four larger than life LEGO® DUPLO® characters.',
    park: 'LEGOLAND® Water Park',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-02/legoland-waterpark-dubaisplashsafarianimalpoolarea-attraction-thumbnail.jpg',
    link: 'https://www.dubaiparksandresorts.com/en/legoland-waterpark/attraction/duplo-splash-safari-animal-pool-park',
    aiHint: "toddler water play"
  },
  {
    title: 'Tidal Tube',
    description: 'Get ready to whoosh! Speed down the pitch-black Tidal Tube, a twisting 240-foot enclosed slide.',
    park: 'LEGOLAND® Water Park',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2024-02/legoland-waterpark-tidaltube-attraction-thumbnail.jpg',
    link: 'https://www.dubaiparksandresorts.com/en/legoland-waterpark/attraction/tidal-tube',
    aiHint: "water slide tube"
  },
];

export default function AttractionsHighlight() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">Unmissable Attractions</h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground">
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
                    <Button variant="secondary" asChild>
                        <Link href={attraction.link}>
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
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
