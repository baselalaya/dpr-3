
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
import { Separator } from "../ui/separator"
import { Button } from "../ui/button"
import { ArrowRight } from "lucide-react"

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
    image: "https://picsum.photos/400/300?random=4",
    aiHint: "water park kids"
  },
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
    title: "Rove At The Park",
    href: "/hotels/rove",
    description: "A vibrant and modern hotel for adventurous travelers.",
    image: "https://picsum.photos/400/300?random=16",
    aiHint: "modern hotel exterior"
  },
]

export function MegaMenu() {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        
        {/* Tickets & Passes */}
        <NavigationMenuItem>
          <Link href="/tickets" legacyBehavior passHref>
            <NavigationMenuLink className={navigationMenuTriggerStyle()}>
              Tickets & Passes
            </NavigationMenuLink>
          </Link>
        </NavigationMenuItem>

        {/* Parks & Experiences */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Parks & Experiences</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid grid-cols-4 gap-4 p-6 w-[1000px] lg:w-[1200px]">
                {parks.map((park) => (
                    <ListItem key={park.title} title={park.title} href={park.href} image={park.image} aiHint={park.aiHint}>
                        {park.description}
                    </ListItem>
                ))}
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

        {/* Hotel Stays */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Hotel Stays</NavigationMenuTrigger>
          <NavigationMenuContent>
             <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 p-6 w-[600px] lg:w-[800px]">
                <div className="flex flex-col justify-center">
                    <h3 className="font-headline text-xl font-semibold text-primary mb-2">Stay and Play</h3>
                    <p className="text-muted-foreground mb-4">Extend your adventure with a stay at one of our amazing family-friendly hotels, just steps away from the parks.</p>
                    <Button>
                        Explore All Hotels <ArrowRight className="ml-2 h-4 w-4" />
                    </Button>
                </div>
                 <div className="grid grid-cols-2 gap-4">
                    {hotels.map((hotel) => (
                        <ListItem key={hotel.title} title={hotel.title} href={hotel.href} image={hotel.image} aiHint={hotel.aiHint} className="h-full">
                            {hotel.description}
                        </ListItem>
                    ))}
                 </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>
        
        {/* Plan Your Visit */}
        <NavigationMenuItem>
          <NavigationMenuTrigger>Plan Your Visit</NavigationMenuTrigger>
          <NavigationMenuContent>
            <div className="grid grid-cols-3 gap-6 p-6 w-[600px] lg:w-[800px]">
                <div className="col-span-1">
                    <h3 className="font-headline text-lg font-semibold mb-2">Park Information</h3>
                    <div className="flex flex-col gap-1">
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Park Hours & Calendar</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Getting Here</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Guest Services</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Park Maps</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Accessibility</Link>
                    </div>
                </div>
                <div className="col-span-1">
                    <h3 className="font-headline text-lg font-semibold mb-2">Helpful Tips</h3>
                     <div className="flex flex-col gap-1">
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">FAQs</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Health & Safety</Link>
                        <Link href="#" className="text-muted-foreground hover:text-primary text-sm py-1">Annual Pass</Link>
                    </div>
                </div>
                 <div className="col-span-1 bg-muted rounded-md p-4 flex flex-col items-center text-center justify-center">
                    <h4 className="font-headline font-semibold mb-2">Download Our App</h4>
                    <p className="text-xs text-muted-foreground mb-3">Get the most out of your visit with our official mobile app.</p>
                    <div className="flex gap-2">
                        <Image src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/app-logos/google-play-logo.svg" alt="Google Play" width={100} height={30}/>
                        <Image src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/app-logos/apple-store-logo.svg" alt="App Store" width={100} height={30}/>
                    </div>
                </div>
            </div>
          </NavigationMenuContent>
        </NavigationMenuItem>

      </NavigationMenuList>
    </NavigationMenu>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a"> & { image?: string; aiHint?: string }
>(({ className, title, children, image, aiHint, ...props }, ref) => {
  return (
    <div>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "block select-none space-y-2 rounded-md leading-none no-underline outline-none transition-colors hover:bg-accent hover:text-accent-foreground focus:bg-accent focus:text-accent-foreground group",
            className
          )}
          {...props}
        >
            {image && (
                <div className="relative aspect-video w-full overflow-hidden rounded-md">
                    <Image src={image} alt={title!} fill className="object-cover transition-transform duration-300 group-hover:scale-105" data-ai-hint={aiHint} />
                </div>
            )}
            <div className="p-2">
                <div className="text-sm font-medium leading-none">{title}</div>
                <p className="line-clamp-2 text-sm leading-snug text-muted-foreground">
                    {children}
                </p>
            </div>
        </a>
      </NavigationMenuLink>
    </div>
  )
})
ListItem.displayName = "ListItem"
