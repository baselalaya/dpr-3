
"use client";

import { Ticket, Zap, Award } from "lucide-react";

const HotelBenefits = () => {
    return (
        <div className="bg-card border border-border rounded-xl p-6 md:p-8">
            <div className="text-center mb-6">
                <h2 className="text-2xl font-headline font-bold text-foreground">Every Stay is a Park Adventure!</h2>
                <p className="text-muted-foreground mt-2">All our hotel stays include complimentary access to our theme parks. The longer you stay, the more parks you get to play in!</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                <div className="flex flex-col items-center p-4">
                    <div className="flex items-center justify-center h-16 w-16 bg-primary/10 text-primary rounded-full mb-4">
                        <Ticket className="h-8 w-8" />
                    </div>
                    <h3 className="font-headline font-semibold text-lg">Stay 1 Night</h3>
                    <p className="text-muted-foreground text-sm">Get a 1-Park Pass per guest</p>
                </div>
                
                <div className="flex flex-col items-center p-4">
                    <div className="flex items-center justify-center h-16 w-16 bg-secondary/10 text-secondary rounded-full mb-4">
                        <Zap className="h-8 w-8" />
                    </div>
                    <h3 className="font-headline font-semibold text-lg">Stay 2 Nights</h3>
                    <p className="text-muted-foreground text-sm">Get a 2-Park Pass per guest</p>
                </div>
                
                <div className="flex flex-col items-center p-4">
                    <div className="flex items-center justify-center h-16 w-16 bg-accent/10 text-accent rounded-full mb-4">
                        <Award className="h-8 w-8" />
                    </div>
                    <h3 className="font-headline font-semibold text-lg">Stay 3+ Nights</h3>
                    <p className="text-muted-foreground text-sm">Get a Multi-Park Pass per guest</p>
                </div>
            </div>
             <p className="text-xs text-muted-foreground text-center mt-6">
                Terms and conditions apply. Park access is valid for the duration of your stay.
            </p>
        </div>
    )
}

export default HotelBenefits;
