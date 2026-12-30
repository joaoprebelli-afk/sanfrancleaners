export type QA = { q: string; a: string };

export const faqSchema = (items: QA[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: items.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});

/** Every answer in the open: nothing to tap, and all of it is in the HTML. */
const Faq = ({ items, title = "Asked before every first visit" }: { items: QA[]; title?: string }) => (
  <section className="band bg-soap" id="faq">
    <div className="wrap">
      <h2 className="h2 max-w-[18ch]">{title}</h2>
      <dl className="mt-8 gap-x-14 sm:mt-11 md:columns-2">
        {items.map((f) => (
          <div key={f.q} className="mb-8 break-inside-avoid sm:mb-10">
            <dt className="heading text-[22px] text-slate sm:text-[25px]">{f.q}</dt>
            <dd className="mt-2 max-w-[58ch] text-[17px] leading-relaxed text-slate/90">{f.a}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default Faq;
