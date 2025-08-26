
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
import { ArrowRight, Calendar, Map, ToyBrick, HelpCircle, Smartphone, Building, Utensils, ShoppingBag, Gift, Users, Star, Info, Phone } from "lucide-react"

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

const tickets = [
    {
        title: "Day Tickets",
        href: "#",
        description: "Get access to one or more parks for a day."
    },
    {
        title: "Annual Passes",
        href: "#",
        description: "Enjoy a whole year of fun and benefits."
    },
    {
        title: "Groups (15+)",
        href: "#",
        description: "Special rates for large group visits."
    },
    {
        title: "Birthdays",
        href: "#",
        description: "Celebrate your special day with us."
    }
]

const hotels = [
  {
    title: "Lapita™, Dubai Parks and Resorts",
    href: "/hotels/lapita",
    description: "A Polynesian-themed family resort in the heart of the action.",
    image: "https://picsum.photos/400/300?random=15",
    aiHint: "tropical resort pool"
  },
  {
    title: "LEGOLAND® Hotel",
    href: "/hotels/legoland-hotel",
    description: "A fully LEGO-themed hotel for the ultimate family adventure.",
    image: "https://picsum.photos/400/300?random=17",
    aiHint: "lego hotel room"
    
  },
  {
    title: "Rove At The Park",
    href: "/hotels/rove",
    description: "A vibrant and modern hotel for adventurous travelers.",
    image: "https://picsum.photos/400/300?random=16",
    aiHint: "modern hotel exterior"
  },
]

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
        title: "FAQs",
        href: "#",
        icon: HelpCircle,
        description: "Got questions? We've got answers."
    },
    {
        title: "Download Our App",
        href: "#",
        icon: Smartphone,
        description: "Get the most out of your visit."
    }
]

const moreLinks = [
    {
        title: "About Us",
        href: "#",
        icon: Info,
    },
    {
        title: "Contact Us",
        href: "#",
        icon: Phone,
    },
     {
        title: "School Trips",
        href: "#",
        icon: Users,
    },
    {
        title: "Sponsorship",
        href: "#",
        icon: Star,
    },
]

export function MegaMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        
        {/* Tickets & Passes */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Buy Tickets</NavigationMenuTrigger>
            <NavigationMenuContent>
                <div className="container mx-auto p-6 w-[500px]">
                    <ul className="grid w-full gap-3 grid-cols-2">
                        {tickets.map((ticket) => (
                             <ListItem key={ticket.title} href={ticket.href} title={ticket.title} className="hover:bg-muted/80">
                                {ticket.description}
                            </ListItem>
                        ))}
                    </ul>
                </div>
            </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Parks & Experiences */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Parks & Experiences</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[800px]">
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                         <h3 className="font-headline text-sm font-semibold text-muted-foreground px-3 mb-2">THEME PARKS</h3>
                        <ul className="grid grid-cols-2 gap-3">
                            {parks.map((park) => (
                                <ListItem key={park.title} title={park.title} href={park.href} image={park.image} aiHint={park.aiHint}>
                                    {park.description}
                                </ListItem>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-headline text-sm font-semibold text-muted-foreground px-3 mb-2">EXPERIENCES</h3>
                        <ul className="grid grid-cols-1 gap-3">
                        {experiences.map((link) => (
                            <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-muted/80">
                                {link.description}
                            </ListItem>
                        ))}
                        </ul>
                    </div>
                </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Hotel Stays */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Hotel Stays</NavigationMenuTrigger>
          <NavigationMenuContent>
             <div className="container mx-auto p-6 w-[900px]">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-x-6">
                    <div className="flex flex-col justify-center col-span-1">
                        <Building className="h-8 w-8 text-primary mb-4" />
                        <h3 className="font-headline text-xl font-semibold text-foreground mb-2">Stay and Play</h3>
                        <p className="text-muted-foreground mb-4 text-sm">Extend your adventure with a stay at one of our amazing family-friendly hotels, just steps away from the parks.</p>
                        <Button variant="outline">
                            Explore All Hotels <ArrowRight className="ml-2 h-4 w-4" />
                        </Button>
                    </div>
                    <ul className="grid grid-cols-3 gap-4 col-span-2">
                        {hotels.map((hotel) => (
                            <ListItem key={hotel.title} title={hotel.title} href={hotel.href} image={hotel.image} aiHint={hotel.aiHint} className="h-full">
                                {hotel.description}
                            </ListItem>
                        ))}
                    </ul>
                </div>
             </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        {/* Plan Your Visit */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Plan Your Visit</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[700px]">
                 <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-1 flex h-full w-full select-none flex-col justify-end rounded-md bg-gradient-to-b from-muted/50 to-muted p-6 no-underline outline-none focus:shadow-md">
                        <ToyBrick className="h-8 w-8 text-primary" />
                        <div className="mb-2 mt-4 text-lg font-medium font-headline">
                            Dubai Parks & Resorts
                        </div>
                        <p className="text-sm leading-tight text-muted-foreground">
                            The Middle East's Largest Integrated Theme Park Destination.
                        </p>
                    </div>
                    <div className="col-span-2">
                        <ul className="grid grid-cols-2 gap-3">
                        {planLinks.map((link) => (
                            <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-muted/80">
                                {link.description}
                            </ListItem>
                        ))}
                        </ul>
                    </div>
                </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* More */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>More</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[400px]">
                <ul className="grid w-full gap-3 grid-cols-2">
                    {moreLinks.map((link) => (
                        <ListItem key={link.title} href={link.href} title={link.title} icon={link.icon} className="hover:bg-muted/80" />
                    ))}
                </ul>
            </div>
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
            "block select-none space-y-1 rounded-md p-3 leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group",
            className
          )}
          {...props}
        >
            {image && (
                <div className="relative aspect-video w-full overflow-hidden rounded-md mb-2">
                    <Image src={image} alt={title!} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={aiHint} />
                </div>
            )}
            <div className={cn("flex items-start gap-3", !image && "p-1")}>
                {Icon && <Icon className="h-6 w-6 text-muted-foreground mt-0.5 group-hover:text-accent-foreground" />}
                <div className="space-y-1">
                    <div className="text-sm font-medium leading-none">{title}</div>
                    {children && <p className="line-clamp-2 text-sm leading-snug text-muted-foreground group-hover:text-accent-foreground/80">
                        {children}
                    </p>}
                </div>
            </div>
        </Link>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"

    