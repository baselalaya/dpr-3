
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function NewsletterSignup() {
  return (
    <section className="bg-[linear-gradient(to_right,#f18a09,#ef7d0a,#dd0c15,#e00071,#e00071)] rounded-lg p-8 md:p-12 lg:p-16">
      <div className="max-w-3xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-headline font-bold text-white">Get The Latest News & Offers</h2>
        <p className="mt-4 text-white/80">
          Subscribe to our newsletter and be the first to know about exclusive deals, upcoming events, and new attractions.
        </p>
        <form className="mt-8 flex flex-col gap-4 max-w-lg mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
             <Input type="text" placeholder="First Name" className="h-12 text-base bg-white/90 border-transparent focus:bg-white"/>
             <Input type="text" placeholder="Last Name" className="h-12 text-base bg-white/90 border-transparent focus:bg-white"/>
          </div>
          <Input type="email" placeholder="Enter your email address" className="h-12 text-base bg-white/90 border-transparent focus:bg-white"/>
          <Button type="submit" size="lg" className="h-12 bg-primary hover:bg-primary/90 text-primary-foreground">Subscribe</Button>
        </form>
         <p className="text-xs text-white/80 mt-4">
          By signing up you agree to our <a href="#" className="underline">Terms & Conditions</a> and <a href="#" className="underline">Privacy Policy</a>.
        </p>
      </div>
    </section>
  );
}
