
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
    <nav aria-label="Progress">
      <ol role="list" className="flex items-center">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.href);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const StepIcon = step.icon;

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
