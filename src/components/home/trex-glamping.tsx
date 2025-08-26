
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function TrexGlamping() {
  return (
    <section>
      <Card className="overflow-hidden border-none shadow-xl group">
        <CardContent className="p-0 relative h-[500px]">
          <Image
            src="https://dpruat.prod.acquia-sites.com/sites/default/files/banner_2.jpg"
            alt="T-REX Glamping"
            fill
            className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            data-ai-hint="dinosaur glamping tent"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
          <div className="absolute top-0 left-0 p-8 md:p-12 flex flex-col justify-center h-full text-white w-full lg:w-1/2">
            <Image
              src="https://dpruat.prod.acquia-sites.com/sites/default/files/trex-img.png"
              alt="T-REX Glamping Logo"
              width={250}
              height={100}
              className="h-20 w-auto mb-6"
            />
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-headline font-bold mb-4 drop-shadow-lg">
                Stay in the Age of Dinosaurs!
            </h2>
            <p className="max-w-lg text-lg mb-8 drop-shadow-md">
              Unleash your inner explorer and spend a night with dinosaurs at the all-new T-Rex Glamping experience. A prehistoric adventure awaits!
            </p>
            <Button variant="secondary" size="lg" className="w-fit">
                Learn More <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </CardContent>
      </Card>
    </section>
  );
}
