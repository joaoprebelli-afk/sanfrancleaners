import Layout from "@/components/site/Layout";
import Seo from "@/components/site/Seo";
import Estimator from "@/components/site/Estimator";
import { StepList } from "@/components/site/Blocks";

// Landing page for ads and the flyer QR code. Kept out of search results.
const Estimate = () => (
  <Layout>
    <Seo
      title="Instant Estimate | SanFranCleaners"
      description="Get an instant estimate for house cleaning in San Francisco and the Bay Area."
      path="/estimate"
      noindex
    />
    <Estimator title="Your estimate in 30 seconds" initialMode="cleaning" />
    <StepList kind="house" title="How booking works" />
  </Layout>
);

export default Estimate;
