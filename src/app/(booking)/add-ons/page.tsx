
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, Plus, Minus, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import { useBooking } from '@/context/booking-context';
import HotelPromptDialog from '@/components/booking/hotel-prompt-dialog';

export default function AddOnsPage() {
  const router = useRouter();
  const { addOns, selectedAddOns, updateAddOnQuantity, setShowHotelPrompt } = useBooking();

  return (
    <>
      <HotelPromptDialog />
      <div className="space-y-6">
        <div>
            <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                Back to tickets
            </Button>
            <h2 className="text-xl md:text-2xl font-headline font-bold">Enhance Your Visit</h2>
            <p className="text-muted-foreground text-sm md:text-base">
                Add these optional extras to make your day even more memorable.
            </p>
        </div>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {addOns.map(addOn => (
            <Card key={addOn.id} className={cn("overflow-hidden transition-all flex flex-col", selectedAddOns[addOn.id]?.quantity > 0 ? "border-primary ring-2 ring-primary" : "")}>
              <div className="flex flex-col md:flex-row flex-grow">
                 <div className="md:w-1/3 relative h-48 md:h-auto">
                    <Image src={addOn.image} alt={addOn.title} fill className="object-cover" data-ai-hint={addOn.aiHint} />
                 </div>
                 <div className="md:w-2/3 flex flex-col">
                    <CardHeader>
                        <CardTitle className="font-headline text-lg md:text-xl">{addOn.title}</CardTitle>
                        <CardDescription className="text-sm">{addOn.description}</CardDescription>
                    </CardHeader>
                    <CardContent className="flex-grow">
                        <p className="text-sm text-muted-foreground mb-4">{addOn.details}</p>
                    </CardContent>
                    <div className="p-6 pt-0 mt-auto">
                        <Separator className="my-4"/>
                        <div className="flex items-center justify-between">
                        <p className="text-lg font-bold">AED {addOn.price.toFixed(2)}</p>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedAddOns[addOn.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                        </div>
                    </div>
                 </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </>
  );
}
