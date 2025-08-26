
"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import { BedDouble, Sparkles } from "lucide-react";

type HotelPromptDialogProps = {
  isOpen: boolean;
  onClose: (interested: boolean) => void;
};

export default function HotelPromptDialog({ isOpen, onClose }: HotelPromptDialogProps) {
  if (!isOpen) return null;

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose(false)}>
      <DialogContent className="sm:max-w-md text-center">
        <DialogHeader>
          <div className="mx-auto mb-4">
              <Image 
                src="https://picsum.photos/id/16/400/200"
                alt="Lapita Hotel"
                width={400}
                height={200}
                className="rounded-lg object-cover"
                data-ai-hint="tropical resort pool"
              />
          </div>
          <DialogTitle className="text-2xl font-headline">Stay and Play?</DialogTitle>
          <DialogDescription>
            Why not extend your adventure? Book a room at one of our amazing hotels and keep the fun going!
          </DialogDescription>
        </DialogHeader>
        <DialogFooter className="sm:justify-center gap-4">
          <Button type="button" variant="outline" onClick={() => onClose(false)}>
            No, thanks
          </Button>
          <Button type="button" onClick={() => onClose(true)}>
            <BedDouble className="mr-2 h-4 w-4" />
            Yes, show me hotels!
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
