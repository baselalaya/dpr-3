
import Image from 'next/image';
import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/star-rating";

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
];

const ratingPlatforms = [
    {
        name: "Google Rating",
        rating: 4.5,
        icon: "/images/google-g.svg",
        link: "#"
    },
    {
        name: "Tripadvisor",
        rating: 3.5,
        icon: "/images/tripadvisor-logo.svg",
        link: "#"
    }
]

export default function ReviewsSection() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-secondary">Our Happy Visitors Have Their Say!</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          We Love To Hear From Our Visitors About Their Experiences. Discover The Tales Of Fun, Enjoyment And Adventure That Make Us An Experience To Remember.
        </p>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Testimonials Column */}
        <div className="lg:col-span-2">
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {reviews.map((review, index) => (
                    <Card key={index} className="bg-white p-6 shadow-lg rounded-xl flex flex-col justify-between">
                        <blockquote className="text-muted-foreground italic mb-4">
                        "{review.review}"
                        </blockquote>
                        <div>
                            <p className="font-semibold text-foreground">
                                {review.author}
                            </p>
                            <StarRating rating={review.rating} className="mt-2" />
                        </div>
                    </Card>
                ))}
            </div>
        </div>

        {/* Ratings Column */}
        <div className="lg:col-span-1 space-y-6">
            {ratingPlatforms.map(platform => (
                 <Card key={platform.name} className="bg-white p-4 shadow-lg rounded-xl">
                    <div className="flex items-center gap-4">
                        <Image src={platform.icon} alt={platform.name} width={40} height={40} className="w-10 h-10"/>
                        <div className="flex-1">
                            <p className="font-semibold text-foreground">{platform.name}</p>
                            <div className="flex items-center gap-2">
                                <span className="font-bold text-lg text-foreground">{platform.rating.toFixed(1)}</span>
                                <StarRating rating={platform.rating} />
                            </div>
                            <a href={platform.link} className="text-xs text-muted-foreground hover:underline">See all our reviews</a>
                        </div>
                    </div>
                 </Card>
            ))}
        </div>
      </div>
    </section>
  );
}
