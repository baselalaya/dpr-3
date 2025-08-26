import Image from 'next/image';

export default function HeroSection() {
  return (
    <section className="relative h-[70vh] min-h-[500px] max-h-[700px] w-full flex items-center justify-center text-white">
      <div className="absolute inset-0 z-0">
        <Image
          src="https://picsum.photos/1920/1080?random=100"
          alt="Back to School, Back to Fun"
          fill
          priority
          className="object-cover"
          data-ai-hint="school fun promotion"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
      </div>
      <div className="relative z-10 container mx-auto px-4 text-center flex flex-col items-center justify-end h-full pb-52">
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-extrabold font-headline drop-shadow-[0_5px_15px_rgba(0,0,0,0.3)] -space-y-2">
          <span className="text-pink-400 block">BACK TO</span>
          <span className="text-pink-500 block">SCHOOL</span>
          <span className="text-orange-400 block">BACK TO</span>
          <span className="text-red-500 block">FUN</span>
        </h1>
        <div className="absolute bottom-[20%] right-[10%] flex flex-col md:flex-row gap-4 items-center">
            <div className="bg-lime-400 text-black p-4 rounded-full aspect-square flex flex-col justify-center items-center w-36 h-36 border-4 border-white border-dashed">
                <p className="font-bold text-lg leading-tight">2 PARKS</p>
                <p className="font-bold text-lg leading-tight">FOR 1</p>
                <p className="text-4xl font-extrabold leading-none">AED 295</p>
            </div>
            <div className="relative w-40 h-40">
                <svg viewBox="0 0 100 100" className="absolute inset-0 fill-current text-yellow-400">
                    <path d="M50 0 L61.8 38.2 L100 38.2 L69.1 61.8 L80.9 100 L50 76.4 L19.1 100 L30.9 61.8 L0 38.2 L38.2 38.2 Z" />
                </svg>
                 <div className="relative text-black flex flex-col items-center justify-center h-full text-center p-2">
                    <p className="text-xs font-semibold">Exclusive Offer</p>
                    <p className="font-extrabold text-4xl leading-none text-red-600">UPTO</p>
                    <p className="font-extrabold text-4xl leading-none text-red-600">50<span className="text-2xl">%</span></p>
                    <p className="text-xs font-bold leading-tight">On selected retail items</p>
                </div>
            </div>
        </div>
      </div>
    </section>
  );
}
