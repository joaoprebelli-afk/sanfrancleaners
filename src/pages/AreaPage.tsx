import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import SceneHero from "@/components/site/SceneHero";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { AreaGrid } from "@/components/site/Blocks";
import { crumbs, service } from "@/components/site/schema";
import { AREA_SCENES } from "@/components/street/scenes";
import type { Area } from "@/content/areas";
import { PRICING } from "@/lib/estimate";

const AreaPage = ({ a }: { a: Area }) => {
  const path = `/areas/${a.slug}`;
  return (
    <Layout action="#quote">
      <Seo
        title={a.title}
        description={a.description}
        path={path}
        schema={[
          service(`Office and house cleaning in ${a.name}`, a.description, path, [a.name]),
          faqSchema(a.faq),
          crumbs([
            ["Areas", "/areas"],
            [a.name, path],
          ]),
        ]}
      />
      <SceneHero
        scene={AREA_SCENES[a.slug]}
        label={`Drawing of typical buildings in ${a.name}`}
        crumbs={[{ to: "/areas", label: "Areas" }]}
        here={a.name}
        title={`Cleaning in ${a.name}`}
        lead={a.lead}
      >
        <Link to="/house-cleaning#price" className="btn-signal">
          House price
        </Link>
        <a href="#quote" className="btn-ghost ring-slate/30">
          Office quote
        </a>
      </SceneHero>

      <section className="band">
        <div className="wrap grid gap-14 lg:grid-cols-2 lg:gap-16">
          {[
            { k: "Homes", ...a.homes, to: "/house-cleaning", cta: `House cleaning, from $${PRICING.cleaning.base.studio}` },
            { k: "Offices", ...a.offices, to: "/office-cleaning", cta: "How office cleaning works" },
          ].map((s) => (
            <div key={s.k}>
              <h2 className="heading text-[30px] text-slate sm:text-[38px]">{s.h}</h2>
              <div className="mt-5 space-y-4 text-[18px] leading-relaxed text-concrete">
                {s.p.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <Link to={s.to} className="textlink mt-5 inline-block py-1.5 text-[18px]">
                {s.cta}
              </Link>
            </div>
          ))}
        </div>
      </section>

      <section className="band bg-fog">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="h2">Where we spend extra time</h2>
            <dl className="mt-6 border-t border-slate/15">
              {a.focus.map((f) => (
                <div key={f.t} className="border-b border-slate/15 py-4">
                  <dt className="text-[20px] font-semibold text-slate">{f.t}</dt>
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

      <section className="pb-16 sm:pb-24">
        <div className="wrap">
          <h2 className="h3">Nearby</h2>
          <div className="mt-6">
            <AreaGrid only={a.near} />
          </div>
        </div>
      </section>
      <QuoteForm area={a.name} title={`Office in ${a.name}?`} />
    </Layout>
  );
};

export default AreaPage;
