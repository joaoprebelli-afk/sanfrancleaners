import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import QuoteForm from "@/components/site/QuoteForm";
import { Crumbs } from "@/components/site/PageHero";
import { AreaList } from "@/components/site/Blocks";
import { cleaningBusiness, crumbs } from "@/components/site/schema";
import { EAST_BAY_CITIES, PENINSULA_CITIES, SF_NEIGHBORHOODS } from "@/lib/site";

const Areas = () => (
  <Layout action="/house-cleaning#price" actionLabel="See my price">
    <Seo
      title="House Cleaning Areas: San Francisco, Peninsula, East Bay | SanFranCleaners"
      description="House cleaning by neighborhood in San Francisco, plus the Peninsula from Daly City to Palo Alto and the East Bay, with what we look for in each place."
      path="/areas"
      schema={[cleaningBusiness, crumbs([["Areas", "/areas"]])]}
    />
    <section className="bg-sun pb-14 pt-4 sm:pb-20 sm:pt-7">
      <div className="wrap">
        <Crumbs items={[]} here="Areas" />
        <h1 className="display mt-4 max-w-[17ch] text-[42px] text-slate sm:mt-6 sm:text-[76px]">Where we clean, block by block</h1>
        <p className="mt-5 max-w-[56ch] text-[19px] leading-relaxed text-slate sm:text-[21px]">
          A house in the Sunset and an apartment on Nob Hill don't get dirty in the same places. Each page covers the homes in that area and how we get in and park.
        </p>
        <div className="mt-10">
          <AreaList />
        </div>
      </div>
    </section>
    <section className="band">
      <div className="wrap grid gap-10 md:grid-cols-3 lg:gap-14">
        <div>
          <h2 className="h3">The rest of San Francisco</h2>
          <p className="prose-copy mt-3">We also work in {SF_NEIGHBORHOODS.join(", ")} and the rest of the city.</p>
        </div>
        <div>
          <h2 className="h3">The Peninsula</h2>
          <p className="prose-copy mt-3">
            {PENINSULA_CITIES.join(", ")}.
          </p>
        </div>
        <div>
          <h2 className="h3">The East Bay</h2>
          <p className="prose-copy mt-3">
            {EAST_BAY_CITIES.join(", ")} and nearby. Somewhere else in the Bay Area? Send your ZIP and we'll tell you if we can take it.
          </p>
        </div>
      </div>
    </section>
    <QuoteForm />
  </Layout>
);

export default Areas;
