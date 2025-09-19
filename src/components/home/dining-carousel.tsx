
"use client"
import Image from "next/image";
import { Card, CardContent } from "@/components/ui/card";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
  CarouselDots,
} from "@/components/ui/carousel";

const diningOptions = [
  {
    name: "Bocatas and Sandwiches",
    park: "Real Madrid World",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-07/Bocatas%20-%20Gallery%20Image%201.webp",
    aiHint: "restaurant sandwiches"
  },
  {
    name: "Bravas and Spiral Potatoes",
    park: "Real Madrid World",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-07/Bravas%20-%20Gallery%20Image%204.webp",
    aiHint: "fried potatoes"
  },
  {
    name: "Snack Corner",
    park: "Real Madrid World",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-07/Snack%20Corner%20-%20Gallery%20Image%202.png",
    aiHint: "food snack corner"
  },
  {
    name: "Waffles And Churros Kiosk",
    park: "Real Madrid World",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-07/Waffles%20%26%20Churros%20-%20Gallery%20Image%204.webp",
    aiHint: "churros and waffles"
  },
  {
    name: "City Snacks",
    park: "LEGOLAND® Dubai",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/legoland-restaurant-city-snacks-thumbnail.webp",
    aiHint: "snack stand"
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
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-foreground">A Taste of Adventure</h2>
        <p className="mt-4 max-w-2xl mx-auto text-foreground">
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
        <CarouselContent className="gap-4">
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
        <CarouselPrevious />
        <CarouselNext />
        <CarouselDots />
      </Carousel>
    </section>
  );
}
