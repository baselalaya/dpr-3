import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-[80vh] min-h-[600px] max-h-[800px] w-full flex items-center justify-center text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=100"
          alt="Dubai Parks and Resorts"
          fill
          priority
          className="object-cover"
          data-ai-hint="theme park rollercoaster"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center justify-end h-full pb-48 md:pb-52">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-headline drop-shadow-[0_5px_15px_rgba(0,0,0,0.4)] leading-tight">
          Experience <span className="text-secondary">Amazing</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl max-w-3xl text-neutral-200 drop-shadow-md">
          The Middle East's Largest Integrated Theme Park Destination. Home to MOTIONGATE™ Dubai, Real Madrid World, LEGOLAND® Dubai & LEGOLAND® Water Park!
        </p>
      </div>
    </section>
  );
}
