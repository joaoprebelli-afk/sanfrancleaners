import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import QuoteForm from "@/components/site/QuoteForm";

const Quote = () => (
  <Layout>
    <Seo
      title="Get a Cleaning Quote in San Francisco | SanFranCleaners"
      description="Request a 10-minute walkthrough for your office, studio or practice and get a flat price per visit. For homes, see your price online."
      path="/quote"
    />
    <h1 className="sr-only">Get a cleaning quote</h1>
    <section className="bg-lamp">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3.5 text-[17px] text-slate">
        <span className="font-semibold">Is it for your home?</span>
        <Link to="/house-cleaning#price" className="inline-block py-1.5 font-semibold underline underline-offset-4">
          See your price online
        </Link>
      </div>
    </section>
    <QuoteForm />
  </Layout>
);

export default Quote;
