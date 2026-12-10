import { FaqAccordion } from "@/components/faq-accordion";
import type { FaqItem } from "@/shared/content";

type FaqSectionProps = {
  id?: string;
  title?: string;
  kicker?: string;
  intro?: string;
  items: FaqItem[];
  cta?: { label: string; href: string };
  variant: "showcase" | "compact";
};

export function FaqSection({
  id,
  title = "Common questions",
  kicker = "Questions",
  intro,
  items,
  cta,
  variant,
}: FaqSectionProps) {
  const titleId = id ? `${id}-title` : "faq-section-title";

  return (
    <section className="section-spacious faq-luxury-section" id={id} aria-labelledby={titleId}>
      <p className="kicker">{kicker}</p>
      <h2 id={titleId}>{title}</h2>
      <FaqAccordion intro={intro} items={items} cta={cta} variant={variant} />
    </section>
  );
}