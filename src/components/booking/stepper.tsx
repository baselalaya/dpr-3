
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Ticket, Sparkles, User, CheckCircle } from 'lucide-react';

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
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.href);
          const StepIcon = step.icon;

          return (
            <li key={step.name} className={cn('relative', stepIdx !== steps.length - 1 ? 'flex-1' : '')}>
                <div className="flex flex-col items-center gap-2">
                    <div className={cn("flex h-10 w-10 items-center justify-center rounded-full border-2 z-10 bg-background", {
                        "border-primary": status === 'completed' || status === 'current',
                        "border-gray-300": status === 'upcoming'
                    })}>
                        {status === 'completed' ? (
                            <CheckCircle className="h-6 w-6 text-primary" aria-hidden="true" />
                        ) : (
                             <StepIcon className={cn("h-6 w-6", {
                                "text-primary": status === 'current',
                                "text-muted-foreground": status === 'upcoming'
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

              {/* Connecting line */}
              {stepIdx < steps.length - 1 && (
                <div className="absolute left-[calc(50%+2rem)] top-5 -z-10 w-[calc(100%-4rem)]" aria-hidden="true">
                  <div className={cn("h-0.5 w-full", status === 'completed' ? 'bg-primary' : 'bg-gray-200')} />
                </div>
              )}
            </li>
          )
        })}
      </ol>
    </nav>
  );
}
