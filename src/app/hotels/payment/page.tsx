
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Check, CreditCard, LogIn } from "lucide-react";
import { Separator } from "@/components/ui/separator";

export default function HotelPaymentPage() {
  const router = useRouter();

  const handleContinue = () => {
    router.push("/hotels/confirmation");
  };

  return (
    <>
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-8">
            <p className="text-muted-foreground mt-2 text-sm md:text-base">
            Log in or create an account to complete your booking.
            </p>
        </div>

        <div className="space-y-8">
            <Card>
                <CardHeader className="flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                    <div>
                        <CardTitle className="font-headline text-lg">Already have an AMAZING Login?</CardTitle>
                        <CardDescription>Amazing Login is a single account that lets you access multiple attractions with one password. If you’ve signed up before with ROXY Cinemas, The Green Planet, Dubai Parks & Resorts, Ain Dubai, or Global Village, you can use those same details to log in now.</CardDescription>
                    </div>
                    <Button variant="outline" className="w-full sm:w-auto"><LogIn className="mr-2 h-4 w-4"/>Log In</Button>
                </CardHeader>
            </Card>

            <div className="relative">
                <Separator />
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-background px-2 text-muted-foreground text-sm">OR</span>
            </div>
            
            <Card>
              <CardHeader>
                <CardTitle className="font-headline text-lg md:text-xl">
                    Create Your Amazing Login Account
                </CardTitle>
                <CardDescription>
                    Signing up is the key to unlocking extra perks and exclusive deals. Don't miss out!
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6 space-y-4 text-sm text-muted-foreground bg-muted/50 p-4 rounded-lg">
                    <h4 className="font-semibold text-foreground">Key Benefits:</h4>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>One login to access Dubai parks & Resorts, ROXY Cinemas, Ain Dubai, Wild Wadi, Inside Burj Al Arab, The Green Planet and Global Village and The View.</span>
                        </li>
                        <li className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Skip repetitive sign-ups and get straight to the fun.</span>
                        </li>
                         <li className="flex items-start gap-3">
                            <Check className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                            <span>Your booking history is securely stored individually on each asset.</span>
                        </li>
                    </ul>
                </div>
                 <Button className="w-full h-12 text-base md:text-lg" onClick={handleContinue}>
                    Join Amazing Account
                </Button>
              </CardContent>
            </Card>
          </div>
      </div>
    </>
  );
}

    