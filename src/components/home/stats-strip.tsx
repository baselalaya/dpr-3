import { Ticket, Droplets, BedDouble, Utensils } from 'lucide-react';

const stats = [
    { text: '3 Theme Parks' },
    { text: '1 Water Park' },
    { text: 'Over 100 Rides, Shows & Attractions' },
    { text: '2 Hotels' },
    { text: 'Countless Dining Options' },
];

export default function StatsStrip() {
  return (
    <section className="bg-primary text-primary-foreground rounded-lg">
      <div className="container mx-auto px-4 py-6">
        <div className="flex flex-wrap justify-center items-center -m-4 text-center">
            {stats.map((stat, index) => (
                <div key={index} className="p-4 w-full sm:w-1/2 md:w-1/3 lg:w-1/5">
                    <p className="text-lg font-semibold font-headline whitespace-nowrap">{stat.text}</p>
                </div>
            ))}
        </div>
      </div>
    </section>
  );
}
