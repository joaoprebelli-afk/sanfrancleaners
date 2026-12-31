import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { AreaList } from "@/components/site/Blocks";
import { crumbs, service } from "@/components/site/schema";
import type { Area } from "@/content/areas";
import { PRICING } from "@/lib/estimate";

const AreaPage = ({ a }: { a: Area }) => {
  const path = `/areas/${a.slug}`;
  return (
    <Layout action="/house-cleaning#price" actionLabel="See my price">
      <Seo
        title={a.title}
        description={a.description}
        path={path}
        schema={[
          service(`House cleaning in ${a.name}`, a.description, path, [a.name]),
          faqSchema(a.faq),
          crumbs([
            ["Areas", "/areas"],
            [a.name, path],
          ]),
        ]}
      />
      <PageHero
        tone="sun"
        art={a.art}
        crumbs={[{ to: "/areas", label: "Areas" }]}
        here={a.name}
        title={`Cleaning in ${a.name}`}
        lead={a.lead}
      >
        <Link to="/house-cleaning#price" className="btn-signal">
          See my price
        </Link>
        <a href="#quote" className="btn-ghost">
          Ask for a quote
        </a>
      </PageHero>

      <section className="band">
        <div className="wrap grid gap-5 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <h2 className="h2">{a.homes.h}</h2>
          <div>
            <div className="space-y-4 text-[18px] leading-relaxed text-concrete sm:text-[20px]">
              {a.homes.p.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link to="/house-cleaning" className="textlink mt-5 inline-block py-1.5 text-[18px]">
              What a standard clean covers, from ${PRICING.cleaning.base.studio}
            </Link>
          </div>
        </div>
      </section>

      <section className="band bg-fog">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="h2">Where we spend extra time</h2>
            <dl className="mt-6 border-t border-slate/15">
              {a.focus.map((f) => (
                <div key={f.t} className="border-b border-slate/15 py-4">
                  <dt className="heading text-[22px] text-slate">{f.t}</dt>
                  <dd className="mt-0.5 text-[17px] text-concrete">{f.d}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2 className="h3">Getting in and parking</h2>
            <p className="prose-copy mt-3">{a.access}</p>
            <h2 className="h3 mt-9">Streets we cover here</h2>
            <p className="prose-copy mt-3">{a.streets.join(", ")} and the blocks around them.</p>
          </div>
        </div>
      </section>

      <Faq items={a.faq} title="Good to know" />

      <section className="band">
        <div className="wrap">
          <h2 className="h2">Nearby</h2>
          <div className="mt-6">
            <AreaList only={a.near} />
          </div>
        </div>
      </section>
      <QuoteForm area={a.name}  />
    </Layout>
  );
};

export default AreaPage;
