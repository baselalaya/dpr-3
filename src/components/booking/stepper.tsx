
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Ticket, Sparkles, User, CheckCircle, FileText } from 'lucide-react';

const steps = [
  { name: 'Select Tickets', href: '/tickets', icon: Ticket },
  { name: 'Enhance your visit', href: '/add-ons', icon: Sparkles },
  { name: 'Summary', href: '/summary', icon: FileText },
  { name: 'Your Details', href: '/guest-details', icon: User },
];

export default function Stepper() {
  const pathname = usePathname();

  const getStepStatus = (stepHref: string) => {
    const currentStepIndex = steps.findIndex(step => pathname.includes(step.href));
    const stepIndex = steps.findIndex(step => step.href === stepHref);

    if (pathname === '/confirmation') return 'completed';

    if (stepIndex < currentStepIndex) return 'completed';
    if (stepIndex === currentStepIndex) return 'current';
    return 'upcoming';
  };

  return (
    <nav aria-label="Progress" className="overflow-hidden">
      <ol role="list" className="flex items-start">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.href);
          const StepIcon = step.icon;

          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
              {/* Connecting line */}
              {stepIdx < steps.length - 1 && (
                <>
                  <div className="absolute left-1/2 top-4 md:top-5 -z-10 ml-2 md:ml-4 hidden w-full md:block" aria-hidden="true">
                    <div className="h-0.5 w-full bg-gray-200" />
                  </div>
                  <div className="absolute left-1/2 top-4 md:top-5 -z-10 ml-2 md:ml-4 hidden w-full md:block" aria-hidden="true">
                    <div className={cn("h-0.5 w-full transition-all", status === 'completed' ? 'bg-primary' : 'bg-transparent')} />
                  </div>
                </>
              )}
               
               <div className="relative flex flex-col items-center gap-2">
                  <div className={cn("flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full border-2 bg-background z-10", {
                    "border-primary": status === 'completed' || status === 'current',
                    "border-gray-300": status === 'upcoming',
                  })}>
                    {status === 'completed' ? (
                        <CheckCircle className="h-5 w-5 md:h-6 md:w-6 text-primary" aria-hidden="true" />
                    ) : (
                        <StepIcon className={cn("h-5 w-5 md:h-6 md:w-6", {
                          "text-primary": status === 'current',
                          "text-gray-400": status === 'upcoming'
                        })} aria-hidden="true" />
                    )}
                  </div>
                   <p className={cn("text-xs md:text-sm text-center font-medium", {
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
