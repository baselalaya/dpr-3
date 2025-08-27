
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, FileText, CreditCard, CheckCircle, Building } from 'lucide-react';

const steps = [
  { name: 'Dates & Guests', href: '/hotels', pathPattern: /^\/hotels\/?$/, icon: Calendar },
  { name: 'Select Hotel', href: '/hotels/select-hotel', pathPattern: /^\/hotels\/select-hotel\/?$/, icon: Building },
  { name: 'Select Room', href: '#', icon: BedDouble, pathPattern: /^\/hotels\/[^/]+$/ },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText, pathPattern: /^\/hotels\/hotel-summary\/?$/ },
  { name: 'Payment', href: '/hotels/payment', icon: CreditCard, pathPattern: /^\/hotels\/payment\/?$/ },
];

// Patterns for specific paths that should not match the general 'Select Room' step
const exclusionPatterns = [
    /^\/hotels\/?$/,
    /^\/hotels\/select-hotel\/?$/,
    /^\/hotels\/hotel-summary\/?$/,
    /^\/hotels\/payment\/?$/,
];

export default function HotelStepper() {
  const pathname = usePathname();

  const getStepStatus = (stepIndex: number) => {
    let currentStepIndex = -1;

    // Find the index of the current step based on path patterns
    const activeStepIndex = steps.findIndex(step => {
      if (step.name === 'Select Room') {
        // For 'Select Room', it must match its pattern AND not match any of the exclusion patterns
        return step.pathPattern.test(pathname) && !exclusionPatterns.some(p => p.test(pathname));
      }
      return step.pathPattern.test(pathname);
    });

    currentStepIndex = activeStepIndex;

    if (stepIndex < currentStepIndex) {
        return 'completed';
    }
    if (stepIndex === currentStepIndex) {
        return 'current';
    }
    return 'upcoming';
  }

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-start mb-10">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(stepIdx);
          const StepIcon = step.icon || Calendar;
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
               {/* Connecting line */}
              {stepIdx !== 0 && (
                <div className="absolute inset-0 right-1/2 hidden md:block" aria-hidden="true">
                  <div className={cn("h-0.5 w-full -translate-y-1/2 transform", 
                    status === 'current' || status === 'completed' ? 'bg-primary' : 'bg-gray-200'
                  )} />
                </div>
              )}
               <div className="relative flex flex-col items-center">
                <div className={cn("relative flex h-10 w-10 items-center justify-center rounded-full border-2", {
                  'bg-transparent border-primary': status === 'completed',
                  'border-primary bg-primary/10': status === 'current',
                  'border-gray-300 bg-background group-hover:border-gray-400': status === 'upcoming'
                })}>
                  {status === 'completed' ? (
                      <CheckCircle className="h-6 w-6 text-primary" aria-hidden="true" />
                  ) : (
                      <StepIcon className={cn("h-6 w-6", status === 'current' ? 'text-primary' : 'text-gray-400 group-hover:text-gray-900')} aria-hidden="true" />
                  )}
                </div>
                <div className="absolute top-12 w-max text-center px-2">
                    <span className={cn("text-sm", 
                        status === 'current' ? 'font-bold text-primary' : 'font-medium text-muted-foreground'
                    )}>{step.name}</span>
                </div>
              </div>
               {stepIdx !== steps.length - 1 && (
                <div className="absolute inset-0 left-1/2 hidden md:block" aria-hidden="true">
                   <div className={cn("h-0.5 w-full -translate-y-1/2 transform", 
                    status === 'completed' ? 'bg-primary' : 'bg-gray-200'
                  )} />
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  );
}
