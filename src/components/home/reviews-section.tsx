
"use client"

import React from 'react';
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/star-rating";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious, CarouselDots } from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Quote } from 'lucide-react';

const reviews = [
  {
    author: "Teddy Lazaro Tejado",
    review: "If you are into the extreme, high adrenaline rides then I would highly recommend this place. Try the bullet train and Madagascar, t'was really worth it!",
    rating: 5,
  },
  {
    author: "Aliya Salim",
    review: "Such a fun place for both kids and adults. We had the Qfast tickets which saved us from really long ques. Even a full day wasn't enough to cover all the games and activities around so we've decided to go back in a couple of weeks and see the rest of it.",
    rating: 5,
  },
  {
    author: "Ellen May Quioyo",
    review: "Had a blast for my first theme park experience, we did most of the rides but with so little time.",
    rating: 4,
  },
   {
    author: "Faisal Al-Amiri",
    review: "The LEGO models are incredible. My kids were amazed, and to be honest, so was I! A fantastic family day out that we'll remember for a long time.",
    rating: 5,
  },
  {
    author: "Sophie Chen",
    review: "A truly magical experience. The attention to detail in every park is astounding. We stayed at Lapita and it was the perfect complement to our park adventure.",
    rating: 5,
  },
];

const ratingPlatforms = [
    {
        name: "Google Rating",
        rating: 4.5,
        icon: "https://www.dubaiparksandresorts.com/sites/default/files/Google__G__Logo-2.webp",
        link: "#",
        reviews: "15k+ Reviews"
    },
    {
        name: "Tripadvisor",
        rating: 4.0,
        icon: "https://www.dubaiparksandresorts.com/sites/default/files/Group.webp",
        link: "#",
        reviews: "8k+ Reviews"
    }
]

export default function ReviewsSection() {
  const autoplayPlugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: true, stopOnMouseEnter: true })
  );

  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-headline font-bold">Loved by Adventurers Worldwide</h2>
            <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            See what our happy visitors have to say about their unforgettable experiences.
            </p>
        </div>

        <div className="max-w-4xl mx-auto flex flex-col md:flex-row items-center justify-center gap-8 mb-12">
            {ratingPlatforms.map(platform => (
                <div key={platform.name} className="flex items-center gap-4 bg-background p-4 rounded-xl w-full md:w-auto shadow-sm border">
                    <Image src={platform.icon} alt={platform.name} width={40} height={40} className="w-10 h-10 object-contain"/>
                    <div>
                        <p className="font-bold text-lg text-foreground">{platform.rating.toFixed(1)} <span className="font-normal text-base">out of 5</span></p>
                        <StarRating rating={platform.rating} starClassName="w-4 h-4" />
                        <p className="text-xs text-muted-foreground mt-1">Based on {platform.reviews}</p>
                    </div>
                </div>
            ))}
        </div>

        <Carousel
            plugins={[autoplayPlugin.current]}
            opts={{
                align: "start",
                loop: true,
            }}
            className="w-full"
        >
            <CarouselContent className="-ml-4">
            {reviews.map((review, index) => (
                <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3 pl-4">
                    <div className="p-1 h-full">
                        <Card className="bg-background shadow-lg rounded-xl flex flex-col justify-between h-full p-8 relative overflow-hidden">
                             <Quote className="absolute -top-2 -left-2 w-20 h-20 text-primary/5" />
                            <blockquote className="text-muted-foreground z-10">
                                {review.review}
                            </blockquote>
                            <div className="mt-6 z-10">
                                <p className="font-bold text-foreground text-base">
                                    {review.author}
                                </p>
                                <StarRating rating={review.rating} className="mt-1" />
                            </div>
                        </Card>
                    </div>
                </CarouselItem>
            ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
            <CarouselDots />
        </Carousel>
      </div>
    </section>
  );
}
