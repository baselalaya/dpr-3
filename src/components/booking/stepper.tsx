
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
      <ol role="list" className="flex items-start">
        {steps.map((step, stepIdx) => {
          const status = getStepStatus(step.href);
          const isCompleted = status === 'completed';
          const isCurrent = status === 'current';
          const StepIcon = step.icon;

          return (
            <li key={step.name} className="relative flex-1">
              <div className="flex flex-col items-center gap-y-2">
                <div className="flex items-center gap-x-2 w-full">
                   <div className={cn("h-0.5 w-full", stepIdx === 0 ? 'bg-transparent' : isCompleted || isCurrent ? 'bg-primary' : 'bg-gray-200')} />
                    <div
                        className={cn('flex h-8 w-8 md:h-10 md:w-10 items-center justify-center rounded-full z-10 transition-all duration-300 flex-shrink-0', {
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
                    <div className={cn("h-0.5 w-full", stepIdx === steps.length - 1 ? 'bg-transparent' : isCompleted ? 'bg-primary' : 'bg-gray-200')} />
                </div>
                 <p className={cn("text-xs md:text-sm text-center font-medium absolute top-full mt-2 w-max max-w-40", {
                    "text-primary font-bold": isCurrent,
                    "text-muted-foreground": !isCurrent,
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
