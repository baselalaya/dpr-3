
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, FileText, CreditCard, Check, Building } from 'lucide-react';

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
      <ol role="list" className="flex items-center mb-10">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(stepIdx);
          const nextStatus = getStepStatus(stepIdx + 1);
          const StepIcon = step.icon || Calendar;
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
              {stepIdx !== steps.length - 1 ? (
                <div className="absolute inset-0 top-4 left-auto right-0 w-full" aria-hidden="true">
                  <div className={cn("h-0.5 w-full", status === 'completed' ? 'bg-primary' : 'bg-gray-200')} />
                </div>
              ) : null}
               <div className="relative flex flex-col items-center">
                <div className={cn("relative flex h-8 w-8 items-center justify-center rounded-full", {
                  'bg-primary': status === 'completed',
                  'border-2 border-primary bg-background': status === 'current',
                  'border-2 border-gray-300 bg-background group-hover:border-gray-400': status === 'upcoming'
                })}>
                  {status === 'completed' ? (
                      <Check className="h-5 w-5 text-white" aria-hidden="true" />
                  ) : (
                      <StepIcon className={cn("h-5 w-5", status === 'current' ? 'text-primary' : 'text-gray-500 group-hover:text-gray-900')} aria-hidden="true" />
                  )}
                </div>
                <div className="absolute top-10 w-max text-center">
                    <span className={cn("text-sm", status === 'current' ? 'font-semibold text-primary' : 'font-medium text-gray-500')}>{step.name}</span>
                </div>
              </div>
            </li>
          )
        })}
      </ol>
    </nav>
  );
}
