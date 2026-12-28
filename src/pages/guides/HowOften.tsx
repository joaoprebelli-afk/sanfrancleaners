import { useState } from "react";
import { Link } from "react-router-dom";
import { Check } from "lucide-react";
import GuideShell from "@/components/site/GuideShell";

const CHECKS = [
  { id: "clients", q: "Clients, patients or students come in on most days" },
  { id: "people", q: "More than about ten people use the same bathroom" },
  { id: "food", q: "People cook or eat lunch in the office" },
  { id: "shoes", q: "There are showers, a changing room or bare feet" },
  { id: "days", q: "The team is in five days a week" },
];

const Picker = () => {
  const [on, setOn] = useState<string[]>([]);
  const n = on.length;
  const twice = n >= 2 || on.includes("shoes");
  return (
    <div className="mt-8 overflow-hidden rounded-[20px] bg-slate text-white">
      <fieldset className="p-5 sm:p-8">
        <legend className="heading float-left mb-3 text-[24px] sm:text-[28px]">Tick what's true for you</legend>
        <div className="clear-both">
          {CHECKS.map((c) => (
            <label key={c.id} className="flex min-h-[54px] cursor-pointer items-center gap-4 border-t border-white/15 py-3 text-[17px] leading-snug sm:text-[18px]">
              <input
                type="checkbox"
                checked={on.includes(c.id)}
                onChange={(e) => setOn((p) => (e.target.checked ? [...p, c.id] : p.filter((x) => x !== c.id)))}
                className="peer sr-only"
              />
              <span
                aria-hidden
                className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-[8px] text-transparent ring-2 ring-inset ring-white/50 peer-checked:bg-lamp peer-checked:text-slate peer-checked:ring-lamp peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal"
              >
                <Check className="h-5 w-5" strokeWidth={3} />
              </span>
              {c.q}
            </label>
          ))}
        </div>
      </fieldset>
      <div className="bg-lamp px-5 py-5 text-slate sm:px-8" aria-live="polite">
        <p className="heading text-[24px] sm:text-[28px]">{twice ? "Start with twice a week" : "Once a week should do"}</p>
        <p className="mt-1 text-[16px] sm:text-[17px]">
          {twice
            ? on.includes("shoes")
              ? "Wet floors and bare feet need a full clean before the week is over."
              : "The bathroom and kitchen won't make it to the end of the week on one visit."
            : n === 1
              ? "One visit works if your team handles the small daily things below."
              : "With few visitors and a tidy team, one good visit covers it."}
        </p>
      </div>
    </div>
  );
};

const HowOften = () => (
  <GuideShell
    path="/guides/how-often-to-clean-an-office"
    answer={<p>For most small offices, once a week is enough if few people visit and the team keeps the kitchen tidy. Go to twice a week when clients come in daily, when many people share a bathroom, or when there are showers.</p>}
  >
    <Picker />
    <h2>What decides it</h2>
    <p>Square footage matters less than people think. A 3,000 square foot office with four people stays clean longer than a 900 square foot practice with thirty patients a day. Look at three things:</p>
    <ul>
      <li>
        <strong>How many people use the bathroom.</strong> It's the first room to go and the first one people complain about.
      </li>
      <li>
        <strong>Whether strangers walk in.</strong> Clients notice the floor, the glass and the smell within seconds.
      </li>
      <li>
        <strong>What touches the floor.</strong> Wet shoes, bare feet, hair and food all shorten the time between cleans.
      </li>
    </ul>
    <h2>What your team does in between</h2>
    <p>
      Visits work better when the small things don't pile up. Five minutes at the end of the day is enough: run the dishwasher, wipe the counter, take out food waste, and wipe the door handles and counters many hands touch. The CDC's advice for everyday buildings is to{" "}
      <a href="https://www.cdc.gov/hygiene/cleaning/facility.html" rel="noopener">
        clean high-touch surfaces regularly
      </a>{" "}
      and other surfaces when they look dirty.
    </p>
    <h2>Pick the right days</h2>
    <p>Clean after your busiest days, so the mess doesn't sit. If most people come in Tuesday to Thursday, Tuesday night and Thursday night beat Monday and Friday. A salon that closes on Monday can use that day for the long clean.</p>
    <h2>When every day makes sense</h2>
    <p>A clinic with full days, a gym with hundreds of check-ins, or a restaurant needs someone daily. We focus on spaces that need one or two visits a week, and we'll tell you if yours needs more than that.</p>
    <h2>Try it for a month</h2>
    <p>
      Start with the number above and look at the bathroom on the day before the next visit. If it bothers you, add a visit. If it looks fine, you may be able to drop one. The <Link to="/guides/office-cleaning-checklist">office checklist</Link> shows what fits into each visit, and the{" "}
      <Link to="/office-cleaning">office cleaning page</Link> shows how we split the work.
    </p>
  </GuideShell>
);

export default HowOften;
