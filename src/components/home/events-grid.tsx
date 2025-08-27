
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '../ui/button';
import Link from 'next/link';

const events = [
  {
    title: 'Lord Vampyre’s Monster Party',
    date: 'October',
    description: 'The entire Resort transforms into a monster bash! Join the Brick-or-Treat trail, build your own LEGO® pumpkin and more!',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2025-06/LLD%20EVENT%20SERIES%202025_Lord%20Vampyre_0.jpg',
    link: 'https://www.dubaiparksandresorts.com/en/event/lord-vampyres-monster-party',
    aiHint: 'halloween lego vampire'
  },
  {
    title: '54th Eid Al Etihad',
    date: 'December',
    description: 'Enjoy a lively parade, snap pictures with the hugely popular LEGO® Salute Model and explore fun games, LEGO® builds and arts & crafts.',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2025-06/LLD%20EVENT%20SERIES%202025_EID%20Al%20Etihad_1.jpg',
    link: 'https://www.dubaiparksandresorts.com/en/event/54th-eid-al-etihad',
    aiHint: 'uae national day lego'
  },
  {
    title: 'Festive Bricktacular',
    date: 'December - January',
    description: 'Step into Santa\'s grotto, enjoy the elves’ playful dances, take part in the Festive Fun Calendar for awesome prizes, and more!',
    image: 'https://www.dubaiparksandresorts.com/sites/default/files/2025-06/LLD%20EVENT%20SERIES%202025_Festive_0.jpg',
    link: 'https://www.dubaiparksandresorts.com/en/event/festive-bricktacular',
    aiHint: 'christmas lego'
  },
];

export default function EventsGrid() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">What's Happening</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          There's always something new and exciting at Dubai Parks and Resorts.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {events.map((event) => (
          <Card key={event.title} className="overflow-hidden group flex flex-col">
            <div className="relative">
              <Image
                src={event.image}
                alt={event.title}
                width={600}
                height={400}
                className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={event.aiHint}
              />
               <Badge variant="secondary" className="absolute top-4 right-4">{event.date}</Badge>
            </div>
            <CardHeader className="flex-grow">
              <CardTitle className="font-headline">{event.title}</CardTitle>
               <CardDescription className="pt-2">{event.description}</CardDescription>
            </CardHeader>
            <CardContent>
                <Button asChild variant="link" className="p-0">
                    <Link href={event.link}>
                        Learn More
                    </Link>
                </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
