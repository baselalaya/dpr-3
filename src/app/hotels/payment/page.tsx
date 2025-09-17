
"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { CreditCard, LogIn, UserPlus, Check } from "lucide-react";
import Image from "next/image";
import { Separator } from "@/components/ui/separator";

const guestDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  countryCode: z.string().min(1, "Country code is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  countryOfResidence: z.string().min(1, "Country of residence is required"),
  createAccount: z.boolean().optional(),
  receiveOffers: z.boolean().optional(),
});

type GuestDetailsForm = z.infer<typeof guestDetailsSchema>;

export default function HotelPaymentPage() {
  const router = useRouter();

  const form = useForm<GuestDetailsForm>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      countryCode: "+971",
      phoneNumber: "",
      countryOfResidence: "",
      createAccount: false,
      receiveOffers: false,
    },
  });

  const onSubmit = (data: GuestDetailsForm) => {
    console.log(data);
    router.push("/hotels/confirmation");
  };

  return (
    <div className="max-w-6xl mx-auto">
      <div>
        <h2 className="text-xl md:text-2xl font-headline font-bold">Your Details</h2>
        <p className="text-muted-foreground text-sm md:text-base mb-6">
          Almost there! Just a few more details to complete your hotel booking.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="md:col-span-2 space-y-8">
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
                 <Button className="w-full h-12 text-base md:text-lg" onClick={() => router.push("/hotels/confirmation")}>
                    <UserPlus className="mr-2 h-5 w-5" />
                    Join Amazing Account
                </Button>
              </CardContent>
            </Card>

            <div className="relative">
                <Separator />
                <span className="absolute left-1/2 -translate-x-1/2 -top-3 bg-background px-2 text-muted-foreground text-sm">OR</span>
            </div>

            <Card>
                <CardHeader>
                <CardTitle className="font-headline text-xl">
                    Continue as a Guest
                </CardTitle>
                <CardDescription>
                    Enter your information below to complete your booking without an account.
                </CardDescription>
                </CardHeader>
                <CardContent>
                <Form {...form}>
                    <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                    id="guest-details-form-hotel"
                    >
                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>First Name *</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Please enter your first name"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                        <FormField
                        control={form.control}
                        name="lastName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>Last Name *</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Please enter your last name"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Email *</FormLabel>
                            <FormControl>
                            <Input type="email" placeholder="Enter Email" {...field} />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <div className="grid sm:grid-cols-3 gap-6">
                        <FormField
                        control={form.control}
                        name="countryCode"
                        render={({ field }) => (
                            <FormItem className="sm:col-span-1">
                            <FormLabel>Country Code*</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                value={field.value}
                            >
                                <FormControl>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select" />
                                </SelectTrigger>
                                </FormControl>
                                <SelectContent>
                                <SelectItem value="+971">UAE (+971)</SelectItem>
                                <SelectItem value="+91">India (+91)</SelectItem>
                                <SelectItem value="+44">UK (+44)</SelectItem>
                                </SelectContent>
                            </Select>
                            <FormMessage />
                            </FormItem>
                        )}
                        />

                        <FormField
                        control={form.control}
                        name="phoneNumber"
                        render={({ field }) => (
                            <FormItem className="sm:col-span-2">
                            <FormLabel>Phone Number *</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Enter your Phone Number"
                                {...field}
                                />
                            </FormControl>
                            <FormMessage />
                            </FormItem>
                        )}
                        />
                    </div>

                    <FormField
                        control={form.control}
                        name="countryOfResidence"
                        render={({ field }) => (
                        <FormItem>
                            <FormLabel>Country of Residence*</FormLabel>
                            <Select
                            onValueChange={field.onChange}
                            value={field.value}
                            >
                            <FormControl>
                                <SelectTrigger>
                                <SelectValue placeholder="Select" />
                                </SelectTrigger>
                            </FormControl>
                            <SelectContent>
                                <SelectItem value="uae">United Arab Emirates</SelectItem>
                                <SelectItem value="in">India</SelectItem>
                                <SelectItem value="uk">United Kingdom</SelectItem>
                                <SelectItem value="us">United States</SelectItem>
                            </SelectContent>
                            </Select>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <FormField
                        control={form.control}
                        name="receiveOffers"
                        render={({ field }) => (
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md border p-4">
                            <FormControl>
                            <Checkbox
                                checked={field.value ?? false}
                                onCheckedChange={field.onChange}
                            />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                            <FormLabel>
                                I would like to receive personalized offers, events, and
                                promotions from Dubai Parks and Resorts attractions.
                            </FormLabel>
                            </div>
                        </FormItem>
                        )}
                    />
                    
                    </form>
                </Form>
                </CardContent>
            </Card>
        </div>

        <div className="md:col-span-1">
          <div className="space-y-6 sticky top-24">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline text-xl">
                        Secure Checkout
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <div className="flex items-center justify-center text-sm text-muted-foreground p-3 bg-muted/50 rounded-lg">
                        <Image
                        src="https://www.dubaiparksandresorts.com/modules/custom/dpr_vgs/images/tabby.svg"
                        alt="Tabby"
                        width={50}
                        height={20}
                        className="mr-2"
                        />
                        Pay in 4 interest-free payments.
                    </div>
                     <Button className="w-full h-12 text-base md:text-lg mt-4" type="submit" form="guest-details-form-hotel">
                        <CreditCard className="mr-2 h-5 w-5" />
                        Pay Now
                    </Button>
                </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
