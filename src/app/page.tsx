
"use client";

import React, { useState, useEffect } from 'react';
import HeroSection from '@/components/home/hero-section';
import BookingWidget from '@/components/booking/booking-widget';
import ParksGrid from '@/components/home/parks-grid';
import AttractionsHighlight from '@/components/home/attractions-highlight';
import HotelsTeaser from '@/components/home/hotels-teaser';
import DiningCarousel from '@/components/home/dining-carousel';
import EventsGrid from '@/components/home/events-grid';
import NewsletterSignup from '@/components/home/newsletter-signup';
import ReviewsSection from '@/components/home/reviews-section';
import FaqSection from '@/components/home/faq-section';
import StickyBookingWidget from '@/components/booking/sticky-booking-widget';
import TrexGlamping from '@/components/home/trex-glamping';
import { HotelBookingProvider } from '@/context/hotel-booking-context';

export default function Home() {
  const [showStickyWidget, setShowStickyWidget] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroSection = document.getElementById('hero-section-end');
      if (heroSection) {
        const { bottom } = heroSection.getBoundingClientRect();
        if (bottom < 0 && !showStickyWidget) {
          setShowStickyWidget(true);
        } else if (bottom >= 0 && showStickyWidget) {
          setShowStickyWidget(false);
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [showStickyWidget]);

  return (
    <div className="flex flex-col">
      <HeroSection />
      <div id="hero-section-end" className="relative -mt-48 z-10 px-4">
        <div className="max-w-5xl mx-auto">
            <HotelBookingProvider>
                <BookingWidget />
            </HotelBookingProvider>
        </div>
      </div>
      <div className="container mx-auto px-4 space-y-16 md:space-y-24 my-16 md:my-24">
        <ParksGrid />
      </div>
      
      <TrexGlamping />

      <div className="relative bg-section-bg bg-cover bg-center py-16 md:py-24">
        <div className="absolute inset-0 bg-white/50"></div>
        <div className="container mx-auto px-4 space-y-16 md:space-y-24 relative">
            <AttractionsHighlight />
            <HotelsTeaser />
            <DiningCarousel />
        </div>
      </div>

      <div className="bg-section-tan py-16 md:py-24">
        <div className="container mx-auto px-4 space-y-16 md:space-y-24">
            <EventsGrid />
            <ReviewsSection />
            <FaqSection />
        </div>
      </div>

      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4">
            <NewsletterSignup />
        </div>
      </div>

      <StickyBookingWidget 
        isVisible={showStickyWidget}
      />
    </div>
  );
}
