import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[600px] w-full flex items-center justify-center text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://www.dubaiparksandresorts.com/sites/default/files/2025-08/DPR_HomeDesk_1920x680px.webp"
          alt="Dubai Parks and Resorts"
          fill
          priority
          className="object-cover"
          data-ai-hint="theme park rollercoaster"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/20 to-transparent"></div>
      </div>
    </section>
  );
}
