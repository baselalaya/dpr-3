
"use client";

import React, { useState, useEffect } from 'react';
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
import StickyBookingWidget from '@/components/booking/sticky-booking-widget';

export default function Home() {
  const [showStickyWidget, setShowStickyWidget] = useState(false);
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(0);
  const [seniors, setSeniors] = useState(0);

  const handleGuestsChange = (newAdults: number, newChildren: number, newSeniors: number) => {
    setAdults(newAdults);
    setChildren(newChildren);
    setSeniors(newSeniors);
  };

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
      <div id="hero-section-end" className="container -mt-32 z-10 px-4 mx-auto">
        <BookingWidget 
          adults={adults}
          children={children}
          seniors={seniors}
          onGuestsChange={handleGuestsChange}
        />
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
      <StickyBookingWidget 
        isVisible={showStickyWidget}
        adults={adults}
        children={children}
        seniors={seniors}
        onGuestsChange={handleGuestsChange} 
      />
    </div>
  );
}
