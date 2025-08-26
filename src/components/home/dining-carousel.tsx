"use client"
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const diningOptions = [
  {
    name: "The Paddock",
    park: "Real Madrid World",
    image: "https://picsum.photos/400/500?random=21",
    aiHint: "sports bar interior"
  },
  {
    name: "King Julien's Side Show Café",
    park: "MOTIONGATE™ Dubai",
    image: "https://picsum.photos/400/500?random=22",
    aiHint: "cartoon themed cafe"
  },
  {
    name: "Caesar’s Pizza & Pasta Buffet",
    park: "LEGOLAND® Dubai",
    image: "https://picsum.photos/400/500?random=23",
    aiHint: "italian restaurant buffet"
  },
  {
    name: "The Smurfs Village Café",
    park: "MOTIONGATE™ Dubai",
    image: "https://picsum.photos/400/500?random=24",
    aiHint: "whimsical cafe"
  },
  {
    name: "Bricks Bites",
    park: "LEGOLAND® Dubai",
    image: "https://picsum.photos/400/500?random=25",
    aiHint: "fast food restaurant"
  },
    {
    name: "Hola Tapas Bar",
    park: "Real Madrid World",
    image: "https://picsum.photos/400/500?random=26",
    aiHint: "spanish tapas bar"
  },
];

export default function DiningCarousel() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">A Taste of Adventure</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          From quick bites to family feasts, find delicious dining options across all our parks.
        </p>
      </div>
      <Carousel
        opts={{
          align: "start",
          loop: true,
        }}
        className="w-full"
      >
        <CarouselContent>
          {diningOptions.map((option, index) => (
            <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 xl:basis-1/4">
              <div className="p-1">
                <Card className="overflow-hidden group">
                  <CardContent className="relative flex aspect-[3/4] items-end justify-center p-6">
                    <Image
                      src={option.image}
                      alt={option.name}
                      fill
                      className="object-cover transition-all duration-300 group-hover:scale-105"
                      data-ai-hint={option.aiHint}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
                    <div className="relative text-white text-center z-10">
                        <h3 className="text-xl font-headline font-semibold">{option.name}</h3>
                        <p className="text-sm opacity-80">{option.park}</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="hidden md:flex" />
        <CarouselNext className="hidden md:flex" />
      </Carousel>
    </section>
  );
}
