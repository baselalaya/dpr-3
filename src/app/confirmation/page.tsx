import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { CheckCircle, Download, Ticket, User, Calendar, PlusCircle } from "lucide-react";

export default function ConfirmationPage() {
  return (
    <div className="bg-background py-12 sm:py-16">
      <div className="container mx-auto px-4">
        <Card className="max-w-2xl mx-auto overflow-hidden shadow-lg border-2 border-green-500">
          <CardHeader className="bg-green-50 text-center p-6">
            <CheckCircle className="w-16 h-16 text-green-600 mx-auto mb-4" />
            <CardTitle className="text-3xl font-headline text-green-800">Booking Confirmed!</CardTitle>
            <CardDescription className="text-green-700">
              Your tickets have been sent to your email address.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-6 md:p-8">
            <div className="space-y-6">
              <div>
                <h3 className="font-headline text-lg mb-2 text-foreground">Order Summary</h3>
                <p className="text-muted-foreground">Order Number: <span className="font-semibold text-foreground">DP-12345678</span></p>
              </div>
              <Separator />
              <div className="space-y-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <Ticket className="w-6 h-6 text-primary" />
                    <div>
                      <p className="font-semibold">LEGOLAND® Dubai Day Pass</p>
                      <div className="text-sm text-muted-foreground flex items-center gap-4 mt-1">
                        <div className="flex items-center gap-1"><Calendar className="w-4 h-4" /><span>August 15, 2024</span></div>
                        <div className="flex items-center gap-1"><User className="w-4 h-4" /><span>2 Adults, 1 Child</span></div>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold text-lg">AED 897.00</p>
                </div>

                <div className="flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <PlusCircle className="w-6 h-6 text-accent" />
                    <div>
                      <p className="font-semibold">Q-Fast (3-Park Pass)</p>
                       <div className="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                        <span>3 Passes</span>
                      </div>
                    </div>
                  </div>
                  <p className="font-semibold text-lg">AED 450.00</p>
                </div>
              </div>
              <Separator />
               <div className="space-y-2 text-right">
                  <p className="text-muted-foreground">Subtotal: <span className="w-24 inline-block">AED 1347.00</span></p>
                  <p className="text-muted-foreground">VAT (5%): <span className="w-24 inline-block">AED 67.35</span></p>
                  <p className="text-xl font-bold font-headline text-primary">Total: <span className="w-24 inline-block">AED 1414.35</span></p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="bg-muted/50 p-6 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="w-full sm:w-auto flex-grow">
              <Download className="mr-2 h-4 w-4" />
              Download Tickets (PDF)
            </Button>
            <Button size="lg" variant="secondary" className="w-full sm:w-auto flex-grow">
              Add to Apple Wallet
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
