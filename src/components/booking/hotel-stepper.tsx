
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
    // Find the current step by checking patterns and exact matches.
    // The `find` method is used to find the first step that matches the current path.
    const activeIndex = steps.findIndex(step => {
      if (step.exact) {
        return pathname === step.href;
      }
      if (step.pattern) {
        return step.pattern.test(pathname);
      }
      return false;
    });

    // If no active step is found, check if we are on a more specific page
    // that implies completion of a previous step. This handles cases where
    // a later step's page is loaded directly.
    if (activeIndex === -1) {
        if (pathname.startsWith('/hotels/guest-details')) return 3;
        if (/^\/hotels\/(?!search)[^/]+$/.test(pathname)) return 2;
        if (pathname.startsWith('/hotels/search')) return 1;
    }
    
    return activeIndex;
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
              <div className="flex flex-col items-center gap-4">
                <div className="relative flex items-center justify-center">
                   {/* Connector Line */}
                  {stepIdx > 0 && (
                    <div
                      className="absolute left-0 top-1/2 h-0.5 w-full -translate-x-1/2 -translate-y-1/2"
                      aria-hidden="true"
                    >
                      <div className={cn("h-full w-full", isCompleted || isCurrent ? 'bg-primary' : 'bg-gray-200')} />
                    </div>
                  )}

                  {isCompleted ? (
                    <Link href={step.href === '#' ? pathname : step.href} className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary hover:bg-primary/90">
                        <CheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
                    </Link>
                  ) : isCurrent ? (
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background scale-110 shadow-md">
                        <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                  ) : (
                    <div className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-background">
                        <step.icon className="h-5 w-5 text-gray-500" aria-hidden="true" />
                    </div>
                  )}
                </div>
                 <p className={cn(
                    "text-xs sm:text-sm font-medium text-center",
                    isCurrent ? 'font-semibold text-primary' : 'text-gray-500',
                    isCompleted ? 'text-foreground' : 'text-gray-500'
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
