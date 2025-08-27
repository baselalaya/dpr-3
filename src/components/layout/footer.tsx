
"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { Twitter, Facebook, Instagram, Youtube } from "lucide-react";
import Image from "next/image";

const footerLinks = [
  {
    title: "Plan Your Visit",
    links: ["Park Hours & Calendar", "Getting Here", "Guest Services", "Park Maps"],
  },
  {
    title: "About Us",
    links: ["Our Story", "Careers", "Press Center", "Investor Relations"],
  },
  {
    title: "Legal",
    links: ["Privacy Policy", "Terms & Conditions", "Health & Safety", "Cookie Policy"],
  },
];

const socialIcons = [
  { icon: Facebook, href: "#" },
  { icon: Twitter, href: "#" },
  { icon: Instagram, href: "#" },
  { icon: Youtube, href: "#" },
];

export default function Footer() {
  return (
    <footer className="bg-foreground text-background">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-4">
             <Image 
                src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                width={200}
                height={50}
                alt="Dubai Parks and Resorts Logo"
                className="mb-4 filter-white"
             />
            <p className="text-sm text-muted-foreground">
                Middle East's Largest Integrated Theme Park Destination.
            </p>
             <div className="flex space-x-2 mt-6">
              {socialIcons.map((social, index) => (
                <a key={index} href={social.href} className="text-muted-foreground bg-background/10 hover:bg-background/20 p-2 rounded-full transition-colors">
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>
          <div className="lg:col-span-8 grid grid-cols-2 md:grid-cols-3 gap-8">
            {footerLinks.map((section) => (
                <div key={section.title}>
                <h3 className="font-headline font-semibold text-white mb-4">{section.title}</h3>
                <ul className="space-y-3">
                    {section.links.map((link) => (
                    <li key={link}>
                        <a href="#" className="text-sm text-muted-foreground hover:text-white hover:underline">
                        {link}
                        </a>
                    </li>
                    ))}
                </ul>
                </div>
            ))}
          </div>
        </div>
        <Separator className="my-8 bg-background/10" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} Dubai Parks and Resorts. All Rights Reserved.</p>
        </div>
      </div>
      <style jsx>{`
        .filter-white {
            filter: brightness(0) invert(1);
        }
      `}</style>
    </footer>
  );
}
