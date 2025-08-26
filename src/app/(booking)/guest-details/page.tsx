
"use client";

import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';
import { CreditCard } from 'lucide-react';
import Image from 'next/image';

const guestDetailsSchema = z.object({
  firstName: z.string().min(1, "First name is required"),
  lastName: z.string().min(1, "Last name is required"),
  email: z.string().email("Invalid email address"),
  countryCode: z.string().min(1, "Country code is required"),
  phoneNumber: z.string().min(1, "Phone number is required"),
  countryOfResidence: z.string().min(1, "Country of residence is required"),
  promoCode: z.string().optional(),
  receiveOffers: z.boolean().optional(),
});

type GuestDetailsForm = z.infer<typeof guestDetailsSchema>;

export default function GuestDetailsPage() {
  const router = useRouter();
  const form = useForm<GuestDetailsForm>({
    resolver: zodResolver(guestDetailsSchema),
    defaultValues: {
      countryCode: '+971',
      receiveOffers: false,
    }
  });

  const onSubmit = (data: GuestDetailsForm) => {
    console.log(data);
    // Here you would typically process the payment
    router.push('/confirmation');
  };

  return (
    <>
        <div>
            <Button variant="link" onClick={() => router.back()} className="p-0 h-auto mb-4 text-muted-foreground">
                Back to add-ons
            </Button>
            <h2 className="text-2xl font-headline font-bold">Book as a Guest</h2>
            <p className="text-muted-foreground mb-6">Almost there! Just a few more details to complete your booking.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
                <Card>
                    <CardHeader>
                    <CardTitle className="font-headline text-xl">Enter Your Details</CardTitle>
                    </CardHeader>
                    <CardContent>
                    <Form {...form}>
                        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6" id="guest-details-form">
                        <div className="grid sm:grid-cols-2 gap-6">
                            <FormField
                            control={form.control}
                            name="firstName"
                            render={({ field }) => (
                                <FormItem>
                                <FormLabel>First Name *</FormLabel>
                                <FormControl>
                                    <Input placeholder="Please enter your first name" {...field} />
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
                                    <Input placeholder="Please enter your last name" {...field} />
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
                                    <Select onValueChange={field.onChange} defaultValue={field.value}>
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
                                    <Input placeholder="Enter your Phone Number" {...field} />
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
                                <Select onValueChange={field.onChange} defaultValue={field.value}>
                                    <FormControl>
                                    <SelectTrigger>
                                        <SelectValue placeholder="Select" />
                                    </Trigger>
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
                                    checked={field.value}
                                    onCheckedChange={field.onChange}
                                    />
                                </FormControl>
                                <div className="space-y-1 leading-none">
                                    <FormLabel>
                                        I would like to receive personalized offers, events, and promotions from Dubai Parks and Resorts attractions.
                                    </FormLabel>
                                </div>
                                </FormItem>
                            )}
                            />

                        <div className="flex items-center justify-center text-sm text-muted-foreground p-3 bg-muted/50 rounded-lg mt-6">
                            <Image src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/partners/tabby-logo-pr.png?rev=6b6a64f51e0843a88b56f8279177a412" alt="Tabby" width={50} height={20} className="mr-2"/>
                            Pay in 4 interest-free payments.
                        </div>

                        <Button className="w-full h-12 text-lg" type="submit" form="guest-details-form">
                            <CreditCard className="mr-2 h-5 w-5"/>
                            Pay Now
                        </Button>
                        </form>
                    </Form>
                    </CardContent>
                </Card>
            </div>
            <div className="md:col-span-1">
                <Card>
                    <CardHeader>
                        <CardTitle className="font-headline">Promocode</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <div className="flex gap-2">
                            <Input placeholder="Gift or promo code" />
                            <Button variant="secondary">Apply</Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    </>
  );
}

    