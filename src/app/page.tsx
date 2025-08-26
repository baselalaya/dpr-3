import HeroSection from '@/components/home/hero-section';
import BookingWidget from '@/components/booking/booking-widget';
import ParksGrid from '@/components/home/parks-grid';
import StatsStrip from '@/components/home/stats-strip';
import AttractionsHighlight from '@/components/home/attractions-highlight';
import HotelsTeaser from '@/components/home/hotels-teaser';
import DiningCarousel from '@/components/home/dining-carousel';
import EventsGrid from '@/components/home/events-grid';
import NewsletterSignup from '@/components/home/newsletter-signup';
import ReviewsSection from '@/components/home/reviews-section';
import FaqSection from '@/components/home/faq-section';

export default function Home() {
  return (
    <div className="flex flex-col">
      <HeroSection />
      <div className="container -mt-24 md:-mt-32 lg:-mt-48 z-10 px-4 mx-auto">
        <BookingWidget />
      </div>
      <div className="container mx-auto px-4 space-y-16 md:space-y-24 my-16 md:my-24">
        <ParksGrid />
        <StatsStrip />
        <AttractionsHighlight />
        <HotelsTeaser />
        <DiningCarousel />
        <EventsGrid />
        <NewsletterSignup />
        <ReviewsSection />
        <FaqSection />
      </div>
    </div>
  );
}
