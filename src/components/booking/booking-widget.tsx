"use client";

import React, { useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, FormProvider } from "react-hook-form";
import { z } from "zod";
import { AnimatePresence, motion } from "framer-motion";
import { useRouter } from "next/navigation";
import Image from "next/image";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Calendar } from "@/components/ui/calendar";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { toast } from "@/hooks/use-toast";
import {
  CalendarIcon,
  MinusCircle,
  PlusCircle,
  Ticket,
  Users,
  Zap,
  Utensils,
  Lock,
} from "lucide-react";

const parks = [
  {
    id: "motiongate",
    name: "Motiongate™ Dubai",
    description: "Best-in-branded entertainment from Hollywood.",
    image: "https://picsum.photos/400/200?random=1",
    aiHint: "movie theme park"
  },
  {
    id: "realmadrid",
    name: "Real Madrid World",
    description: "The world's first Real Madrid themed park.",
    image: "https://picsum.photos/400/200?random=2",
    aiHint: "football stadium"
  },
  {
    id: "legoland",
    name: "LEGOLAND® Dubai",
    description: "Awesome awaits for families with kids aged 2-12.",
    image: "https://picsum.photos/400/200?random=3",
    aiHint: "lego bricks"
  },
  {
    id: "legoland_water",
    name: "LEGOLAND® Water Park",
    description: "Splash into a world of LEGO® adventures.",
    image: "https://picsum.photos/400/200?random=4",
    aiHint: "water park slide"
  },
];

const addons = [
  {
    id: "qfast",
    name: "Q-Fast",
    description: "Skip the regular queues on your favourite rides.",
    price: 150,
    icon: Zap,
  },
  {
    id: "meal_deal",
    name: "All-You-Can-Eat-Deal",
    description: "Enjoy unlimited food & beverage all day long.",
    price: 99,
    icon: Utensils,
  },
];

const bookingSchema = z.object({
  date: z.date({
    required_error: "A date is required.",
  }),
  park: z.string().min(1, "Please select a park."),
  tickets: z.object({
    adults: z.coerce.number().min(1, "At least one adult ticket is required."),
    children: z.coerce.number().min(0),
  }),
  addons: z.object({
    qfast: z.boolean().default(false),
    meal_deal: z.boolean().default(false),
  }).default({ qfast: false, meal_deal: false }),
});

const steps = [
  { id: 1, name: "Date", fields: ["date"] },
  { id: 2, name: "Park", fields: ["park"] },
  { id: 3, name: "Tickets", fields: ["tickets.adults", "tickets.children"] },
  { id: 4, name: "Add-ons", fields: ["addons"] },
  { id: 5, name: "Review & Checkout" },
];

export default function BookingWidget() {
  const [currentStep, setCurrentStep] = useState(0);
  const router = useRouter();

  const form = useForm<z.infer<typeof bookingSchema>>({
    resolver: zodResolver(bookingSchema),
    defaultValues: {
      tickets: { adults: 1, children: 0 },
      addons: { qfast: false, meal_deal: false },
    },
  });

  const { watch, trigger, getValues } = form;
  const watchedValues = watch();

  const processForm = () => {
    // In a real app, this would redirect to a payment gateway
    router.push("/confirmation");
  };

  const nextStep = async () => {
    const fields = steps[currentStep].fields;
    const output = await trigger(fields as any, { shouldFocus: true });

    if (!output) return;

    if (currentStep < steps.length - 1) {
      setCurrentStep((step) => step + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep((step) => step - 1);
    }
  };

  const TICKET_PRICES = { adult: 299, child: 250 };
  const adultTickets = watchedValues.tickets?.adults || 0;
  const childTickets = watchedValues.tickets?.children || 0;
  const subtotal = adultTickets * TICKET_PRICES.adult + childTickets * TICKET_PRICES.child;
  const qfastTotal = watchedValues.addons?.qfast ? addons.find(a => a.id === 'qfast')!.price * (adultTickets + childTickets) : 0;
  const mealDealTotal = watchedValues.addons?.meal_deal ? addons.find(a => a.id === 'meal_deal')!.price * (adultTickets + childTickets) : 0;
  const total = subtotal + qfastTotal + mealDealTotal;

  return (
    <Card className="w-full max-w-4xl mx-auto shadow-2xl overflow-hidden">
      <CardHeader className="p-4 md:p-6 bg-muted/30">
        <CardTitle className="text-2xl font-headline text-center mb-4">
          Book Your Amazing Day
        </CardTitle>
        <Progress value={((currentStep + 1) / steps.length) * 100} className="w-full" />
        <div className="flex justify-between mt-2">
            {steps.map((step, index) => (
                <div key={step.id} className="text-center text-xs w-1/5">
                    <p className={`font-semibold ${index <= currentStep ? 'text-primary' : 'text-muted-foreground'}`}>{step.name}</p>
                </div>
            ))}
        </div>
      </CardHeader>

      <FormProvider {...form}>
        <form onSubmit={form.handleSubmit(processForm)}>
          <CardContent className="p-4 md:p-8 min-h-[400px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentStep}
                initial={{ x: 30, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -30, opacity: 0 }}
                transition={{ duration: 0.3 }}
              >
                {/* Step 1: Date */}
                {currentStep === 0 && (
                  <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem className="flex flex-col items-center">
                        <FormLabel className="text-xl font-headline mb-4">Select a Date</FormLabel>
                        <FormControl>
                          <Calendar
                            mode="single"
                            selected={field.value}
                            onSelect={field.onChange}
                            disabled={(date) => date < new Date(new Date().setDate(new Date().getDate() - 1))}
                            initialFocus
                          />
                        </FormControl>
                        <FormMessage className="mt-2"/>
                      </FormItem>
                    )}
                  />
                )}

                {/* Step 2: Park */}
                {currentStep === 1 && (
                  <FormField
                    control={form.control}
                    name="park"
                    render={({ field }) => (
                      <FormItem className="space-y-4">
                        <FormLabel className="text-xl font-headline text-center block">Select Your Park</FormLabel>
                        <FormControl>
                          <RadioGroup
                            onValueChange={field.onChange}
                            defaultValue={field.value}
                            className="grid grid-cols-1 md:grid-cols-2 gap-4"
                          >
                            {parks.map((park) => (
                              <FormItem key={park.id}>
                                <FormControl>
                                  <RadioGroupItem value={park.id} className="sr-only" />
                                </FormControl>
                                <FormLabel className="flex flex-col items-center justify-center rounded-lg border-2 border-muted bg-popover p-4 hover:bg-accent hover:text-accent-foreground cursor-pointer [&:has([data-state=checked])]:border-primary transition-all">
                                  <Image
                                    src={park.image}
                                    width={200}
                                    height={100}
                                    alt={park.name}
                                    className="rounded-md mb-2 aspect-[2/1] object-cover"
                                    data-ai-hint={park.aiHint}
                                  />
                                  <p className="font-headline text-base">{park.name}</p>
                                  <p className="text-xs text-muted-foreground">{park.description}</p>
                                </FormLabel>
                              </FormItem>
                            ))}
                          </RadioGroup>
                        </FormControl>
                         <FormMessage className="text-center"/>
                      </FormItem>
                    )}
                  />
                )}
                
                {/* Step 3: Tickets */}
                {currentStep === 2 && (
                    <div className="flex flex-col items-center">
                        <h3 className="text-xl font-headline mb-6">How Many Tickets?</h3>
                        <div className="space-y-6 w-full max-w-md">
                            <FormField control={form.control} name="tickets.adults" render={({ field }) => (
                                <FormItem className="flex items-center justify-between">
                                    <div>
                                        <FormLabel className="text-lg">Adults</FormLabel>
                                        <p className="text-sm text-muted-foreground">Age 12+</p>
                                    </div>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <Button type="button" variant="outline" size="icon" onClick={() => field.onChange(Math.max(1, field.value - 1))}><MinusCircle className="w-4 h-4" /></Button>
                                            <Input {...field} type="number" className="w-16 text-center" readOnly/>
                                            <Button type="button" variant="outline" size="icon" onClick={() => field.onChange(field.value + 1)}><PlusCircle className="w-4 h-4" /></Button>
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}/>
                            <FormField control={form.control} name="tickets.children" render={({ field }) => (
                                <FormItem className="flex items-center justify-between">
                                    <div>
                                        <FormLabel className="text-lg">Children</FormLabel>
                                        <p className="text-sm text-muted-foreground">Age 3-11</p>
                                    </div>
                                    <FormControl>
                                        <div className="flex items-center gap-2">
                                            <Button type="button" variant="outline" size="icon" onClick={() => field.onChange(Math.max(0, field.value - 1))}><MinusCircle className="w-4 h-4" /></Button>
                                            <Input {...field} type="number" className="w-16 text-center" readOnly/>
                                            <Button type="button" variant="outline" size="icon" onClick={() => field.onChange(field.value + 1)}><PlusCircle className="w-4 h-4" /></Button>
                                        </div>
                                    </FormControl>
                                </FormItem>
                            )}/>
                        </div>
                    </div>
                )}
                
                {/* Step 4: Add-ons */}
                {currentStep === 3 && (
                    <div>
                        <h3 className="text-xl font-headline text-center mb-6">Enhance Your Visit</h3>
                        <div className="space-y-4 max-w-lg mx-auto">
                            {addons.map(addon => (
                                <FormField key={addon.id} control={form.control} name={`addons.${addon.id as 'qfast' | 'meal_deal'}`} render={({ field }) => (
                                    <FormItem className="flex flex-row items-center justify-between rounded-lg border p-4">
                                        <div className="flex items-center space-x-3">
                                            <addon.icon className="w-8 h-8 text-secondary" />
                                            <div>
                                                <FormLabel className="text-base font-semibold">{addon.name}</FormLabel>
                                                <p className="text-sm text-muted-foreground">{addon.description}</p>
                                                <p className="text-sm font-bold text-secondary">AED {addon.price} / person</p>
                                            </div>
                                        </div>
                                        <FormControl>
                                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                                        </FormControl>
                                    </FormItem>
                                )}/>
                            ))}
                        </div>
                    </div>
                )}

                {/* Step 5: Review */}
                {currentStep === 4 && (
                    <div>
                        <h3 className="text-xl font-headline text-center mb-6">Review Your Booking</h3>
                        <div className="space-y-4 max-w-2xl mx-auto">
                           <Card className="bg-muted/30">
                               <CardContent className="p-6 space-y-4">
                                   <div className="flex justify-between items-start">
                                       <div>
                                           <p className="font-semibold text-lg">{parks.find(p => p.id === watchedValues.park)?.name}</p>
                                           <div className="flex items-center gap-2 text-muted-foreground text-sm">
                                               <CalendarIcon className="w-4 h-4" />
                                               <span>{watchedValues.date?.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</span>
                                           </div>
                                       </div>
                                       <Button variant="link" size="sm" onClick={() => setCurrentStep(0)}>Edit</Button>
                                   </div>
                                   <Separator />
                                   <div className="space-y-2">
                                       <div className="flex justify-between items-center">
                                           <div className="flex items-center gap-2 text-muted-foreground"><Users className="w-4 h-4" /><span>Tickets</span></div>
                                           <Button variant="link" size="sm" onClick={() => setCurrentStep(2)}>Edit</Button>
                                       </div>
                                       <div className="flex justify-between items-center pl-6">
                                           <p>Adults ({adultTickets})</p>
                                           <p>AED {(adultTickets * TICKET_PRICES.adult).toFixed(2)}</p>
                                       </div>
                                       <div className="flex justify-between items-center pl-6">
                                           <p>Children ({childTickets})</p>
                                           <p>AED {(childTickets * TICKET_PRICES.child).toFixed(2)}</p>
                                       </div>
                                   </div>
                                   <Separator />
                                   <div className="space-y-2">
                                       <div className="flex justify-between items-center">
                                          <div className="flex items-center gap-2 text-muted-foreground"><Zap className="w-4 h-4" /><span>Add-ons</span></div>
                                           <Button variant="link" size="sm" onClick={() => setCurrentStep(3)}>Edit</Button>
                                       </div>
                                       {watchedValues.addons?.qfast && (
                                           <div className="flex justify-between items-center pl-6">
                                               <p>Q-Fast ({adultTickets + childTickets})</p>
                                               <p>AED {qfastTotal.toFixed(2)}</p>
                                           </div>
                                       )}
                                       {watchedValues.addons?.meal_deal && (
                                           <div className="flex justify-between items-center pl-6">
                                               <p>All-You-Can-Eat ({adultTickets + childTickets})</p>
                                               <p>AED {mealDealTotal.toFixed(2)}</p>
                                           </div>
                                       )}
                                       {!watchedValues.addons?.qfast && !watchedValues.addons?.meal_deal && <p className="text-sm text-muted-foreground pl-6">No add-ons selected.</p>}
                                   </div>
                                   <Separator />
                                   <div className="flex justify-between items-center text-2xl font-headline">
                                       <p>Total</p>
                                       <p className="text-primary">AED {total.toFixed(2)}</p>
                                   </div>
                                   <div className="text-xs text-center text-muted-foreground flex items-center justify-center gap-2 pt-4">
                                    <Lock className="w-3 h-3"/>
                                    Secure Checkout by our official payment partner.
                                   </div>
                               </CardContent>
                           </Card>
                        </div>
                    </div>
                )}
              </motion.div>
            </AnimatePresence>
          </CardContent>
          <CardFooter className="flex justify-between p-4 md:p-6 bg-muted/30">
            <div>
              {currentStep > 0 && (
                <Button type="button" variant="outline" onClick={prevStep}>
                  Back
                </Button>
              )}
            </div>
            <div>
              {currentStep < steps.length - 2 && (
                <Button type="button" onClick={nextStep} variant="secondary">
                  Next Step
                </Button>
              )}
              {currentStep === steps.length - 2 && (
                <Button type="button" onClick={nextStep}>
                  Review Order
                </Button>
              )}
              {currentStep === steps.length - 1 && (
                <Button type="submit" size="lg">
                  Confirm & Pay AED {total.toFixed(2)}
                </Button>
              )}
            </div>
          </CardFooter>
        </form>
      </FormProvider>
    </Card>
  );
}
