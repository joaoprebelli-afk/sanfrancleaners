import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import QuoteForm from "@/components/site/QuoteForm";
import { Crumbs } from "@/components/site/SceneHero";
import { AreaGrid } from "@/components/site/Blocks";
import { cleaningBusiness, crumbs } from "@/components/site/schema";
import { PENINSULA_CITIES, SF_NEIGHBORHOODS } from "@/lib/site";

const Areas = () => (
  <Layout action="#quote">
    <Seo
      title="Cleaning by Neighborhood: San Francisco & Peninsula | SanFranCleaners"
      description="Office and house cleaning by neighborhood: Marina, Noe Valley, Nob Hill, Sunset, Mission, SoMa, Daly City and South San Francisco, with what we look for in each one."
      path="/areas"
      schema={[cleaningBusiness, crumbs([["Areas", "/areas"]])]}
    />
    <section className="pb-14 pt-5 sm:pb-20 sm:pt-8">
      <div className="wrap">
        <Crumbs items={[]} here="Areas" />
        <h1 className="display mt-4 max-w-[17ch] text-[42px] text-slate sm:mt-6 sm:text-[64px]">Where we clean, block by block</h1>
        <p className="prose-copy mt-4 sm:text-[20px]">
          A house in the Sunset and an apartment on Nob Hill don't get dirty in the same places. Each page covers the homes, the offices and the access in that area.
        </p>
        <div className="mt-10">
          <AreaGrid />
        </div>
      </div>
    </section>
    <section className="band bg-fog">
      <div className="wrap grid gap-10 md:grid-cols-2 lg:gap-16">
        <div>
          <h2 className="h3">The rest of San Francisco</h2>
          <p className="prose-copy mt-3">We also work in {SF_NEIGHBORHOODS.join(", ")} and the rest of the city.</p>
        </div>
        <div>
          <h2 className="h3">The Peninsula and the Bay</h2>
          <p className="prose-copy mt-3">
            {PENINSULA_CITIES.join(", ")}. House cleaning covers the whole Bay Area. For an office farther out, ask and we'll tell you if we can take it.
          </p>
        </div>
      </div>
    </section>
    <QuoteForm />
  </Layout>
);

export default Areas;
