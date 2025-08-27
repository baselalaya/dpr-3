
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '../ui/button';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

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
          <Card key={event.title} className="overflow-hidden group relative flex flex-col justify-end h-[450px] border-none shadow-xl rounded-xl">
            <Image
                src={event.image}
                alt={event.title}
                fill
                className="object-cover transition-transform duration-500 ease-in-out group-hover:scale-105"
                data-ai-hint={event.aiHint}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent/40" />

            <div className="relative p-6 text-white space-y-2 transform transition-transform duration-500 ease-in-out group-hover:-translate-y-4">
                <Badge variant="secondary" className="mb-2">{event.date}</Badge>
                <h3 className="text-2xl font-headline font-bold drop-shadow-md">{event.title}</h3>
                <div className="opacity-0 max-h-0 group-hover:opacity-100 group-hover:max-h-40 transition-all duration-500 ease-in-out space-y-4">
                    <p className="text-white/90">{event.description}</p>
                    <Button asChild variant="outline" className="bg-transparent text-white border-white hover:bg-white hover:text-black">
                        <Link href={event.link}>
                            Learn More <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                    </Button>
                </div>
            </div>
          </Card>
        ))}
      </div>
      <div className="text-center mt-12">
        <Button asChild size="lg" variant="secondary">
          <Link href="#">
            View All Events <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  );
}
