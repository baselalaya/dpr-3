
"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Check, Plus, Minus, Sparkles } from 'lucide-react';
import Image from 'next/image';
import { cn } from '@/lib/utils';
import HotelPromptDialog from '@/components/booking/hotel-prompt-dialog';
import { useBooking } from '@/context/booking-context';

export default function AddOnsPage() {
  const router = useRouter();
  const { addOns, selectedAddOns, updateAddOnQuantity } = useBooking();
  const [showHotelDialog, setShowHotelDialog] = useState(false);

  const handleContinue = () => {
    setShowHotelDialog(true);
  };
  
  const onHotelDialogClose = (interested: boolean) => {
    setShowHotelDialog(false);
    if(interested) {
        // Redirect to a hotel booking page or a combined checkout
        // For now, we'll just go to the guest details page.
        console.log("User is interested in booking a hotel!");
    }
    router.push('/guest-details');
  };

  return (
    <>
      <div className="space-y-6">
        <h2 className="text-2xl font-headline font-bold">Enhance Your Visit</h2>
        <p className="text-muted-foreground">
            Add these optional extras to make your day even more memorable.
        </p>
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
          {addOns.map(addOn => (
            <Card key={addOn.id} className={cn("overflow-hidden transition-all", selectedAddOns[addOn.id]?.quantity > 0 ? "border-primary ring-2 ring-primary" : "")}>
              <div className="flex flex-col sm:flex-row">
                 <div className="sm:w-1/3 relative h-40 sm:h-auto">
                     <Image src={addOn.image} alt={addOn.title} fill className="w-full h-full object-cover" data-ai-hint={addOn.aiHint} />
                 </div>
                 <div className="sm:w-2/3">
                    <CardHeader>
                        <CardTitle className="font-headline text-xl">{addOn.title}</CardTitle>
                        <CardDescription>{addOn.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                        <p className="text-sm text-muted-foreground mb-4">{addOn.details}</p>
                        <Separator className="my-4"/>
                        <div className="flex items-center justify-between">
                        <p className="text-lg font-bold">AED {addOn.price.toFixed(2)}</p>
                        <div className="flex items-center gap-2">
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedAddOns[addOn.id]?.quantity || 0}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => updateAddOnQuantity(addOn.id, (selectedAddOns[addOn.id]?.quantity || 0) + 1)}><Plus className="h-4 w-4" /></Button>
                        </div>
                        </div>
                    </CardContent>
                 </div>
              </div>
            </Card>
          ))}
        </div>
      </div>
       <div className="mt-8 flex justify-between items-center">
            <Button variant="outline" onClick={() => router.back()}>
                Back
            </Button>
            <Button size="lg" onClick={handleContinue}>
                Continue
                <Sparkles className="ml-2 h-4 w-4" />
            </Button>
        </div>
        <HotelPromptDialog isOpen={showHotelDialog} onClose={onHotelDialogClose} />
    </>
  );
}
