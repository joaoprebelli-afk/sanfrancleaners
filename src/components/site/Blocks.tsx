import { Link } from "react-router-dom";
import { AREAS } from "@/content/areas";
import { GUIDES, type GuideMeta } from "@/content/guides";
import { OFFICE_PLAN } from "@/content/services";
import { estimateCleaning, type CleaningSize, type CleaningType } from "@/lib/estimate";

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
  ["studio", "Studio"],
  ["one", "1 bedroom"],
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

/** Neighborhoods as a list you read, set large. */
export const AreaList = ({ only }: { only?: string[] }) => (
  <ul className="border-t-2 border-slate">
    {(only ? only.map((s) => AREAS.find((a) => a.slug === s)!) : AREAS).map((a) => (
      <li key={a.slug} className="border-b-2 border-slate">
        <Link to={`/areas/${a.slug}`} className="group grid gap-x-10 py-4 text-slate lg:grid-cols-[1.35fr_1fr] lg:items-baseline lg:py-5">
          <span className="heading text-[29px] decoration-[3px] underline-offset-[7px] group-hover:underline sm:text-[42px]">{a.name}</span>
          <span className="mt-1 text-[16px] leading-snug sm:text-[18px]">{a.short}</span>
        </Link>
      </li>
    ))}
  </ul>
);

export const GuideList = ({ items = GUIDES }: { items?: GuideMeta[] }) => (
  <ul className={`grid gap-4 ${items.length > 1 ? "sm:grid-cols-2" : ""}`}>
    {items.map((g, i) => (
      <li key={g.path}>
        <Link to={g.path} className={`group flex h-full flex-col rounded-[16px] p-6 text-slate sm:p-7 ${["bg-sun", "bg-soap", "bg-soap", "bg-sun"][i % 4]}`}>
          <span className="heading text-[25px] decoration-2 underline-offset-[5px] group-hover:underline sm:text-[29px]">{g.name}</span>
          <span className="mt-2.5 text-[17px] leading-snug">{g.blurb}</span>
          <span className="mt-auto pt-6 text-[15px] font-bold">{g.minutes} min read</span>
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

const ORDER = ["First", "Then", "After that"];
const STEP_TONE = ["bg-sun text-slate", "bg-soap text-slate", "bg-slate text-white"];

export const StepList = ({ kind, title }: { kind: keyof typeof STEPS; title: string }) => (
  <section className="band">
    <div className="wrap">
      <h2 className="h2 max-w-[16ch]">{title}</h2>
      <ol className="mt-8 grid overflow-hidden rounded-[18px] sm:mt-11 md:grid-cols-3">
        {STEPS[kind].map((s, i) => (
          <li key={s.t} className={`p-6 pb-8 sm:p-8 sm:pb-12 ${STEP_TONE[i]}`}>
            <span className="block text-[16px] font-bold">{ORDER[i]}</span>
            <span className="heading mt-2 block text-[27px] md:min-h-[3.3em] lg:text-[31px]">{s.t}</span>
            <span className="mt-3 block text-[17px] leading-relaxed">{s.d}</span>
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
