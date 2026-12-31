import { Link } from "react-router-dom";
import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import QuoteForm from "@/components/site/QuoteForm";

const Quote = () => (
  <Layout>
    <Seo
      title="Get a House Cleaning Quote in San Francisco | SanFranCleaners"
      description="Ask for a house cleaning quote in San Francisco, the Peninsula or the East Bay. Bigger homes, two or more bathrooms, or anything out of the ordinary."
      path="/quote"
    />
    <h1 className="sr-only">Get a house cleaning quote</h1>
    <section className="bg-sun">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-6 gap-y-1 py-3.5 text-[17px] text-slate">
        <span className="font-semibold">Up to 3 bedrooms?</span>
        <Link to="/house-cleaning#price" className="inline-block py-1.5 font-semibold underline underline-offset-4">
          See your price online
        </Link>
      </div>
    </section>
    <QuoteForm />
  </Layout>
);

export default Quote;
