import { faqItems } from "@/lib/data/site-data";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";

export function Faq() {
  return (
    <section className="py-20 bg-white">
      <div className="container-page max-w-3xl">
        <div className="mb-10 text-center">
          <span className="text-primary font-bold text-sm uppercase tracking-wide">Questions fréquentes</span>
          <h2 className="text-3xl md:text-4xl font-black text-secondary mt-2">Tout ce qu'il faut savoir</h2>
        </div>

        <Accordion type="single" collapsible className="w-full">
          {faqItems.map((item, i) => (
            <AccordionItem key={i} value={`item-${i}`}>
              <AccordionTrigger>{item.question}</AccordionTrigger>
              <AccordionContent>{item.answer}</AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
