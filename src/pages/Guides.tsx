import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import { Crumbs } from "@/components/site/SceneHero";
import { GuideList } from "@/components/site/Blocks";
import { crumbs } from "@/components/site/schema";

const Guides = () => (
  <Layout action="/quote">
    <Seo
      title="Cleaning Guides for San Francisco Offices and Homes | SanFranCleaners"
      description="Short guides that answer the questions people ask before hiring a cleaner: how often, what it costs, what's on the list and what happens with a deposit."
      path="/guides"
      schema={[crumbs([["Guides", "/guides"]])]}
    />
    <section className="pb-20 pt-5 sm:pb-28 sm:pt-8">
      <div className="wrap max-w-[980px]">
        <Crumbs items={[]} here="Guides" />
        <h1 className="display mt-4 max-w-[16ch] text-[42px] text-slate sm:mt-6 sm:text-[64px]">Answers before you hire a cleaner</h1>
        <p className="prose-copy mb-9 mt-4 sm:text-[20px]">Short, practical and free to use even if you never call us.</p>
        <GuideList />
      </div>
    </section>
  </Layout>
);

export default Guides;
