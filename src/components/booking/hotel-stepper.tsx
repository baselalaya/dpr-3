
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Calendar, BedDouble, KeyRound, User, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Select Dates & Guests', href: '/hotels', icon: Calendar },
  { name: 'Choose Hotel', href: '/hotels/search', icon: BedDouble },
  { name: 'Select Room', href: '#', dynamic: true, pattern: /^\/hotels\/(?!search|guest-details)[^/]+$/, icon: KeyRound },
  { name: 'Guest Details', href: '/hotels/guest-details', icon: User },
];

export default function HotelStepper() {
  const pathname = usePathname();

  const getActiveStepIndex = () => {
    // Exact matches first
    if (pathname === '/hotels') return 0;
    if (pathname === '/hotels/search') return 1;
    if (pathname === '/hotels/guest-details') return 3;

    // Dynamic match for hotel details page
    const dynamicStep = steps.find(step => step.dynamic && step.pattern?.test(pathname));
    if (dynamicStep) {
        return steps.indexOf(dynamicStep);
    }
    
    return -1;
  }
  
  const activeStepIndex = getActiveStepIndex();

  const isStepCompleted = (stepIndex: number) => stepIndex < activeStepIndex;
  const isCurrentStep = (stepIndex: number) => stepIndex === activeStepIndex;

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
           const completed = isStepCompleted(stepIdx);
           const current = isCurrentStep(stepIdx);
           
           const href = step.dynamic ? '#' : step.href;

           return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20 flex-1' : '')}>
                <div className="absolute top-8 text-center w-full">
                    <span className={cn(
                        "text-xs sm:text-sm font-medium",
                        current ? 'font-semibold text-primary' : 'text-gray-500',
                        completed ? 'text-foreground' : ''
                    )}>
                        {step.name}
                    </span>
                </div>
                {completed ? (
                <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-primary" />
                    </div>
                    <Link href={href} className="relative flex h-8 w-8 items-center justify-center rounded-full bg-primary hover:bg-primary/90">
                        <CheckCircle className="h-5 w-5 text-white" aria-hidden="true" />
                        <span className="sr-only">{step.name}</span>
                    </Link>
                </>
                ) : current ? (
                <>
                    <div className="absolute inset-0 flex items-center" aria-hidden="true">
                    <div className="h-0.5 w-full bg-gray-200" />
                    </div>
                    <div className="relative flex h-8 w-8 items-center justify-center rounded-full border-2 border-primary bg-background scale-110">
                        <step.icon className="h-5 w-5 text-primary" aria-hidden="true" />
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
                </>
                )}
            </li>
           )
        })}
      </ol>
    </nav>
  );
}
