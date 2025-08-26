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
    <footer className="bg-muted text-muted-foreground">
      <div className="container mx-auto px-4 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
             <Image 
                src="https://www.dubaiparksandresorts.com/sites/default/files/2024-02/dubaipark_0.svg"
                width={200}
                height={50}
                alt="Dubai Parks and Resorts Logo"
                className="mb-4 filter-black-to-gray"
             />
            <p className="text-sm">
                Middle East's Largest Integrated Theme Park Destination.
            </p>
             <div className="flex space-x-4 mt-6">
              {socialIcons.map((social, index) => (
                <a key={index} href={social.href} className="text-muted-foreground hover:text-primary">
                  <social.icon className="w-6 h-6" />
                </a>
              ))}
            </div>
          </div>
          {footerLinks.map((section) => (
            <div key={section.title}>
              <h3 className="font-headline font-semibold text-foreground mb-4">{section.title}</h3>
              <ul className="space-y-2">
                {section.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm hover:text-primary hover:underline">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-8" />
        <div className="flex flex-col md:flex-row justify-between items-center text-sm">
          <p>&copy; {new Date().getFullYear()} Dubai Parks and Resorts. All Rights Reserved.</p>
          <div className="flex items-center space-x-4 mt-4 md:mt-0">
             <p>Official Partners:</p>
             <Image src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/partners/emirates-nbd.svg" alt="Emirates NBD" width={80} height={20} />
             <Image src="https://www.dubaiparksandresorts.com/en/-/media/project/dpr/dpr/home/partners/mastercard-logo.svg" alt="Mastercard" width={40} height={20} />
          </div>
        </div>
      </div>
      <style jsx>{`
        .filter-black-to-gray {
            filter: brightness(0.4) grayscale(1);
        }
      `}</style>
    </footer>
  );
}
