import { Container } from "@/components/layout/Container";
import { Accordion } from "@/components/ui/Accordion";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { faqs } from "@/data/faqs";

export function FAQSection() {
  return (
    <section className="section-y">
      <Container className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
        <SectionHeader
          eyebrow="FAQ"
          title="Answers before you book"
          description="Common service questions kept in one editable data file for easy updates later."
        />
        <Accordion items={faqs} />
      </Container>
    </section>
  );
}
