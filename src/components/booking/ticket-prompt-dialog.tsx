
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
import { useHotelBooking } from "@/context/hotel-booking-context";
import { useRouter } from "next/navigation";
import { Ticket } from "lucide-react";

export default function TicketPromptDialog() {
  const { showTicketPrompt, setShowTicketPrompt } = useHotelBooking();
  const router = useRouter();

  const handleContinueToSummary = () => {
    setShowTicketPrompt(false);
    router.push("/hotels/hotel-summary");
  };

  const handleAddTickets = () => {
    setShowTicketPrompt(false);
    router.push("/hotels/tickets");
  };

  return (
    <AlertDialog open={showTicketPrompt} onOpenChange={setShowTicketPrompt}>
      <AlertDialogContent>
        <AlertDialogHeader>
            <div className="flex justify-center">
                 <div className="h-16 w-16 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-4">
                    <Ticket className="h-8 w-8" />
                </div>
            </div>
          <AlertDialogTitle className="text-center font-headline text-2xl">Add Park Tickets?</AlertDialogTitle>
          <AlertDialogDescription className="text-center text-base">
            Make your stay even more amazing by adding theme park tickets to your hotel booking.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter className="flex-col-reverse sm:flex-row gap-2 mt-4">
          <AlertDialogCancel onClick={handleContinueToSummary} className="h-12 text-base">
            Skip for now
          </AlertDialogCancel>
          <AlertDialogAction onClick={handleAddTickets} className="h-12 text-base">
            Yes, add tickets
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
