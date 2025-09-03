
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

    const activeStepIndex = steps.findIndex(step => {
      if (step.name === 'Select Room') {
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
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
              <div className="flex flex-col items-center gap-y-2">
                <div
                    className={cn('flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full z-10 transition-all duration-300', {
                        'bg-primary border-2 border-primary': isCompleted,
                        'bg-background border-2 border-primary': isCurrent,
                        'bg-background border-2 border-gray-300': !isCompleted && !isCurrent,
                    })}
                >
                    {isCompleted ? (
                        <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-white" />
                    ) : (
                        <StepIcon className={cn("h-5 w-5 md:h-6 md:w-6", {
                            "text-primary": isCurrent,
                            "text-gray-400": !isCurrent,
                        })} />
                    )}
                </div>
                <p className={cn("text-xs md:text-sm text-center font-medium", {
                    "text-primary font-bold": isCurrent,
                    "text-muted-foreground": !isCurrent,
                })}>
                    {step.name}
                </p>
              </div>

              {stepIdx !== 0 && (
                <div className="absolute inset-0 right-1/2 hidden h-0.5 w-full -translate-y-1/2 transform bg-gray-200 top-5 md:block" aria-hidden="true" />
              )}
               {isCompleted && stepIdx !== 0 && (
                 <div className="absolute inset-0 right-1/2 hidden h-0.5 w-full -translate-y-1/2 transform bg-primary top-5 md:block" aria-hidden="true" />
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  );
}
