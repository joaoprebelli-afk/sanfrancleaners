import { ChevronDown } from "lucide-react";

export type QA = { q: string; a: string };

export const faqSchema = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Native details/summary so every answer is in the HTML for search engines and works without JavaScript. */
const Faq = ({ items, title = "Questions people ask us" }: { items: QA[]; title?: string }) => (
  <section className="band" id="faq">
    <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1fr] lg:gap-16">
      <h2 className="h2">{title}</h2>
      <div className="border-t border-line">
        {items.map((f) => (
          <details key={f.q} className="group border-b border-line">
            <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-[18px] font-semibold leading-snug text-slate sm:text-[20px] [&::-webkit-details-marker]:hidden">
              {f.q}
              <ChevronDown className="h-6 w-6 flex-shrink-0 text-signal transition-transform group-open:rotate-180" />
            </summary>
            <p className="max-w-[62ch] pb-6 text-[17px] leading-relaxed text-concrete">{f.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);

export default Faq;
