import { Card, CardContent } from "@/components/ui/card";
import StarRating from "@/components/star-rating";

const reviews = [
  {
    author: "Sarah K.",
    review: "An absolutely fantastic day out for the whole family! Motiongate was our favourite, the rides were incredible. We'll definitely be back.",
    rating: 5,
  },
  {
    author: "Ahmed M.",
    review: "LEGOLAND was a dream come true for my kids. So much to do and see. The staff were friendly and everything was well-organized. A bit pricey but worth it.",
    rating: 4.5,
  },
  {
    author: "The Travel Trio",
    review: "We got the multi-park pass and it was amazing value. Real Madrid World was a highlight for my husband. Highly recommend for a trip to Dubai.",
    rating: 5,
  },
];

export default function ReviewsSection() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">What Our Guests Say</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Don't just take our word for it. Here's what people are saying about their amazing experiences.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {reviews.map((review, index) => (
          <Card key={index} className="flex flex-col justify-center items-center text-center p-8">
            <CardContent className="p-0">
                <StarRating rating={review.rating} />
              <blockquote className="mt-4 text-lg italic text-foreground">
                "{review.review}"
              </blockquote>
              <p className="mt-4 font-bold font-headline text-secondary">
                - {review.author}
              </p>
            </CardContent>
          </Card>
        ))}
      </div>
    </section>
  );
}
