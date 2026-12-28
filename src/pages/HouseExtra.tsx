import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import SceneHero from "@/components/site/SceneHero";
import Estimator from "@/components/site/Estimator";
import Faq, { faqSchema, type QA } from "@/components/site/Faq";
import { Dots, GuideList } from "@/components/site/Blocks";
import { crumbs, service } from "@/components/site/schema";
import type { Scene } from "@/components/street/Street";
import { SERVICE_SCENES } from "@/components/street/scenes";
import { DEEP_FAQ, MOVEOUT_FAQ } from "@/content/services";
import { guide } from "@/content/guides";
import { estimateCleaning, type CleaningType } from "@/lib/estimate";
import { smsHref } from "@/lib/site";

const from = (type: CleaningType) => estimateCleaning({ size: "studio", type, frequency: "once", oven: false, fridge: false });

type Data = {
  path: string;
  nav: string;
  type: CleaningType;
  scene: Scene;
  title: string;
  description: string;
  h1: string;
  lead: string;
  listTitle: string;
  list: string[];
  sideTitle: string;
  side: string[];
  guidePath: string;
  faq: QA[];
};

const PAGES: Record<"deep" | "moveout", Data> = {
  deep: {
    path: "/deep-cleaning",
    nav: "Deep cleaning",
    type: "deep",
    scene: SERVICE_SCENES.deep,
    title: `Deep Cleaning in San Francisco, from $${from("deep")} | SanFranCleaners`,
    description: `Deep house cleaning in San Francisco from $${from("deep")}: baseboards, door frames, window tracks, built-up grease and soap film. See the price for your home size online.`,
    h1: "Deep cleaning in San Francisco",
    lead: "The baseboards, the door frames, the grease above the stove. Everything a regular visit doesn't have time for.",
    listTitle: "What deep adds to a standard clean",
    list: [
      "Baseboards, door frames and light switches",
      "Window sills and tracks",
      "Grease on the hood, backsplash and cabinet fronts",
      "Soap film and grout lines in the shower",
      "Vents, fan covers and lamp shades you can reach",
      "Behind and under furniture that moves easily",
    ],
    sideTitle: "Start deep, then keep it",
    side: [
      "If nobody has cleaned properly for a few months, a standard visit ends up as half a job. One deep clean resets the home, and the regular visits after it stay short.",
      "Inside the oven and inside the fridge are separate add-ons. Turn them on in the calculator if you want them.",
    ],
    guidePath: "/guides/house-cleaning-prices-san-francisco",
    faq: DEEP_FAQ,
  },
  moveout: {
    path: "/move-out-cleaning",
    nav: "Move-out cleaning",
    type: "moveout",
    scene: SERVICE_SCENES.moveout,
    title: `Move-Out Cleaning in San Francisco, from $${from("moveout")} | SanFranCleaners`,
    description: `Move-out cleaning for San Francisco apartments and houses from $${from("moveout")}: inside cabinets, closets, bathrooms, baseboards and floors, before you hand back the keys.`,
    h1: "Move-out cleaning in San Francisco",
    lead: "An empty place shows everything. We clean it after the movers leave and before you hand back the keys.",
    listTitle: "What we clean in an empty home",
    list: [
      "Inside cabinets, drawers and closets",
      "Kitchen: counters, sink, stove, hood, outside of appliances",
      "Bathrooms top to bottom, fixtures included",
      "Baseboards, doors, frames and switches",
      "Window sills, tracks and inside glass",
      "Every floor, including where the furniture was",
    ],
    sideTitle: "What the law says about cleaning",
    side: [
      "In California a landlord can use the deposit for cleaning only to bring the unit back to how clean it was when you moved in. They have 21 days to send you an itemized list with what's left.",
      "So take dated photos of every room right after the clean. If there's a disagreement later, that's what helps you.",
    ],
    guidePath: "/guides/move-out-cleaning-deposit-california",
    faq: MOVEOUT_FAQ,
  },
};

const HouseExtra = ({ page }: { page: keyof typeof PAGES }) => {
  const d = PAGES[page];
  return (
    <Layout>
      <Seo
        title={d.title}
        description={d.description}
        path={d.path}
        schema={[
          service(d.nav, d.description, d.path, ["San Francisco", "San Francisco Bay Area"], from(d.type)),
          faqSchema(d.faq),
          crumbs([
            ["House cleaning", "/house-cleaning"],
            [d.nav, d.path],
          ]),
        ]}
      />
      <SceneHero
        scene={d.scene}
        label="San Francisco homes in daylight"
        crumbs={[{ to: "/house-cleaning", label: "House cleaning" }]}
        here={d.nav}
        title={d.h1}
        lead={d.lead}
      >
        <a href="#price" className="btn-signal">
          See my price
        </a>
        <a href={smsHref(`Hi! I'd like a price for a ${d.nav.toLowerCase()}.`)} className="btn-ghost ring-slate/30">
          Text us
        </a>
      </SceneHero>
      <section className="band">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_0.8fr] lg:gap-16">
          <div>
            <h2 className="h2">{d.listTitle}</h2>
            <div className="mt-6">
              <Dots items={d.list} />
            </div>
          </div>
          <div>
            <h2 className="h2">{d.sideTitle}</h2>
            <div className="mt-5 space-y-4 text-[18px] leading-relaxed text-concrete">
              {d.side.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <Link to={d.guidePath} className="textlink mt-6 inline-block py-1.5 text-[18px]">
              Read the guide
            </Link>
          </div>
        </div>
      </section>
      <Estimator title={`Your ${d.nav.toLowerCase()} price`} initialMode="cleaning" initialType={d.type} lockMode intro="For one visit, anywhere in the Bay Area." />
      <Faq items={d.faq} title={`${d.nav} questions`} />
      <section className="pb-16 sm:pb-24">
        <div className="wrap">
          <GuideList items={[guide(d.guidePath)]} />
        </div>
      </section>
    </Layout>
  );
};

export default HouseExtra;
