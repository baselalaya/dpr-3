import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

const events = [
  {
    title: 'Summer Splash Fest',
    date: 'June 1 - August 31',
    description: 'Dive into a world of water fun with special shows, activities, and surprises all summer long.',
    image: 'https://picsum.photos/600/400?random=31',
    aiHint: 'summer pool party'
  },
  {
    title: 'LEGOLAND® Monster Party',
    date: 'October 1 - October 31',
    description: 'Join the spooktacular fun at our annual Monster Party with monstrously fun activities and shows.',
    image: 'https://picsum.photos/600/400?random=32',
    aiHint: 'halloween kids party'
  },
  {
    title: 'Festive Bricktacular',
    date: 'December 5 - January 8',
    description: 'Build festive memories with our LEGO-themed winter wonderland celebration.',
    image: 'https://picsum.photos/600/400?random=33',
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
          <Card key={event.title} className="overflow-hidden group">
            <div className="relative">
              <Image
                src={event.image}
                alt={event.title}
                width={600}
                height={400}
                className="w-full h-56 object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={event.aiHint}
              />
            </div>
            <CardHeader>
                <Badge variant="secondary" className="absolute top-4 right-4">{event.date}</Badge>
              <CardTitle className="font-headline">{event.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-muted-foreground">{event.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
