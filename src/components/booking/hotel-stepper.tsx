
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, KeyRound, User, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Select Dates & Guests', href: '/hotels', icon: Calendar, exact: true },
  { name: 'Choose Hotel', href: '/hotels/search', icon: BedDouble, exact: true },
  { name: 'Select Room', href: '#', icon: KeyRound, pattern: /^\/hotels\/(?!search|guest-details)[^/]+$/ },
  { name: 'Guest Details', href: '/hotels/guest-details', icon: User, exact: true },
];

export default function HotelStepper() {
  const pathname = usePathname();

  const getActiveStepIndex = () => {
    const activeIndex = steps.findIndex(step => {
      if (step.exact) {
        return pathname === step.href;
      }
      if (step.pattern) {
        return step.pattern.test(pathname);
      }
      return false;
    });

    if (activeIndex !== -1) {
      return activeIndex;
    }
    
    // Fallback for more specific paths
    if (pathname.startsWith('/hotels/guest-details')) return 3;
    if (/^\/hotels\/(?!search|guest-details)[^/]+$/.test(pathname)) return 2;
    if (pathname.startsWith('/hotels/search')) return 1;
    
    return -1;
  }
  
  const activeStepIndex = getActiveStepIndex();

  return (
    <nav aria-label="Progress">
      <ol role="list" className="grid" style={{ gridTemplateColumns: `repeat(${steps.length}, 1fr)`}}>
        {steps.map((step, stepIdx) => {
           const isCompleted = activeStepIndex > -1 && stepIdx < activeStepIndex;
           const isCurrent = stepIdx === activeStepIndex;

           return (
            <li key={step.name} className="relative">
              <div className="flex flex-col items-center gap-4 text-center">
                <div className="relative flex items-center justify-center">
                   {/* Connector Line */}
                  {stepIdx > 0 && (
                    <div
                      className="absolute left-0 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    >
                      <div className={cn("h-full w-full", isCompleted || isCurrent ? 'bg-primary' : 'bg-border')} />
                    </div>
                  )}

                  {isCompleted ? (
                    <Link href={step.href === '#' ? pathname : step.href} className="relative flex h-10 w-10 items-center justify-center rounded-full bg-primary hover:bg-primary/90">
                        <CheckCircle className="h-6 w-6 text-white" aria-hidden="true" />
                    </Link>
                  ) : isCurrent ? (
                    <div className="relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-primary bg-background scale-110 shadow-md">
                        <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                  ) : (
                    <div className="group relative flex h-10 w-10 items-center justify-center rounded-full border-2 border-border bg-background">
                        <step.icon className="h-5 w-5 text-muted-foreground" aria-hidden="true" />
                    </div>
                  )}
                </div>
                 <p className={cn(
                    "text-xs sm:text-sm font-medium",
                    isCurrent ? 'font-semibold text-primary' : 'text-muted-foreground',
                    isCompleted ? 'text-foreground' : 'text-muted-foreground'
                 )}>
                    {step.name}
                </p>
              </div>
            </li>
           )
        })}
      </ol>
    </nav>
  );
}
