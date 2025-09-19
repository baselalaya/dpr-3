
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

const faqs = [
  {
    question: "What are the park opening hours?",
    answer: "Our park opening hours vary by season and day of the week. Please check the specific park's page for the most up-to-date information before your visit.",
  },
  {
    question: "Can I buy tickets at the gate?",
    answer: "Yes, you can purchase tickets at the park entrance. However, we highly recommend booking online in advance to guarantee entry and benefit from online-exclusive offers.",
  },
  {
    question: "Is there parking available?",
    answer: "Yes, ample parking is available for all our guests. There is a standard parking fee. Valet parking is also available for an additional charge.",
  },
  {
    question: "Are there any height restrictions for the rides?",
    answer: "Yes, for safety reasons, many of our rides have height and age restrictions. You can find this information on the individual attraction pages on our website and on signs at the ride entrances.",
  },
  {
    question: "Can I bring my own food and drinks?",
    answer: "Outside food and beverages are not permitted inside the parks, with the exception of baby food and small snacks for children. We offer a wide variety of dining options to suit all tastes and budgets.",
  },
];


export default function FaqSection() {
  return (
    <section>
      <div className="text-center mb-12">
        <h2 className="text-3xl md:text-4xl font-headline font-bold">Frequently Asked Questions</h2>
        <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
          Have questions? We have answers. Find what you're looking for below.
        </p>
      </div>

      <div className="max-w-3xl mx-auto">
        <div className="relative mb-8">
            <Input placeholder="Search for a question..." className="pl-10 h-12 text-base bg-white border-gray-200"/>
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground"/>
        </div>
        <Accordion type="single" collapsible className="w-full">
          {faqs.map((faq, index) => (
            <AccordionItem value={`item-${index}`} key={index} className="border-b-gray-200">
              <AccordionTrigger className="text-left font-semibold text-lg hover:no-underline text-foreground">
                {faq.question}
              </AccordionTrigger>
              <AccordionContent className="text-base text-muted-foreground">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
