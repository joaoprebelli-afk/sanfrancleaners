import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Street, { SKY } from "@/components/street/Street";
import { AREA_SCENES } from "@/components/street/scenes";
import { AREAS, type Area } from "@/content/areas";
import { GUIDES, type GuideMeta } from "@/content/guides";
import { OFFICE_PLAN } from "@/content/services";
import { PRICING, estimateCleaning, type CleaningSize, type CleaningType } from "@/lib/estimate";

/** What happens in one visit a week versus two. */
export const PlanTable = () => (
  <table className="w-full border-collapse text-left">
    <caption className="sr-only">Typical office cleaning plan, once a week and twice a week</caption>
    <thead>
      <tr className="border-b-2 border-slate align-bottom text-[14px] font-semibold text-slate sm:text-[17px]">
        <th scope="col" className="py-3 pr-3 font-semibold">
          Task
        </th>
        <th scope="col" className="w-[24%] py-3 pr-2 font-semibold sm:w-[22%]">
          Once a week
        </th>
        <th scope="col" className="w-[24%] py-3 font-semibold sm:w-[22%]">
          Twice a week
        </th>
      </tr>
    </thead>
    <tbody>
      {OFFICE_PLAN.map((r) => {
        const cell = (v: string) => (v === "Every visit" ? "text-slate" : "text-concrete");
        return (
          <tr key={r.task} className="border-b border-line align-top text-[15px] leading-snug sm:text-[17px]">
            <th scope="row" className="py-3.5 pr-4 font-medium text-slate">
              {r.task}
            </th>
            <td className={`py-3.5 pr-2 ${cell(r.once)}`}>{r.once}</td>
            <td className={`py-3.5 ${cell(r.twice)}`}>{r.twice}</td>
          </tr>
        );
      })}
    </tbody>
  </table>
);

const SIZES: [CleaningSize, string][] = [
  ["studio", "Studio or 1 bedroom"],
  ["two", "2 bedrooms"],
  ["three", "3 bedrooms"],
];
const TYPES: [CleaningType, string][] = [
  ["standard", "Standard"],
  ["deep", "Deep"],
  ["moveout", "Move-out"],
];

/** Same numbers as the calculator, straight from PRICING. */
export const PriceTable = ({ light }: { light?: boolean }) => (
  <table className="w-full border-collapse text-left">
    <caption className="sr-only">House cleaning estimates for a one-time visit</caption>
    <thead>
      <tr className={`border-b-2 align-bottom text-[14px] sm:text-[17px] ${light ? "border-white/60" : "border-slate"}`}>
        <th scope="col" className="py-3 pr-2 font-semibold">
          Home
        </th>
        {TYPES.map(([k, l]) => (
          <th key={k} scope="col" className="w-[21%] py-3 text-right font-semibold">
            {l}
          </th>
        ))}
      </tr>
    </thead>
    <tbody>
      {SIZES.map(([size, label]) => (
        <tr key={size} className={`border-b ${light ? "border-white/20" : "border-line"}`}>
          <th scope="row" className="py-4 pr-2 text-[15px] font-medium leading-snug sm:text-[17px]">
            {label}
          </th>
          {TYPES.map(([type]) => (
            <td key={type} className="price py-4 text-right text-[19px] sm:text-[24px]">
              ${estimateCleaning({ size, type, frequency: "once", oven: false, fridge: false })}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export const AreaTile = ({ a }: { a: Area }) => (
  <Link to={`/areas/${a.slug}`} className="group block">
    <span className="block h-[132px] overflow-hidden rounded-[14px] sm:h-[190px] sm:rounded-[18px]" style={{ background: `linear-gradient(${SKY.day.join(",")})` }}>
      <Street scene={AREA_SCENES[a.slug]} night={false} compact />
    </span>
    <span className="mt-2.5 block text-[17px] font-semibold leading-snug text-slate sm:mt-3 sm:text-[19px] group-hover:underline group-hover:decoration-signal group-hover:decoration-2 group-hover:underline-offset-4">
      {a.name}
    </span>
    <span className="mt-0.5 hidden text-[16px] leading-snug text-concrete sm:block">{a.short}</span>
  </Link>
);

export const AreaGrid = ({ only }: { only?: string[] }) => (
  <div className={`grid grid-cols-2 gap-x-3.5 gap-y-7 sm:gap-x-6 sm:gap-y-9 ${only ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
    {(only ? only.map((s) => AREAS.find((a) => a.slug === s)!) : AREAS).map((a, i) => (
      <div key={a.slug} className={only && i === 2 ? "max-sm:hidden" : undefined}>
        <AreaTile a={a} />
      </div>
    ))}
  </div>
);

export const GuideList = ({ items = GUIDES }: { items?: GuideMeta[] }) => (
  <ul className="border-t border-line">
    {items.map((g) => (
      <li key={g.path} className="border-b border-line">
        <Link to={g.path} className="group flex items-center justify-between gap-6 py-5">
          <span>
            <span className="block text-[20px] font-semibold leading-snug text-slate sm:text-[22px]">{g.name}</span>
            <span className="mt-1 block text-[16px] text-concrete">{g.blurb}</span>
          </span>
          <ArrowRight className="h-6 w-6 flex-shrink-0 text-signal transition-transform group-hover:translate-x-1" />
        </Link>
      </li>
    ))}
  </ul>
);

const STEPS = {
  office: [
    { t: "John walks through the space", d: "About 10 minutes. He looks at the floors, bathrooms and kitchen, and asks what bothers you today." },
    { t: "You get a flat price per visit", d: "By text or email, with the task list and the days. If it isn't right, we change it before you decide." },
    { t: "We clean while you're closed", d: "Entry and alarm steps are written down before the first visit. If something was missed, you tell John directly." },
  ],
  house: [
    { t: "See your estimate", d: "Pick the size, the kind of clean and how often. The number is on the screen, no call needed." },
    { t: "Get the final price", d: `Send the request, with photos if you have them. We answer by text or email with the exact price and a time.` },
    { t: "Come home to a clean place", d: "Pay with a secure card link. If you want us back every week or two, the discount is already in the price." },
  ],
};

export const StepList = ({ kind, title }: { kind: keyof typeof STEPS; title: string }) => (
  <section className="band">
    <div className="wrap">
      <h2 className="h2 max-w-[18ch]">{title}</h2>
      <ol className="mt-9 grid gap-8 md:grid-cols-3 md:gap-10">
        {STEPS[kind].map((s, i) => (
          <li key={s.t} className="border-t-2 border-slate pt-4">
            <span className="price block text-[34px] leading-none text-signal">{i + 1}</span>
            <span className="mt-3 block text-[21px] font-semibold leading-snug text-slate">{s.t}</span>
            <span className="mt-2 block text-[17px] leading-relaxed text-concrete">{s.d}</span>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export const Dots = ({ items, tone = "signal" }: { items: string[]; tone?: "signal" | "muted" }) => (
  <ul className="divide-y divide-line border-y border-line">
    {items.map((x) => (
      <li key={x} className="flex gap-3.5 py-3.5 text-[17px] leading-snug text-slate sm:text-[18px]">
        <span aria-hidden className={`mt-[7px] h-2.5 w-2.5 flex-shrink-0 rounded-full ${tone === "signal" ? "bg-signal" : "ring-2 ring-inset ring-concrete/50"}`} />
        {x}
      </li>
    ))}
  </ul>
);
