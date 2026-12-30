import { Link } from "react-router-dom";
import GuideShell from "@/components/site/GuideShell";
import { PriceTable } from "@/components/site/Blocks";
import { PRICING, estimateCleaning, type CleaningSize } from "@/lib/estimate";

const C = PRICING.cleaning;
const p = (size: CleaningSize, frequency: "once" | "biweekly" | "weekly") => estimateCleaning({ size, type: "standard", frequency, oven: false, fridge: false });

const HousePrices = () => (
  <GuideShell
    path="/guides/house-cleaning-prices-san-francisco"
    action="/house-cleaning#price"
    answer={
      <p>
        A standard clean starts at ${C.base.studio} for a studio, ${C.base.one} for one bedroom, ${C.base.two} for two bedrooms and ${C.base.three} for three. Deep and move-out cleans cost more because they take longer. These are our prices, not a citywide average.
      </p>
    }
  >
    <h2>All our prices for one visit</h2>
    <div className="mt-4 text-slate">
      <PriceTable />
    </div>
    <p>
      Bathrooms are included. Inside the oven adds ${C.extras.oven} and inside the fridge adds ${C.extras.fridge}. The number is an estimate, and we confirm the final price before you book.
    </p>
    <h2>What regular visits cost</h2>
    <div className="mt-5 grid gap-px overflow-hidden rounded-[18px] bg-line sm:grid-cols-2">
      {(
        [
          ["studio", "Studio"],
          ["one", "1 bedroom"],
          ["two", "2 bedrooms"],
          ["three", "3 bedrooms"],
        ] as [CleaningSize, string][]
      ).map(([s, l]) => (
        <div key={s} className="bg-fog p-5">
          <p className="text-[16px] font-semibold text-slate">{l}</p>
          <p className="mt-3 flex items-baseline justify-between text-[16px] text-concrete">
            Every 2 weeks <span className="price text-[24px] text-slate">${p(s, "biweekly")}</span>
          </p>
          <p className="mt-1 flex items-baseline justify-between text-[16px] text-concrete">
            Weekly <span className="price text-[24px] text-slate">${p(s, "weekly")}</span>
          </p>
        </div>
      ))}
    </div>
    <p>
      That's {C.frequency.biweekly * 100}% off every two weeks and {C.frequency.weekly * 100}% off weekly, per standard visit.
    </p>
    <h2>What moves the price</h2>
    <ul>
      <li>
        <strong>Condition.</strong> A home that hasn't been cleaned in months needs a deep clean first. Photos of the kitchen and shower tell us most of what we need.
      </li>
      <li>
        <strong>Size and bathrooms.</strong> More than three bedrooms, or three bathrooms in a small house, gets its own quote.
      </li>
      <li>
        <strong>Distance.</strong> We work across the Bay Area. A longer drive can change the final number.
      </li>
      <li>
        <strong>Extras.</strong> Oven, fridge, a finished garage level or a lot of pet hair.
      </li>
    </ul>
    <h2>How to pay less</h2>
    <ul>
      <li>Book one deep clean, then go to every two weeks. Each visit costs less than a one-time standard clean.</li>
      <li>Do dishes and pick up clothes before we arrive, so the time goes into cleaning.</li>
      <li>Skip the oven and fridge most months. Add them two or three times a year.</li>
    </ul>
    <h2>Compare quotes fairly</h2>
    <p>Some companies charge by the hour, some by the room, and some add a fee per bathroom at the end. Ask each one for the total for your home, what's included and what happens if it takes longer than planned. With us the price you accept is the price you pay.</p>
    <p>
      <Link to="/house-cleaning#price">Calculate the price for your home</Link>.
    </p>
  </GuideShell>
);

export default HousePrices;
