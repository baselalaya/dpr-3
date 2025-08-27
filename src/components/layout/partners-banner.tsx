
import Image from 'next/image';

export default function PartnersBanner() {
  return (
    <section className="bg-white py-8">
      <div className="container mx-auto px-4 flex justify-center">
        <Image 
          src="https://www.dubaiparksandresorts.com/sites/default/files/2024-03/partners%20logos%20desktop.svg"
          alt="Official Partners"
          width={800}
          height={60}
          className="h-auto"
        />
      </div>
    </section>
  );
}
