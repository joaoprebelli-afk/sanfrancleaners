import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import { Crumbs } from "@/components/site/PageHero";
import { Foam } from "@/components/art/Art";
import { GuideList } from "@/components/site/Blocks";
import { faqSchema, type QA } from "@/components/site/Faq";
import { article, crumbs } from "@/components/site/schema";
import { GUIDES, guide } from "@/content/guides";

type Props = { path: string; answer: React.ReactNode; faq?: QA[]; action?: string; children: React.ReactNode };

/** Guide layout: the answer first, then the detail. */
const GuideShell = ({ path, answer, faq, action = "/quote", children }: Props) => {
  const g = guide(path);
  return (
    <Layout action={action} actionLabel={action.endsWith("#price") ? "See my price" : undefined}>
      <Seo
        title={g.title}
        description={g.description}
        path={path}
        schema={[
          article(g.name, g.description, path),
          crumbs([
            ["Guides", "/guides"],
            [g.name, path],
          ]),
          ...(faq ? [faqSchema(faq)] : []),
        ]}
      />
      <article>
        <header className="bg-soap pt-4 sm:pt-7" style={{ display: "block" }}>
          <div className="wrap max-w-[860px]">
            <Crumbs items={[{ to: "/guides", label: "Guides" }]} here={`${g.minutes} min read`} />
            <h1 className="display mt-4 text-[38px] text-slate sm:mt-6 sm:text-[66px]">{g.name}</h1>
            <div className="mt-5 text-[19px] leading-relaxed text-slate sm:text-[22px]">{answer}</div>
          </div>
          <Foam className="mt-8 text-white sm:mt-11" />
        </header>
        <div className="wrap article max-w-[860px] pb-14 pt-2 sm:pb-20 sm:pt-4">{children}</div>
      </article>
      <section className="no-print pb-16 sm:pb-24">
        <div className="wrap max-w-[860px]">
          <h2 className="h3 mb-5">More guides</h2>
          <GuideList items={GUIDES.filter((x) => x.path !== path)} />
        </div>
      </section>
    </Layout>
  );
};

export default GuideShell;
