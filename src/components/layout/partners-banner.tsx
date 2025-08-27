
import Image from 'next/image';

export default function PartnersBanner() {
  return (
    <section className="bg-white py-8">
      <div className="mx-auto flex justify-center">
        <Image 
          src="https://www.dubaiparksandresorts.com/sites/default/files/2024-03/partners%20logos%20desktop.svg"
          alt="Official Partners"
          width={1200}
          height={60}
          className="h-auto w-full max-w-6xl px-4"
        />
      </div>
    </section>
  );
}
