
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

const addOns = [
  {
    id: 'qfast',
    title: 'Q-Fast',
    description: 'Skip the regular queues on your favorite rides!',
    details: 'This pass is valid at MOTIONGATE™ Dubai, LEGOLAND® Dubai and Real Madrid World. Not valid at LEGOLAND® Water Park.',
    price: 150,
    image: 'https://picsum.photos/id/10/200/150',
    aiHint: 'fast roller coaster',
  },
  {
    id: 'meal_voucher',
    title: 'Meal Voucher',
    description: 'Enjoy a meal at selected restaurants.',
    details: 'Choose from a variety of cuisines across the parks. See list of participating outlets upon arrival.',
    price: 50,
    image: 'https://picsum.photos/id/23/200/150',
    aiHint: 'restaurant buffet',
  },
];

export default function AddOnsPage() {
  const router = useRouter();
  const [selectedAddOns, setSelectedAddOns] = useState<Record<string, number>>({
    qfast: 0,
    meal_voucher: 0,
  });
  const [showHotelDialog, setShowHotelDialog] = useState(false);

  const handleAddOnChange = (id: string, quantity: number) => {
    setSelectedAddOns(prev => ({ ...prev, [id]: Math.max(0, quantity) }));
  };

  const handleContinue = () => {
    // In a real app, you'd save the state here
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {addOns.map(addOn => (
            <Card key={addOn.id} className={cn("overflow-hidden transition-all", selectedAddOns[addOn.id] > 0 ? "border-primary ring-2 ring-primary" : "")}>
              <div className="flex flex-col md:flex-row">
                 <div className="md:w-1/3 relative">
                     <Image src={addOn.image} alt={addOn.title} width={200} height={150} className="w-full h-full object-cover" data-ai-hint={addOn.aiHint} />
                 </div>
                 <div className="md:w-2/3">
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
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleAddOnChange(addOn.id, selectedAddOns[addOn.id] - 1)}><Minus className="h-4 w-4" /></Button>
                            <span className="text-lg font-bold w-10 text-center">{selectedAddOns[addOn.id]}</span>
                            <Button variant="outline" size="icon" className="h-8 w-8 rounded-full" onClick={() => handleAddOnChange(addOn.id, selectedAddOns[addOn.id] + 1)}><Plus className="h-4 w-4" /></Button>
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
