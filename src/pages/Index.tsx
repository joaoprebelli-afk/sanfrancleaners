import { useState } from "react";
import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import Segmented from "@/components/site/Segmented";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { AreaGrid, GuideList, PlanTable, PriceTable, StepList } from "@/components/site/Blocks";
import { cleaningBusiness } from "@/components/site/schema";
import Street, { SKY } from "@/components/street/Street";
import { HOME_SCENE } from "@/components/street/scenes";
import { HOME_PAGE_FAQ, NICHES } from "@/content/services";
import { PRICING } from "@/lib/estimate";

type Who = "office" | "home";

const Hero = ({ who, setWho }: { who: Who; setWho: (w: Who) => void }) => {
  const night = who === "office";
  return (
    <section className={night ? "text-white" : "text-slate"} style={{ background: `linear-gradient(${SKY[night ? "night" : "day"].join(",")})` }}>
      <div className="wrap pb-6 pt-8 sm:pb-8 sm:pt-14">
        <h1 className="display max-w-[14ch] text-[45px] min-[400px]:text-[50px] sm:text-[76px]">Office and house cleaning in San Francisco</h1>
        <div className="mt-6 max-w-[330px] sm:mt-8">
          <div className={night ? "rounded-[12px] bg-white/15" : ""}>
            <Segmented<Who>
              label="What do you need cleaned?"
              value={who}
              onChange={setWho}
              onDark={night}
              options={[
                { value: "office", label: "My office" },
                { value: "home", label: "My home" },
              ]}
            />
          </div>
        </div>
        <p
          className={`mt-5 min-h-[88px] max-w-[42ch] text-[18px] leading-relaxed sm:min-h-[66px] sm:text-[21px] ${night ? "text-white/85" : "text-slate/80"}`}
          aria-live="polite"
        >
          {night
            ? "Small offices, studios and practices, once or twice a week, after you close. You get one flat price per visit."
            : `Weekly, every two weeks or just once. See your price here, from $${PRICING.cleaning.base.studio} with the bathroom included.`}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          {night ? (
            <>
              <a href="#quote" className="btn-signal">
                Get an office quote
              </a>
              <Link to="/office-cleaning" className="btn-light max-sm:hidden">
                See what's included
              </Link>
            </>
          ) : (
            <>
              <Link to="/house-cleaning#price" className="btn-signal">
                See my price
              </Link>
              <Link to="/house-cleaning" className="btn-ghost ring-slate/30 max-sm:hidden">
                See what's included
              </Link>
            </>
          )}
        </div>
      </div>
      <div className="h-[270px] sm:h-[340px] lg:h-[430px]">
        <Street
          key={who}
          className="scene-fade"
          scene={HOME_SCENE}
          night={night}
          label={
            night
              ? "A San Francisco block at night with the storefront offices lit and a mop bucket in each one"
              : "The same San Francisco block in daylight"
          }
        />
      </div>
    </section>
  );
};

const Index = () => {
  const [who, setWho] = useState<Who>("office");
  const home = who === "home";
  return (
    <Layout action={home ? "/house-cleaning#price" : "#quote"} actionLabel={home ? "See my price" : "Get a quote"}>
      <Seo
        title="Office & House Cleaning in San Francisco | SanFranCleaners"
        description={`Office cleaning once or twice a week and house cleaning from $${PRICING.cleaning.base.studio} in San Francisco, Daly City and South San Francisco. Flat office price after a 10-minute walkthrough, house prices online.`}
        path="/"
        schema={[cleaningBusiness, faqSchema(HOME_PAGE_FAQ)]}
      />
      <Hero who={who} setWho={setWho} />

      <section className="band">
        <div className="wrap grid gap-10 lg:grid-cols-[0.8fr_1fr] lg:gap-16">
          <div>
            <h2 className="h2">For offices: a plan you can read in a minute</h2>
            <p className="prose-copy mt-4 sm:text-[18px]">
              This is a typical week for a small office. John adjusts it to your space at the walkthrough, and the list goes in writing with the
              price.
            </p>
            <p className="mt-7 text-[16px] font-semibold text-slate">We also have a plan for</p>
            <ul className="mt-2">
              {NICHES.map((n) => (
                <li key={n.path}>
                  <Link to={n.path} className="textlink inline-block py-2 text-[19px]">
                    {n.nav}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <PlanTable />
        </div>
      </section>

      <section className="band bg-fog">
        <div className="wrap grid items-start gap-10 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div className="lg:order-2">
            <h2 className="h2">For homes: the price is right here</h2>
            <p className="prose-copy mt-4 sm:text-[18px]">
              Estimates for one visit, bathrooms included. Every two weeks takes {PRICING.cleaning.frequency.biweekly * 100}% off, weekly takes{" "}
              {PRICING.cleaning.frequency.weekly * 100}% off. We confirm the final price by text or email before you book.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4">
              <Link to="/house-cleaning#price" className="btn-signal">
                Calculate my price
              </Link>
              <span className="flex gap-x-6">
                <Link to="/deep-cleaning" className="textlink py-2">
                  Deep
                </Link>
                <Link to="/move-out-cleaning" className="textlink py-2">
                  Move-out
                </Link>
              </span>
            </div>
          </div>
          <PriceTable />
        </div>
      </section>

      <StepList kind="office" title="How an office gets started" />

      <section className="band pt-0 sm:pt-0">
        <div className="wrap">
          <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-3">
            <h2 className="h2 max-w-[20ch]">Every neighborhood gets dirty its own way</h2>
            <Link to="/areas" className="textlink py-2">
              All areas
            </Link>
          </div>
          <p className="prose-copy mt-4 sm:text-[18px]">
            Fog in the Sunset, salt in the Marina, stairs in Noe Valley. Pick yours to see what we look for.
          </p>
          <div className="mt-9">
            <AreaGrid />
          </div>
        </div>
      </section>

      <section className="band bg-fog">
        <div className="wrap grid gap-8 lg:grid-cols-[0.6fr_1fr] lg:gap-16">
          <h2 className="h2">Before you hire anyone</h2>
          <GuideList />
        </div>
      </section>

      <Faq items={HOME_PAGE_FAQ} />
      <QuoteForm />
    </Layout>
  );
};

export default Index;
