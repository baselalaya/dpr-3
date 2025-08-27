
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, Building, BedDouble, Sparkles, FileText, CreditCard, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Dates & Guests', href: '/hotels', icon: Calendar, pathPattern: /^\/hotels\/?$/ },
  { name: 'Select Hotel', href: '/hotels/select-hotel', icon: Building, pathPattern: /^\/hotels\/select-hotel\/?$/ },
  { name: 'Select Room', href: '#', icon: BedDouble, pathPattern: /^\/hotels\/[^/]+\/?$/ }, // Matches /hotels/[hotelId]
  { name: 'Add-ons', href: '/hotels/hotel-add-ons', icon: Sparkles, pathPattern: /^\/hotels\/hotel-add-ons\/?$/ },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText, pathPattern: /^\/hotels\/hotel-summary\/?$/ },
  { name: 'Payment', href: '/hotels/hotel-payment', icon: CreditCard, pathPattern: /^\/hotels\/hotel-payment\/?$/ },
];

export default function HotelStepper() {
  const pathname = usePathname();

  const getStepStatus = (stepPathPattern: RegExp, currentPath: string, stepIndex: number, totalSteps: number) => {
      const currentStepIndex = steps.findIndex(s => s.pathPattern.test(currentPath));

      if (currentStepIndex === -1) {
          return 'upcoming';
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
          const status = getStepStatus(step.pathPattern, pathname, stepIdx, steps.length);
          
          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
              {status === 'completed' ? (
                <>
                  <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-primary" />
                  </div>
                  <div className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary">
                      <CheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
                  </div>
                  <div className="absolute -bottom-7 w-max text-center">
                      <span className="text-sm font-medium text-gray-500">{step.name}</span>
                  </div>
                </>
              ) : status === 'current' ? (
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
              ) : ( // upcoming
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
