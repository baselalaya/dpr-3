
"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { useBooking } from "@/context/booking-context";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { BedDouble } from "lucide-react";

export default function HotelPromptDialog() {
  const { showHotelPrompt, setShowHotelPrompt } = useBooking();
  const router = useRouter();

  const handleContinueToGuestDetails = () => {
    setShowHotelPrompt(false);
    router.push("/guest-details");
  };

  const handleFindHotel = () => {
    setShowHotelPrompt(false);
    router.push("/hotels");
  };

  return (
    <AlertDialog open={showHotelPrompt} onOpenChange={setShowHotelPrompt}>
      <AlertDialogContent>
        <AlertDialogHeader>
            <div className="flex justify-center">
                 <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                    <BedDouble className="h-8 w-8" />
                </div>
            </div>
          <AlertDialogTitle className="text-center font-headline text-2xl">Stay and Play?</AlertDialogTitle>
          <AlertDialogDescription className="text-center text-base">
            Would you like to add a hotel stay to your booking for the ultimate Dubai Parks and Resorts experience?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2 mt-4">
          <AlertDialogCancel onClick={handleContinueToGuestDetails} className="h-12 text-base">
            No, thanks
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleFindHotel} className="h-12 text-base">
            Yes, find a hotel
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
