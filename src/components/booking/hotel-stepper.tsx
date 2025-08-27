
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, Building, BedDouble, Sparkles, FileText, CreditCard, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Dates & Guests', href: '/hotels', icon: Calendar },
  { name: 'Select Hotel', href: '/hotels/select-hotel', icon: Building },
  { name: 'Select Room', href: '/hotels/select-room', icon: BedDouble },
  { name: 'Add-ons', href: '/hotels/hotel-add-ons', icon: Sparkles },
  { name: 'Summary', href: '/hotels/hotel-summary', icon: FileText },
  { name: 'Payment', href: '/hotels/hotel-payment', icon: CreditCard },
];

export default function HotelStepper() {
  const pathname = usePathname();

  const isStepCompleted = (stepHref: string) => {
    const currentStepIndex = steps.findIndex(step => pathname.includes(step.href) && step.href !== '/hotels');
    const stepIndex = steps.findIndex(step => step.href === stepHref);

    if (pathname === '/hotels') {
        return stepIndex < 0;
    }

    if(currentStepIndex === -1) {
        // Special handling for dynamic routes like /hotels/[hotelId]
        if(pathname.startsWith('/hotels/')) return stepIndex < 2;
        return false;
    }

    return stepIndex < currentStepIndex;
  };
  
  const isCurrentStep = (stepHref: string) => {
      if (pathname === '/hotels' && stepHref === '/hotels') return true;
      if (pathname.startsWith('/hotels/') && !pathname.includes('select-hotel') && stepHref.includes('/select-room')) {
        return true;
      }
      return pathname.includes(stepHref) && stepHref !== '/hotels';
  }

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => (
          <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
            {isStepCompleted(step.href) ? (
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
            ) : isCurrentStep(step.href) ? (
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
        ))}
      </ol>
    </nav>
  );
}
