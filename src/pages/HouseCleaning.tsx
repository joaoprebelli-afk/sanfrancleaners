import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Estimator from "@/components/site/Estimator";
import Faq, { faqSchema } from "@/components/site/Faq";
import { AreaList, StepList } from "@/components/site/Blocks";
import { cleaningBusiness, crumbs, service } from "@/components/site/schema";
import { HOUSE_FAQ } from "@/content/services";
import { PRICING } from "@/lib/estimate";
import { smsHref } from "@/lib/site";

const C = PRICING.cleaning;
const DESC = `House cleaning in San Francisco, the Peninsula and the East Bay from $${C.base.studio}. Standard, deep and move-out cleans with bathrooms included. Weekly visits save ${C.frequency.weekly * 100}%. See your price online.`;

const ROOMS = [
  { t: "Kitchen", d: "Counters, sink, stovetop, outside of appliances and cabinets, microwave inside and out, floor." },
  { t: "Bathrooms", d: "Toilet, shower or tub, sink, mirror, tile you can reach, floor. Always included in the price." },
  { t: "Bedrooms", d: "Surfaces dusted, mirrors, floors and under the bed where a mop fits. Beds made if you leave sheets out." },
  { t: "Living areas and stairs", d: "Shelves, tables, sills, TV stand, floors, rugs vacuumed, handrails and switches wiped." },
];

const HouseCleaning = () => (
  <Layout>
    <Seo
      title={`House Cleaning in San Francisco, from $${C.base.studio} | SanFranCleaners`}
      description={DESC}
      path="/house-cleaning"
      schema={[
        cleaningBusiness,
        service("House cleaning", DESC, "/house-cleaning", ["San Francisco", "San Francisco Peninsula", "East Bay"], C.base.studio),
        faqSchema(HOUSE_FAQ),
        crumbs([["House cleaning", "/house-cleaning"]]),
      ]}
    />
    <PageHero
      tone="soap"
      art="spray"
      next="text-fog"
      here="House cleaning"
      title="House cleaning in San Francisco"
      lead={`Pick your home size and see the price, from $${C.base.studio} with the bathroom included. Weekly, every two weeks or just once.`}
    >
      <a href="#price" className="btn-signal">
        See my price
      </a>
      <a href={smsHref("Hi! I'd like a house cleaning price.")} className="btn-ghost">
        Text us
      </a>
    </PageHero>
    <Estimator title="Your house cleaning price" initialMode="cleaning" lockMode intro="Per visit, anywhere in the Bay Area." />

    <section className="band">
      <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1fr] lg:gap-16">
        <div>
          <h2 className="h2">What a standard clean covers</h2>
          <p className="prose-copy mt-4">Tell us in the note what matters most to you. We start there.</p>
        </div>
        <dl className="border-t border-line">
          {ROOMS.map((r) => (
            <div key={r.t} className="grid gap-1 border-b border-line py-5 sm:grid-cols-[190px_1fr] sm:gap-6">
              <dt className="heading text-[22px] text-slate">{r.t}</dt>
              <dd className="text-[17px] leading-relaxed text-concrete">{r.d}</dd>
            </div>
          ))}
        </dl>
      </div>
      <div className="wrap mt-10 flex flex-wrap items-baseline gap-x-7 gap-y-2 text-[18px]">
        <span className="text-concrete">Need more than that?</span>
        <Link to="/deep-cleaning" className="textlink py-1.5">
          Deep cleaning
        </Link>
        <Link to="/move-out-cleaning" className="textlink py-1.5">
          Move-out cleaning
        </Link>
      </div>
    </section>

    <StepList title="From price to clean" />

    <section className="band bg-sun">
      <div className="wrap">
        <h2 className="h2">Find your neighborhood</h2>
        <p className="mt-4 max-w-[62ch] text-[18px] leading-relaxed text-slate">We clean in San Francisco, the Peninsula and the East Bay. Here is what we look for in each neighborhood.</p>
        <div className="mt-9">
          <AreaList />
        </div>
      </div>
    </section>
    <Faq items={HOUSE_FAQ} title="House cleaning questions" />
  </Layout>
);

export default HouseCleaning;
