import { AccordionItem } from "@/components/ui/accordion";
import type { Resource } from "@/lib/types";

export function FAQAccordion({ faq }: { faq: Resource["faq"] }) {
  if (faq.length === 0) {
    return null;
  }

  return (
    <section>
      <h2 className="text-2xl font-semibold tracking-tight">FAQ</h2>
      <div className="mt-3 rounded-lg border border-border bg-card px-4">
        {faq.map((item) => (
          <AccordionItem key={item.question} title={item.question}>
            {item.answer}
          </AccordionItem>
        ))}
      </div>
    </section>
  );
}
