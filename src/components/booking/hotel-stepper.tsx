
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, FileText, CreditCard, CheckCircle, Building, Ticket, Sparkles } from 'lucide-react';

const steps = [
  { name: 'Dates & Guests', href: '/hotels', pathPattern: /^\/hotels\/?$/, icon: Calendar },
  { name: 'Select Hotel', href: '/hotels/select-hotel', pathPattern: /^\/hotels\/select-hotel\/?$/, icon: Building },
  { name: 'Select Room', href: '#', icon: BedDouble, pathPattern: /^\/hotels\/[^/]+$/ },
  { name: 'Tickets', href: '/hotels/tickets', icon: Ticket, pathPattern: /^\/hotels\/tickets\/?$/ },
  { name: 'Add-ons', href: '/hotels/add-ons', icon: Sparkles, pathPattern: /^\/hotels\/add-ons\/?$/ },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText, pathPattern: /^\/hotels\/hotel-summary\/?$/ },
  { name: 'Payment', href: '/hotels/payment', icon: CreditCard, pathPattern: /^\/hotels\/payment\/?$/ },
];

// Patterns for specific paths that should not match the general 'Select Room' step
const exclusionPatterns = [
    /^\/hotels\/?$/,
    /^\/hotels\/select-hotel\/?$/,
    /^\/hotels\/tickets\/?$/,
    /^\/hotels\/add-ons\/?$/,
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
    <nav aria-label="Progress" className="overflow-hidden">
      <ol role="list" className="flex items-start">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(stepIdx);
          const StepIcon = step.icon || Calendar;
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
              {/* Connecting line - Full line underneath */}
              {stepIdx < steps.length - 1 && (
                <div className="absolute left-1/2 top-5 -z-10 ml-4 hidden w-full md:block" aria-hidden="true">
                  <div className="h-0.5 w-full bg-gray-200" />
                </div>
              )}
               {/* Connecting line - Colored line on top for completed steps */}
              {stepIdx < steps.length - 1 && (
                 <div className="absolute left-1/2 top-5 -z-10 ml-4 hidden w-full md:block" aria-hidden="true">
                   <div className={cn("h-0.5 w-full transition-all", status === 'completed' ? 'bg-primary' : 'bg-transparent')} />
                </div>
              )}
               
               <div className="relative flex flex-col items-center gap-2">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background z-10", {
                    "border-primary": status === 'completed' || status === 'current',
                    "border-gray-300": status === 'upcoming',
                  })}>
                    {status === 'completed' ? (
                        <CheckCircle className="h-6 w-6 text-primary" aria-hidden="true" />
                    ) : (
                        <StepIcon className={cn("h-6 w-6", {
                          "text-primary": status === 'current',
                          "text-gray-400": status === 'upcoming'
                        })} aria-hidden="true" />
                    )}
                  </div>
                   <p className={cn("text-sm text-center font-medium", {
                    "text-primary font-bold": status === 'current',
                    "text-muted-foreground": status !== 'current'
                  })}>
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
