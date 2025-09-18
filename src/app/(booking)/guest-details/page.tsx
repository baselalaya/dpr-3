
"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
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
import { LogIn, UserPlus, Check } from "lucide-react";
import Image from "next/image";

const guestDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  countryCode: z.string().min(1, "Country code is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  countryOfResidence: z.string().min(1, "Country of residence is required"),
  receiveOffers: z.boolean().optional(),
});

type GuestDetailsForm = z.infer<typeof guestDetailsSchema>;

const benefits = [
    {
        title: "One account, endless perks",
        description: "Skip repeated sign-ups and access all features instantly."
    },
    {
        title: "Your bookings, always with you",
        description: "View your history and manage reservations securely."
    },
    {
        title: "Exclusive deals & rewards",
        description: "Get offers only available to account holders."
    }
];

const partnerLogos = [
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/dpr-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/roxy-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/ain-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/wild-wadi-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/inside-burj-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/green-planet-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/global-village-logo.svg",
    "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/the-view-logo.svg",
];

export default function GuestDetailsPage() {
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
      receiveOffers: false,
    },
  });

  const onSubmit = (data: GuestDetailsForm) => {
    console.log(data);
    router.push("/confirmation");
  };

  return (
    <div className="max-w-6xl mx-auto">
       <div className="text-left mb-8">
            <h1 className="text-2xl md:text-3xl lg:text-4xl font-headline font-bold">
                Your Details
            </h1>
            <p className="mt-2 text-muted-foreground text-sm md:text-base">
                Almost there! Just a few more details to complete your booking.
            </p>
        </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Create Account */}
        <div className="bg-muted/50 rounded-xl p-8">
            <h2 className="text-2xl font-headline font-bold mb-2">Create Your Amazing Account</h2>
            <p className="text-muted-foreground mb-6">Why sign up?</p>

            <div className="grid sm:grid-cols-3 gap-6 mb-8">
                {benefits.map(benefit => (
                    <div key={benefit.title} className="text-center">
                        <div className="w-10 h-10 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-3">
                            <Check className="w-6 h-6" />
                        </div>
                        <h3 className="font-semibold text-sm mb-1">{benefit.title}</h3>
                        <p className="text-xs text-muted-foreground">{benefit.description}</p>
                    </div>
                ))}
            </div>

            <div className="bg-white p-4 rounded-lg mb-8">
                <div className="grid grid-cols-4 gap-4 items-center justify-center">
                    {partnerLogos.map(logo => (
                        <Image key={logo} src={logo} alt="Partner logo" width={100} height={40} className="w-full h-auto object-contain" />
                    ))}
                </div>
            </div>

            <div className="space-y-3">
                <Button className="w-full h-12 text-lg">
                    <UserPlus className="mr-2 h-5 w-5" />
                    Join Amazing Account
                </Button>
                 <Button variant="outline" className="w-full h-12 text-lg">
                    <LogIn className="mr-2 h-5 w-5"/>
                    Log In
                </Button>
            </div>
        </div>

        {/* Right Column: Continue as Guest */}
        <Card className="shadow-lg">
            <CardContent className="p-8">
                <div className="mb-6">
                    <h2 className="text-2xl font-headline font-bold">Continue as a Guest</h2>
                    <p className="text-muted-foreground">No problem! But remember, signing up is the key to unlocking extra perks and exclusive deals. Don't miss out!</p>
                </div>

                <h3 className="text-lg font-headline font-semibold mb-4">Personal Details</h3>

                <Form {...form}>
                    <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                    id="guest-details-form"
                    >
                    <div className="grid sm:grid-cols-2 gap-6">
                        <FormField
                        control={form.control}
                        name="firstName"
                        render={({ field }) => (
                            <FormItem>
                            <FormLabel>First Name</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Please enter your first name"
                                {...field}
                                className="h-12"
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
                            <FormLabel>Last Name</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Please enter your last name"
                                {...field}
                                 className="h-12"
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
                            <FormLabel>Email</FormLabel>
                            <FormControl>
                            <Input type="email" placeholder="Enter Email" {...field} className="h-12" />
                            </FormControl>
                            <FormMessage />
                        </FormItem>
                        )}
                    />

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                        <FormField
                        control={form.control}
                        name="countryCode"
                        render={({ field }) => (
                            <FormItem className="sm:col-span-1">
                            <FormLabel>Country Code</FormLabel>
                            <Select
                                onValueChange={field.onChange}
                                value={field.value}
                            >
                                <FormControl>
                                <SelectTrigger className="h-12">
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
                            <FormLabel>Phone Number</FormLabel>
                            <FormControl>
                                <Input
                                placeholder="Enter your Phone Number"
                                {...field}
                                 className="h-12"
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
                            <FormLabel>Country of Residence</FormLabel>
                            <Select
                            onValueChange={field.onChange}
                            value={field.value}
                            >
                            <FormControl>
                                <SelectTrigger className="h-12">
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
                        <FormItem className="flex flex-row items-start space-x-3 space-y-0 rounded-md pt-2">
                            <FormControl>
                            <Checkbox
                                checked={field.value ?? false}
                                onCheckedChange={field.onChange}
                            />
                            </FormControl>
                            <div className="space-y-1 leading-none">
                            <FormLabel className="text-xs">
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
    </div>
  );
}
