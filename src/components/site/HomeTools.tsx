import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Segmented from "./Segmented";
import { Burst } from "@/components/art/Art";
import { estimateCleaning, type CleaningFrequency, type CleaningSize, type CleaningType } from "@/lib/estimate";

/** Pick a home, get the number. The full calculator opens with the same choices. */
export const PriceBoard = () => {
  const [size, setSize] = useState<CleaningSize>("one");
  const [type, setType] = useState<CleaningType>("standard");
  const [often, setOften] = useState<CleaningFrequency>("once");
  const total = estimateCleaning({ size, type, frequency: often, oven: false, fridge: false });
  return (
    <div className="grid items-center gap-9 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      <div>
        <h2 className="h2">How big is your place?</h2>
        <div className="mt-7 space-y-3">
          <Segmented<CleaningSize>
            label="Home size"
            value={size}
            onChange={setSize}
            options={[
              { value: "studio", label: "Studio" },
              { value: "one", label: "1 bed" },
              { value: "two", label: "2 beds" },
              { value: "three", label: "3 beds" },
            ]}
          />
          <Segmented<CleaningType>
            label="Type of clean"
            value={type}
            onChange={setType}
            options={[
              { value: "standard", label: "Standard" },
              { value: "deep", label: "Deep" },
              { value: "moveout", label: "Move-out" },
            ]}
          />
          <Segmented<CleaningFrequency>
            label="How often"
            value={often}
            onChange={setOften}
            options={[
              { value: "once", label: "One time" },
              { value: "biweekly", label: "Every 2 weeks" },
              { value: "weekly", label: "Weekly" },
            ]}
          />
        </div>
        <p className="mt-5 max-w-[46ch] text-[17px] leading-relaxed text-concrete">
          Bathrooms included. This is an estimate, and we confirm the final price by text or email before you book.
        </p>
      </div>
      <div className="flex flex-col items-center">
        <div className="relative w-full max-w-[350px]">
          <Burst className="block w-full text-soap" points={20} />
          <p className="absolute inset-0 flex flex-col items-center justify-center text-center text-slate" aria-live="polite">
            <span className="price text-[98px] leading-[0.95] sm:text-[116px]">${total}</span>
            <span className="mt-1 text-[18px] font-bold">per visit</span>
          </p>
        </div>
        <Link to={`/house-cleaning?size=${size}&type=${type}&often=${often}#price`} className="btn-signal mt-4 w-full max-w-[350px]">
          Get my final price
        </Link>
      </div>
    </div>
  );
};

const STANDARD = [
  "Kitchen counters, sink, stovetop and the outside of appliances",
  "Toilet, shower or tub, sink and mirror in the bathroom",
  "Surfaces dusted in bedrooms and living areas",
  "Floors vacuumed and mopped, rugs vacuumed",
  "Handrails, switches and door handles wiped",
];

const KINDS = {
  standard: { label: "Standard", when: "For a home that gets cleaned regularly.", items: STANDARD, plus: [] as string[] },
  deep: {
    label: "Deep",
    when: "For the first visit, or when it's been a few months.",
    items: STANDARD,
    plus: ["Baseboards and door frames", "Window sills and tracks", "Grease on the hood, backsplash and cabinet fronts", "Soap film and grout lines in the shower"],
  },
  moveout: {
    label: "Move-out",
    when: "For an empty place, before you hand back the keys.",
    items: STANDARD,
    plus: ["Inside cabinets, drawers and closets", "Baseboards, doors and frames", "Window sills, tracks and inside glass", "The floor where the furniture was"],
  },
};

/** What each kind of clean covers. Deep and move-out show what they add. */
export const CleanBoard = () => {
  const [kind, setKind] = useState<keyof typeof KINDS>("deep");
  const k = KINDS[kind];
  const row = "flex gap-3 border-b border-white/20 py-3 text-[17px] leading-snug sm:text-[18px]";
  return (
    <div className="grid gap-9 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
      <div>
        <h2 className="display text-[42px] text-lamp sm:text-[60px]">What gets cleaned</h2>
        <p className="mt-4 max-w-[44ch] text-[18px] leading-relaxed sm:text-[20px]">
          Pick a kind of clean and read the list. If something matters more to you than the rest, tell us and we start there.
        </p>
        <Link to="/quote" className="btn-sun mt-7">
          Ask for a quote
        </Link>
      </div>
      <div>
        <Segmented<keyof typeof KINDS>
          onDark
          label="Kind of clean"
          value={kind}
          onChange={setKind}
          options={(Object.keys(KINDS) as (keyof typeof KINDS)[]).map((v) => ({ value: v, label: KINDS[v].label }))}
        />
        <p className="heading mt-6 text-[23px] sm:text-[27px]" aria-live="polite">
          {k.when}
        </p>
        <ul className="mt-3">
          {k.plus.map((x) => (
            <li key={x} className={`${row} font-bold text-lamp`}>
              <Check aria-hidden className="mt-0.5 h-5 w-5 flex-shrink-0" strokeWidth={3.5} />
              {x}
            </li>
          ))}
          {k.items.map((x) => (
            <li key={x} className={row}>
              <Check aria-hidden className="mt-0.5 h-5 w-5 flex-shrink-0 text-lamp" strokeWidth={3} />
              {x}
            </li>
          ))}
        </ul>
        {k.plus.length > 0 && <p className="mt-4 text-[15px] text-white/85">In yellow: what this one adds to a standard clean.</p>}
      </div>
    </div>
  );
};
