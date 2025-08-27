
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
import { ArrowRight, Calendar, Map, ToyBrick, HelpCircle, Building, Utensils, ShoppingBag, Gift, Users, Star, Info, Phone, Ticket } from "lucide-react"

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
        
        {/* Parks & Experiences */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Parks & Experiences</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[1000px]">
                <div className="grid grid-cols-3 gap-6">
                    <div className="col-span-2">
                         <h3 className="font-headline text-sm font-semibold text-muted-foreground px-3 mb-2">THEME PARKS</h3>
                        <ul className="grid grid-cols-2 gap-3 list-none">
                            {parks.map((park) => (
                                <ListItem key={park.title} title={park.title} href={park.href} image={park.image} aiHint={park.aiHint}>
                                    {park.description}
                                </ListItem>
                            ))}
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-headline text-sm font-semibold text-muted-foreground px-3 mb-2">EXPERIENCES</h3>
                        <ul className="grid grid-cols-1 gap-3 list-none">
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
                        <ul className="grid grid-cols-2 gap-3 list-none">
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

        <NavigationMenuItem>
            <Link href="/hotels" legacyBehavior passHref>
                <NavigationMenuLink asChild className={navigationMenuTriggerStyle()}>
                  <Link href="/hotels">Hotels</Link>
                </NavigationMenuLink>
            </Link>
        </NavigationMenuItem>

        {/* More */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>More</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="container mx-auto p-6 w-[400px]">
                <ul className="grid w-full gap-3 grid-cols-2 list-none">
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
