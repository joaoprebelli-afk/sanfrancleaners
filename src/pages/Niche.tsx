import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import SceneHero from "@/components/site/SceneHero";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { Dots } from "@/components/site/Blocks";
import { crumbs, service } from "@/components/site/schema";
import { SERVICE_SCENES } from "@/components/street/scenes";
import { NICHES, type Niche as NicheData } from "@/content/services";
import { smsHref } from "@/lib/site";

const Niche = ({ n }: { n: NicheData }) => (
  <Layout action="#quote">
    <Seo
      title={n.title}
      description={n.description}
      path={n.path}
      schema={[
        service(n.h1, n.description, n.path),
        faqSchema(n.faq),
        crumbs([
          ["Office cleaning", "/office-cleaning"],
          [n.nav, n.path],
        ]),
      ]}
    />
    <SceneHero
      night
      scene={SERVICE_SCENES[n.scene]}
      label={`${n.nav} on a San Francisco street at night, lit from inside`}
      crumbs={[{ to: "/office-cleaning", label: "Office cleaning" }]}
      here={n.nav}
      title={n.h1}
      lead={n.lead}
    >
      <a href="#quote" className="btn-signal">
        Request a walkthrough
      </a>
      <a href={smsHref(`Hi! I'd like a cleaning quote (${n.nav.toLowerCase()}).`)} className="btn-light max-sm:hidden">
        Text John
      </a>
    </SceneHero>

    <section className="band">
      <div className="wrap grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <h2 className="h2 max-w-[17ch]">{n.why.h}</h2>
        <div className="space-y-4 text-[18px] leading-relaxed text-concrete sm:text-[20px]">
          {n.why.p.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>

    <section className="band bg-fog">
      <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
        <div>
          <h2 className="h2">What we clean</h2>
          <div className="mt-6">
            <Dots items={n.does} />
          </div>
        </div>
        <div>
          <h2 className="h2">{n.doesnt.h}</h2>
          <div className="mt-6">
            <Dots items={n.doesnt.items} tone="muted" />
          </div>
        </div>
      </div>
    </section>

    <section className="band">
      <div className="wrap grid gap-6 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <h2 className="h2 max-w-[17ch]">{n.rhythm.h}</h2>
        <div className="space-y-4 text-[18px] leading-relaxed text-concrete">
          {n.rhythm.p.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p>
            <Link to="/guides/how-often-to-clean-an-office" className="textlink">
              Check how often you need it
            </Link>
          </p>
        </div>
      </div>
    </section>

    <Faq items={n.faq} title="Good to know" />

    <section className="pb-14 sm:pb-20">
      <div className="wrap flex flex-wrap items-baseline gap-x-7 gap-y-2 text-[18px]">
        <span className="text-concrete">We also clean</span>
        {NICHES.filter((x) => x.path !== n.path).map((x) => (
          <Link key={x.path} to={x.path} className="textlink py-1.5">
            {x.nav}
          </Link>
        ))}
        <Link to="/office-cleaning" className="textlink py-1.5">
          Offices
        </Link>
      </div>
    </section>
    <QuoteForm kind={n.kind} />
  </Layout>
);

export default Niche;
