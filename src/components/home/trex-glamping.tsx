
"use client";

import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function TrexGlamping() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end start'],
  });

  // Start scaling up a bit later (at 20% scroll progress) and finish at 50%
  const scale = useTransform(scrollYProgress, [0.2, 0.5], [0.9, 1]);
  // Start removing border radius later as well
  const borderRadius = useTransform(scrollYProgress, [0.2, 0.4], [24, 0]);
  // Use a negative margin to pull the section up, creating a smoother transition
  const y = useTransform(scrollYProgress, [0.2, 0.5], ["20vh", "0vh"]);


  // Background image scaling for a parallax/zoom effect
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.2, 1.5]);

  // Fade in the content after the container has started its transformation
  const contentOpacity = useTransform(scrollYProgress, [0.4, 0.55], [0, 1]);
  const contentY = useTransform(scrollYProgress, [0.4, 0.55], ['20px', '0px']);

  return (
    <motion.div 
        ref={containerRef}
        className="h-[150vh] relative"
    >
      <div className="h-[100vh] sticky top-0 overflow-hidden">
          <motion.div
            className="relative h-full w-full"
            style={{
                scale,
                y,
                borderRadius,
            }}
          >
            <motion.div
              className="absolute inset-0"
              style={{ scale: imageScale }}
            >
              <Image
                src="https://dpruat.prod.acquia-sites.com/sites/default/files/banner_2.jpg"
                alt="T-REX Glamping"
                fill
                className="w-full h-full object-cover"
                data-ai-hint="dinosaur glamping tent"
              />
            </motion.div>
            
            <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent" />
            
            <motion.div 
                className="absolute top-0 left-0 p-8 md:p-12 flex flex-col justify-center h-full text-white w-full lg:w-1/2"
                style={{ opacity: contentOpacity, y: contentY }}
            >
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
            </motion.div>
          </motion.div>
      </div>
    </motion.div>
  );
}

