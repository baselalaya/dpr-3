
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Ticket, Sparkles, User, CheckCircle } from 'lucide-react';
import Link from 'next/link';

const steps = [
  { name: 'Select Tickets', href: '/tickets', icon: Ticket },
  { name: 'Add-ons', href: '/add-ons', icon: Sparkles },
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
    <nav aria-label="Progress">
      <ol role="list" className="flex items-start">
        {steps.map((step, stepIdx) => {
           const status = getStepStatus(step.href);
           const StepIcon = step.icon;

           return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
              {/* Connecting line */}
              {stepIdx > 0 && (
                <div className="absolute inset-0 right-1/2 hidden md:block" aria-hidden="true">
                  <div className={cn("h-0.5 w-full bg-gray-200", { 'bg-primary': status === 'current' || status === 'completed' })} />
                </div>
              )}
              
               <div className="relative flex flex-col items-center gap-2">
                  <div className={cn("flex h-10 w-10 items-center justify-center rounded-full border-2 bg-background", {
                    "border-primary": status === 'completed' || status === 'current',
                    "border-gray-300": status === 'upcoming',
                    "bg-primary": status === 'current'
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

               {stepIdx < steps.length - 1 && (
                <div className="absolute inset-0 left-1/2 hidden md:block" aria-hidden="true">
                   <div className={cn("h-0.5 w-full bg-gray-200", { 'bg-primary': status === 'completed' })} />
                </div>
              )}
            </li>
           )
        })}
      </ol>
    </nav>
  );
}
