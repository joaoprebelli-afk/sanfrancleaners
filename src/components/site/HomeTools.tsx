import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import Segmented from "./Segmented";
import { Burst } from "@/components/art/Art";
import { NICHES, OFFICE_PLAN } from "@/content/services";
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

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const NIGHTS = { once: ["Thu"], twice: ["Tue", "Thu"] };

/** The office week: which nights we come and what gets done. */
export const WeekBoard = () => {
  const [often, setOften] = useState<"once" | "twice">("twice");
  const nights = NIGHTS[often];
  return (
    <div className="grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
      <div>
        <h2 className="display text-[42px] text-lamp sm:text-[60px]">An office week, after you close</h2>
        <p className="mt-4 max-w-[44ch] text-[18px] leading-relaxed sm:text-[20px]">
          This is an example. John walks through your space, sets the nights and the list with you, and sends one flat price per visit.
        </p>
        <Link to="/quote" className="btn-sun mt-7">
          Get an office quote
        </Link>
        <p className="mt-9 text-[17px] font-bold">Made for places like</p>
        <ul className="mt-1">
          {NICHES.map((n) => (
            <li key={n.path}>
              <Link to={n.path} className="heading inline-block py-1.5 text-[23px] text-white underline decoration-lamp decoration-2 underline-offset-[6px]">
                {n.nav}
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <Segmented<"once" | "twice">
          onDark
          label="Visits per week"
          value={often}
          onChange={setOften}
          options={[
            { value: "once", label: "Once a week" },
            { value: "twice", label: "Twice a week" },
          ]}
        />
        <ol className="mt-3 grid grid-cols-7 gap-1.5 sm:gap-2.5" aria-label={`Example: we clean on ${nights.join(" and ")} night`}>
          {DAYS.map((d) => {
            const on = nights.includes(d);
            return (
              <li key={d} className={`flex h-[92px] flex-col items-center justify-between rounded-[10px] py-3 text-[14px] font-bold sm:h-[116px] sm:text-[16px] ${on ? "bg-sun text-slate" : "bg-white/10 text-white/80"}`}>
                {d}
                {on ? <Check aria-hidden className="h-7 w-7 sm:h-9 sm:w-9" strokeWidth={3.5} /> : <span aria-hidden className="mb-1.5 h-1.5 w-1.5 rounded-full bg-white/40" />}
              </li>
            );
          })}
        </ol>
        <ul className="mt-6">
          {OFFICE_PLAN.map((r) => {
            const v = r[often];
            return (
              <li key={r.task} className="flex gap-3 border-b border-white/20 py-3 text-[17px] leading-snug">
                <Check aria-hidden className={`mt-0.5 h-5 w-5 flex-shrink-0 ${v === "Every visit" ? "text-lamp" : "text-white/40"}`} strokeWidth={3} />
                <span className="flex-1">{r.task}</span>
                {v !== "Every visit" && <span className="w-[92px] flex-shrink-0 text-right text-[15px] font-bold text-lamp">{v}</span>}
              </li>
            );
          })}
        </ul>
        <p className="mt-4 text-[15px] text-white/85">No note on the right means it's done on every visit.</p>
      </div>
    </div>
  );
};
