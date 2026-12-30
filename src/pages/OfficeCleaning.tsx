import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import PageHero from "@/components/site/PageHero";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { AreaList, GuideList, PlanTable, StepList } from "@/components/site/Blocks";
import { cleaningBusiness, crumbs, service } from "@/components/site/schema";
import { Art } from "@/components/art/Art";
import { GUIDES } from "@/content/guides";
import { NICHES, OFFICE_FAQ } from "@/content/services";
import { smsHref } from "@/lib/site";

const DESC =
  "Small office cleaning in San Francisco, Daly City and South San Francisco, once or twice a week after hours. See the task list, book a 10-minute walkthrough and get a flat price per visit.";

const OfficeCleaning = () => (
  <Layout action="#quote">
    <Seo
      title="Office Cleaning in San Francisco, 1x or 2x a Week | SanFranCleaners"
      description={DESC}
      path="/office-cleaning"
      schema={[cleaningBusiness, service("Office cleaning", DESC, "/office-cleaning"), faqSchema(OFFICE_FAQ), crumbs([["Office cleaning", "/office-cleaning"]])]}
    />
    <PageHero
      tone="ink"
      art="bucket"
      here="Office cleaning"
      title="Office cleaning in San Francisco"
      lead="For small offices that need one or two good cleans a week. We come after you close, and you pay one flat price per visit."
    >
      <a href="#quote" className="btn-sun">
        Request a walkthrough
      </a>
      <a href={smsHref("Hi! I'd like a quote for cleaning our office.")} className="btn-light max-sm:hidden">
        Text John
      </a>
    </PageHero>

    <section className="band">
      <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
        <div>
          <h2 className="h2">What we do on each visit</h2>
          <p className="prose-copy mt-4 sm:text-[18px]">
            Most small offices need the same eight or nine things done well. The second visit in a week mainly keeps bathrooms, kitchen and floors from slipping, so we use it to rotate the detail work.
          </p>
          <p className="prose-copy mt-4 sm:text-[18px]">
            Your final list is agreed at the walkthrough. If there's a room we shouldn't enter or a desk nobody may touch, it goes on the list too.
          </p>
        </div>
        <PlanTable />
      </div>
    </section>

    <section className="band bg-fog">
      <div className="wrap">
        <h2 className="h2 max-w-[20ch]">Some spaces need their own plan</h2>
        <div className="mt-9 grid gap-x-6 gap-y-10 md:grid-cols-3">
          {NICHES.map((n) => (
            <Link key={n.path} to={n.path} className="group block">
              <span className="flex h-[230px] items-end rounded-[16px] bg-slate px-6 pt-6">
                <Art name={n.art} className="h-full w-full" />
              </span>
              <span className="mt-4 block heading text-[26px] text-slate group-hover:underline group-hover:decoration-2 group-hover:underline-offset-4">
                {n.nav}
              </span>
              <span className="mt-1 block text-[17px] leading-snug text-concrete">{n.lead}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>

    <StepList kind="office" title="From first call to first clean" />

    <section className="band bg-sun">
      <div className="wrap">
        <h2 className="h2">Where we clean offices</h2>
        <div className="mt-9">
          <AreaList />
        </div>
      </div>
    </section>

    <section className="band">
      <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1fr] lg:gap-16">
        <h2 className="h2">Work out what you need first</h2>
        <GuideList items={GUIDES.slice(0, 2)} />
      </div>
    </section>

    <Faq items={OFFICE_FAQ} title="Office cleaning questions" />
    <QuoteForm />
  </Layout>
);

export default OfficeCleaning;
