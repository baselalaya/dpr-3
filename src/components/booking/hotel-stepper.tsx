
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, Sparkles, FileText, CreditCard, Check, Building } from 'lucide-react';

const steps = [
  { name: 'Dates & Guests', href: '/hotels', pathPattern: /^\/hotels\/?$/, icon: Calendar },
  { name: 'Select Hotel', href: '/hotels/select-hotel', pathPattern: /^\/hotels\/select-hotel\/?$/, icon: Building },
  { name: 'Select Room', href: '#', icon: BedDouble, pathPattern: /^\/hotels\/[^/]+$/ },
  { name: 'Add-ons', href: '/hotels/hotel-add-ons', icon: Sparkles, pathPattern: /^\/hotels\/hotel-add-ons\/?$/ },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText, pathPattern: /^\/hotels\/hotel-summary\/?$/ },
  { name: 'Payment', href: '/hotels/hotel-payment', icon: CreditCard, pathPattern: /^\/hotels\/hotel-payment\/?$/ },
];

const exclusionPatterns = [
    /^\/hotels\/?$/,
    /^\/hotels\/select-hotel\/?$/,
    /^\/hotels\/hotel-add-ons\/?$/,
    /^\/hotels\/hotel-summary\/?$/,
    /^\/hotels\/hotel-payment\/?$/,
];

export default function HotelStepper() {
  const pathname = usePathname();

  const getStepStatus = (stepIndex: number) => {
    let currentStepIndex = -1;

    // Find the current step, giving priority to specific paths
    for (let i = 0; i < steps.length; i++) {
        if (steps[i].pathPattern.test(pathname)) {
            // This is a potential match. Check if it's a specific path or the general one.
            const isGeneralRoomPath = steps[i].name === 'Select Room';
            const isExcluded = exclusionPatterns.some(p => p.test(pathname));

            if (isGeneralRoomPath && isExcluded) {
                continue; // This is a more specific path, so skip the general one
            }
            
            currentStepIndex = i;
            // If it's not the general room path, we found our specific match.
            if (!isGeneralRoomPath) break; 
        }
    }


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
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(stepIdx);
          const StepIcon = step.icon || Calendar;
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
              {stepIdx !== 0 && (
                <div className="absolute inset-0 flex items-center" aria-hidden="true">
                  <div className={cn("h-0.5 w-full", status === 'completed' || status === 'current' ? 'bg-primary' : 'bg-gray-200')} />
                </div>
              )}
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
