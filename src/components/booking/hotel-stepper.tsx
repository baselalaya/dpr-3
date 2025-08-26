
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Search, BedDouble, KeyRound, User, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Search', href: '/hotels', icon: Search, exact: true },
  { name: 'Choose Hotel', href: '/hotels/search', icon: BedDouble, exact: true },
  { name: 'Select Room', href: '/hotels/[hotelId]', icon: KeyRound, exact: false },
  { name: 'Guest Details', href: '/hotels/guest-details', icon: User, exact: true },
];

export default function HotelStepper() {
  const pathname = usePathname();

  const isStepCompleted = (stepHref: string, isExact: boolean) => {
    const currentStepIndex = steps.findIndex(step => 
        step.exact ? pathname === step.href : pathname.startsWith(step.href.replace('[hotelId]', ''))
    );
    const stepIndex = steps.findIndex(step => step.href === stepHref);

    // A special check for hotel details page, as it is a dynamic route
    if (pathname.includes('/hotels/') && !pathname.includes('/search') && steps[stepIndex].href.includes('[hotelId]')) {
        return stepIndex < 2; // only search and choose hotel are complete
    }
    
    return stepIndex < currentStepIndex;
  };
  
  const isCurrentStep = (stepHref: string, isExact: boolean) => {
      if (isExact) {
          return pathname === stepHref;
      }
      // for dynamic routes
      return pathname.startsWith(stepHref.replace('[hotelId]', ''));
  }

  // A more specific check for the dynamic route
   const isHotelDetailsPage = pathname.match(/^\/hotels\/(?!search|guest-details)[^/]+$/);

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
           const completed = isStepCompleted(step.href, step.exact);
           const current = isHotelDetailsPage ? step.href.includes('[hotelId]') : isCurrentStep(step.href, step.exact);

           return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
                {completed ? (
                <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-primary" />
                    </div>
                    <Link href={step.href} className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary hover:bg-primary/90">
                        <CheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
                        <span className="sr-only">{step.name}</span>
                    </Link>
                </>
                ) : current ? (
                <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background">
                        <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
                    </div>
                    <div className="absolute -bottom-7 w-max text-center">
                        <span className="text-sm font-semibold text-primary">{step.name}</span>
                    </div>
                </>
                ) : (
                <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <div className="group relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-gray-300 bg-background hover:border-gray-400">
                        <step.icon className="h-5 w-5 text-gray-500 group-hover:text-gray-900" aria-hidden="true" />
                    </div>
                    <div className="absolute -bottom-7 w-max text-center">
                        <span className="text-sm font-medium text-gray-500">{step.name}</span>
                    </div>
                </>
                )}
            </li>
           )
        })}
      </ol>
    </nav>
  );
}
