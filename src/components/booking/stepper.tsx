
"use client";

import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';
import { Ticket, Sparkles, User, CheckCircle, FileText, CreditCard } from 'lucide-react';
import { useIsMobile } from '@/hooks/use-mobile';

const steps = [
  { name: 'Select Tickets', href: '/tickets', icon: Ticket },
  { name: 'Enhance your visit', href: '/add-ons', icon: Sparkles },
  { name: 'Summary', href: '/summary', icon: FileText },
  { name: 'Payment', href: '/payment', icon: CreditCard },
];

export default function Stepper() {
  const pathname = usePathname();
  const isMobile = useIsMobile();

  const getStepStatus = (stepHref: string) => {
    const currentStepIndex = steps.findIndex(step => pathname.includes(step.href));
    const stepIndex = steps.findIndex(step => step.href === stepHref);

    if (pathname.includes('/confirmation')) return 'completed';

    if (stepIndex < currentStepIndex) return 'completed';
    if (stepIndex === currentStepIndex) return 'current';
    return 'upcoming';
  };

  return (
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.href);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const isLastStep = stepIdx === steps.length - 1;
          const StepIcon = step.icon;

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
