
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, FileText, CreditCard, CheckCircle, Building } from 'lucide-react';
import { useIsMobile } from '../hooks/use-mobile';

const steps = [
  { name: 'Dates', href: '/hotels', pathPattern: /^\/hotels\/?$/, icon: Calendar },
  { name: 'Hotel', href: '/hotels/select-hotel', pathPattern: /^\/hotels\/select-hotel\/?$/, icon: Building },
  { name: 'Room', href: '#', icon: BedDouble, pathPattern: /^\/hotels\/[^/]+$/ },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText, pathPattern: /^\/hotels\/hotel-summary\/?$/ },
  { name: 'Payment', href: '/hotels/payment', icon: CreditCard, pathPattern: /^\/hotels\/payment\/?$/ },
];

const exclusionPatterns = [
    /^\/hotels\/?$/,
    /^\/hotels\/select-hotel\/?$/,
    /^\/hotels\/hotel-summary\/?$/,
    /^\/hotels\/payment\/?$/,
];

export default function HotelStepper() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const getStepStatus = (stepIndex: number) => {
    let currentStepIndex = -1;

    const activeStepIndex = steps.findIndex(step => {
      if (step.name === 'Room') {
        return step.pathPattern.test(pathname) && !exclusionPatterns.some(p => p.test(pathname));
      }
      return step.pathPattern.test(pathname);
    });
    
    currentStepIndex = activeStepIndex;

    if (pathname === '/confirmation') return 'completed';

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
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const StepIcon = step.icon || Calendar;
          const isLastStep = stepIdx === steps.length - 1;
          
          return (
            <li key={step.name} className="relative flex-1">
               <div className="flex flex-col items-center gap-y-2 group">
                 <div
                  className={cn('flex h-8 w-8 items-center justify-center rounded-full z-10 transition-all duration-300 flex-shrink-0', {
                      'bg-primary': isCompleted,
                      'bg-background border-2 border-primary': isCurrent,
                      'bg-muted border-2 border-gray-300': !isCompleted && !isCurrent,
                  })}
                >
                    {isCompleted ? (
                        <CheckCircle className="h-5 w-5 text-white" />
                    ) : (
                        <StepIcon className={cn("h-5 w-5", {
                            "text-primary": isCurrent,
                            "text-gray-400": !isCurrent,
                        })} />
                    )}
                </div>
                {!isMobile && (
                  <p className={cn("text-xs text-center font-medium w-max max-w-40", {
                      "text-primary font-bold": isCurrent,
                      "text-muted-foreground": !isCurrent,
                  })}>
                      {step.name}
                  </p>
                )}
               </div>
                {!isLastStep && (
                <div
                  className={cn(
                    "absolute top-4 left-1/2 -z-10 h-0.5 w-full",
                    isCompleted || isCurrent ? "bg-primary" : "bg-gray-200"
                  )}
                  aria-hidden="true"
                />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  );
}
