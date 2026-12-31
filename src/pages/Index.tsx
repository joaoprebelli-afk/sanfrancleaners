import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import Faq, { faqSchema } from "@/components/site/Faq";
import QuoteForm from "@/components/site/QuoteForm";
import { AreaList, GuideList } from "@/components/site/Blocks";
import { CleanBoard, PriceBoard } from "@/components/site/HomeTools";
import { cleaningBusiness } from "@/components/site/schema";
import { Art, Foam } from "@/components/art/Art";
import { HOME_PAGE_FAQ } from "@/content/services";
import { PRICING, estimateCleaning } from "@/lib/estimate";
import { SITE, smsHref } from "@/lib/site";

const FROM = PRICING.cleaning.base.studio;
const MOVEOUT = estimateCleaning({ size: "studio", type: "moveout", frequency: "once", oven: false, fridge: false });

const Door = ({ to, name, note, className }: { to: string; name: string; note: string; className: string }) => {
  const inner = (
    <>
      <span className="heading block text-[25px] sm:text-[32px]">{name}</span>
      <span className="mt-1 block text-[16px] font-semibold leading-snug sm:text-[18px]">{note}</span>
    </>
  );
  const cls = `block rounded-[14px] p-4 transition-transform active:scale-[0.98] sm:p-6 ${className}`;
  return to.startsWith("#") ? (
    <a href={to} className={cls}>
      {inner}
    </a>
  ) : (
    <Link to={to} className={cls}>
      {inner}
    </Link>
  );
};

const Index = () => (
  <Layout action="#home" actionLabel="See my price">
    <Seo
      title="House Cleaning in San Francisco & the Bay Area | SanFranCleaners"
      description={`House and apartment cleaning from $${FROM} in San Francisco, the Peninsula and the East Bay. Standard, deep and move-out cleans, weekly, every two weeks or one time. See your price online.`}
      path="/"
      schema={[cleaningBusiness, faqSchema(HOME_PAGE_FAQ)]}
    />

    <section className="overflow-x-clip bg-sun text-slate">
      <div className="wrap grid pt-5 sm:pt-12 lg:grid-cols-[1fr_1.12fr] lg:items-end lg:gap-6">
        <div className="lg:pb-20">
          <h1 className="display text-[47px] min-[400px]:text-[52px] sm:text-[80px]">House cleaning in San&nbsp;Francisco and the Bay&nbsp;Area</h1>
          <div className="mt-6 grid grid-cols-2 gap-3 sm:mt-10 sm:gap-4">
            <Door to="#home" name="My home" note={`From $${FROM}, priced right here`} className="bg-white" />
            <Door to="/move-out-cleaning" name="Moving out" note={`Empty place, from $${MOVEOUT}`} className="bg-slate text-white" />
          </div>
        </div>
        <Art name="home" label="A box of SanFranCleaners soap, a spray bottle, a sponge and a bucket full of foam" className="mt-7 w-full lg:mt-0 lg:w-[112%]" />
      </div>
      <Foam className="relative -mt-8 text-white" />
    </section>

    <section id="home" className="band">
      <div className="wrap">
        <PriceBoard />
        <p className="mt-9 flex flex-wrap gap-x-7 gap-y-1 text-[18px]">
          <Link to="/house-cleaning" className="textlink py-1.5">
            What a standard clean covers
          </Link>
          <Link to="/deep-cleaning" className="textlink py-1.5">
            What deep adds
          </Link>
          <Link to="/move-out-cleaning" className="textlink py-1.5">
            Moving out
          </Link>
        </p>
      </div>
    </section>

    <section id="covers" className="bg-slate pt-16 text-white sm:pt-24">
      <div className="wrap">
        <CleanBoard />
      </div>
      <Foam className="mt-14 text-soap sm:mt-20" />
    </section>

    <section className="bg-soap pb-16 pt-8 text-slate sm:pb-24 sm:pt-12">
      <div className="wrap">
        <p className="text-[19px] font-semibold sm:text-[22px]">Send John a photo and a line about your place.</p>
        <a href={smsHref("Hi! I'd like a price for cleaning. Here's my place:")} className="display mt-2 block text-[41px] underline decoration-[4px] underline-offset-[9px] min-[400px]:text-[46px] sm:text-[92px]">
          {SITE.phoneDisplay}
        </a>
        <p className="mt-6 max-w-[48ch] text-[18px] leading-relaxed sm:text-[20px]">
          He answers the texts and sends the prices himself. Experienced cleaners do the visits.
        </p>
      </div>
    </section>

    <section className="band bg-sun">
      <div className="wrap">
        <h2 className="h2 max-w-[22ch]">Every neighborhood gets dirty its own way</h2>
        <div className="mt-8 sm:mt-11">
          <AreaList />
        </div>
      </div>
    </section>

    <section className="band">
      <div className="wrap">
        <h2 className="h2">Before you hire anyone</h2>
        <div className="mt-8 sm:mt-11">
          <GuideList />
        </div>
      </div>
    </section>

    <Faq items={HOME_PAGE_FAQ} />
    <QuoteForm />
  </Layout>
);

export default Index;
