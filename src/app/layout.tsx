
import type {Metadata} from 'next';
import './globals.css';
import { cn } from '@/lib/utils';
import { Toaster } from "@/components/ui/toaster";
import Header from '@/components/layout/header';
import Footer from '@/components/layout/footer';
import MobileBottomNav from '@/components/layout/mobile-bottom-nav';
import { ParkProvider } from '@/context/park-context';
import PartnersBanner from '@/components/layout/partners-banner';

export const metadata: Metadata = {
  title: 'Dubai Parks and Resorts | Best Theme Parks in Dubai',
  description: 'Experience amazing at the Middle East\'s Largest Integrated Theme Park Destination. Book your tickets for Motiongate™, Real Madrid World, LEGOLAND® Dubai & LEGOLAND® Water Park!',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;500;600;700;800&family=Open+Sans:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body className={cn("min-h-screen bg-background font-body antialiased")}>
        <ParkProvider>
          <div className="relative flex min-h-screen flex-col">
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
            <div className="pb-20 md:pb-0">
                <PartnersBanner />
            </div>
          </div>
          <MobileBottomNav />
          <Toaster />
        </ParkProvider>
      </body>
    </html>
  );
}
