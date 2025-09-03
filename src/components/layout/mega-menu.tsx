
"use client"

import * as React from "react"
import Link from "next/link"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import Image from "next/image"
import { Button } from "../ui/button"
import { ArrowRight, Calendar, Map, ToyBrick, HelpCircle, Building, Utensils, ShoppingBag, Gift, Users, Star, Info, Phone, Ticket, Compass, Bed } from "lucide-react"
import { hotels as hotelData } from "@/lib/hotel-data"

const parks = [
  {
    title: "Motiongate™ Dubai",
    href: "/parks/motiongate",
    description: "Experience Hollywood like never before.",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-03/motiongate-homepage-thumbnail_0.webp",
    aiHint: "movie theme park"
  },
  {
    title: "Real Madrid World",
    href: "/parks/real-madrid",
    description: "The world's first Real Madrid themed park.",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2025-07/314x313%20-%20RMW-Thumbnail-HP.webp",
    aiHint: "football stadium"
  },
  {
    title: "LEGOLAND® Dubai",
    href: "/parks/legoland",
    description: "Build your way through non-stop interactive fun.",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolanddubai.webp",
    aiHint: "lego world"
  },
  {
    title: "LEGOLAND® Water Park",
    href: "/parks/legoland-water-park",
    description: "Splash into a world of LEGO® adventures.",
    image: "https://www.dubaiparksandresorts.com/sites/default/files/2024-05/legolandwaterpark.webp",
    aiHint: "water park kids"
  },
]

const hotels = [...hotelData].reverse().map(hotel => ({
    title: hotel.name,
    href: `/hotels/${hotel.id}`,
    image: hotel.image,
    aiHint: hotel.aiHint,
    description: hotel.description,
}));


const experiences = [
    {
        title: "Attractions",
        href: "#",
        icon: Star,
        description: "Discover record-breaking rides & shows."
    },
    {
        title: "Dining",
        href: "#",
        icon: Utensils,
        description: "A wide variety of themed restaurants & cafes."
    },
    {
        title: "Shopping",
        href: "#",
        icon: ShoppingBag,
        description: "Take home the perfect souvenir."
    },
     {
        title: "Events",
        href: "#",
        icon: Calendar,
        description: "Find out what's happening at the parks."
    },
]

const annualPass = {
    title: "Annual Pass",
    href: "#",
    icon: Ticket,
    description: "Unlock a year of unlimited fun and benefits!",
    highlighted: true,
};

const planLinks = [
    {
        title: "Park Hours & Calendar",
        href: "#",
        icon: Calendar,
        description: "Check opening times before you visit."
    },
    {
        title: "Park Maps",
        href: "#",
        icon: Map,
        description: "Find your way around our parks."
    },
    {
        title: "Accommodations",
        href: "/hotels",
        icon: Bed,
        description: "Explore our on-site hotels and stays."
    },
    {
        title: "FAQs",
        href: "#",
        icon: HelpCircle,
        description: "Got questions? We've got answers."
    },
     {
        title: "Contact Us",
        href: "#",
        icon: Phone,
        description: "Get in touch with our team.",
    },
]

const moreLinks = [
    {
        title: "About Us",
        href: "#",
        icon: Info,
        description: "Learn more about our story and mission."
    },
    {
        title: "School Trips",
        href: "#",
        icon: Users,
        description: "Plan an educational and fun-filled trip."
    },
    {
        title: "Sponsorship",
        href: "#",
        icon: Star,
        description: "Partner with us for unique opportunities."
    },
    {
        title: "Annual Passes",
        href: "#",
        icon: Ticket,
        description: "Unlock a year of unlimited fun."
    },
]

export function MegaMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        
        {/* Parks & Experiences */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Parks & Experiences</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[90vw] max-w-[1100px]">
                <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-8">
                         <h3 className="font-headline text-sm font-semibold text-gray-400 px-3 mb-3 flex items-center gap-2"><Compass className="h-4 w-4" /> THEME PARKS</h3>
                        <ul className="grid grid-cols-2 gap-4 list-none">
                            {parks.map((park) => (
                                <ListItem key={park.title} title={park.title} href={park.href} image={park.image} aiHint={park.aiHint} className="text-white hover:bg-white/10 h-32">
                                    <p className="line-clamp-2 text-sm leading-snug text-white/90 group-hover:text-white">
                                        {park.description}
                                    </p>
                                </ListItem>
                            ))}
                        </ul>
                    </div>
                    <div className="col-span-4">
                        <h3 className="font-headline text-sm font-semibold text-gray-400 px-3 mb-3 flex items-center gap-2"><Star className="h-4 w-4" /> IN-PARK EXPERIENCES</h3>
                        <ul className="grid grid-cols-1 gap-2 list-none">
                            {experiences.map((link) => (
                                <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-white/10">
                                    {link.description}
                                </ListItem>
                            ))}
                             <ListItem key={annualPass.title} href={annualPass.href} title={annualPass.title} icon={annualPass.icon} className="bg-primary/20 hover:bg-primary/30 text-white ring-2 ring-primary/80 hover:ring-primary">
                                <p className="text-primary-foreground/80 group-hover:text-primary-foreground">{annualPass.description}</p>
                            </ListItem>
                        </ul>
                    </div>
                </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        {/* Plan Your Visit */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Plan Your Visit</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[80vw] max-w-[800px]">
                 <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-4 h-full w-full select-none flex flex-col justify-end overflow-hidden rounded-lg no-underline outline-none focus:shadow-md">
                        <Image 
                            src="https://www.dubaiparksandresorts.com/sites/default/files/2024-03/motiongate-homepage-thumbnail_0.webp"
                            alt="Plan your visit to Dubai Parks and Resorts" 
                            width={400} 
                            height={500} 
                            className="object-cover w-full h-full rounded-md"
                            data-ai-hint="theme park entrance"
                        />
                    </div>
                    <div className="col-span-8">
                         <h3 className="font-headline text-sm font-semibold text-gray-400 px-3 mb-3 flex items-center gap-2"><Map className="h-4 w-4" /> GUEST INFORMATION</h3>
                        <ul className="grid grid-cols-2 gap-2 list-none">
                        {planLinks.map((link) => (
                            <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-white/10">
                                {link.description}
                            </ListItem>
                        ))}
                        </ul>
                    </div>
                </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        <NavigationMenuItem>
            <NavigationMenuTrigger>Hotels</NavigationMenuTrigger>
            <NavigationMenuContent>
                 <div className="container mx-auto p-6 w-[90vw] max-w-[1100px]">
                    <div className="grid grid-cols-12 gap-8">
                         <div className="col-span-9">
                             <h3 className="font-headline text-sm font-semibold text-gray-400 px-3 mb-3 flex items-center gap-2"><Bed className="h-4 w-4" /> OUR HOTELS</h3>
                             <ul className="grid grid-cols-3 gap-4 list-none">
                                {hotels.map((hotel) => (
                                    <ListItem key={hotel.title} title={hotel.title} href={hotel.href} image={hotel.image} aiHint={hotel.aiHint} className="text-white hover:bg-white/10 h-40" />
                                ))}
                            </ul>
                        </div>
                        <div className="col-span-3 flex flex-col justify-between rounded-lg bg-white/5 p-6">
                            <div>
                                <h3 className="font-headline text-lg font-bold">Stay and Play</h3>
                                <p className="text-gray-400 mt-2">Extend your adventure with a stay at one of our amazing family-friendly hotels.</p>
                            </div>
                            <Button asChild className="w-full" size="lg">
                                <Link href="/hotels">
                                    Book a Stay <ArrowRight className="ml-2 h-4 w-4" />
                                </Link>
                            </Button>
                        </div>
                    </div>
                </div>
            </NavigationMenuContent>
        </NavigationMenuItem>

        {/* More */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>More</NavigationMenuTrigger>
          <NavigationMenuContent>
            <ul className="grid w-[300px] gap-2 p-4 list-none">
                {moreLinks.map((link) => (
                    <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-white/10">
                       {link.description}
                    </ListItem>
                ))}
            </ul>
          </NavigationMenuContent>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { image?: string; aiHint?: string, icon?: React.ElementType }
>(({ className, title, children, image, aiHint, icon: Icon, href, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <Link
          href={href || '#'}
          ref={ref}
          className={cn(
            "block select-none space-y-1 rounded-lg p-3 leading-none no-underline outline-none transition-colors focus:bg-accent focus:text-accent-foreground group",
            className
          )}
          {...props}
        >
            <div className={cn("flex items-start gap-4", { 'relative flex-col items-stretch h-full justify-end': image })}>
                {image && (
                    <>
                        <Image src={image} alt={title!} fill className="object-cover rounded-md transition-transform duration-300 group-hover:scale-105" data-ai-hint={aiHint} />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent rounded-md" />
                    </>
                )}
                {Icon && <Icon className="h-6 w-6 text-gray-400 mt-1 flex-shrink-0 group-hover:text-primary transition-colors" />}
                <div className={cn("space-y-1", { 'relative z-10 p-2': image })}>
                    <div className="text-base font-medium leading-snug">{title}</div>
                    {children && <div className="line-clamp-2 text-sm leading-snug text-gray-400 group-hover:text-gray-200">
                        {children}
                    </div>}
                </div>
            </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"
