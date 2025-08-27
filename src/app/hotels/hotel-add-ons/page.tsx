
"use client";

import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function HotelAddOnsPage() {
    const router = useRouter();

    return (
        <div className="max-w-4xl mx-auto">
             <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                <ArrowLeft className="mr-2 h-4 w-4" /> Back to rooms
            </Button>
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-2xl">Enhance Your Stay</CardTitle>
                    <CardDescription>Add optional extras to make your stay even more memorable. (Coming Soon)</CardDescription>
                </CardHeader>
                <CardContent>
                    <p className="text-muted-foreground">This feature is under construction. For now, you can proceed to the next step.</p>
                </CardContent>
            </Card>
        </div>
    );
}
