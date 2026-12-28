import { Link } from "react-router-dom";
import { Printer } from "lucide-react";
import GuideShell from "@/components/site/GuideShell";

const LISTS = [
  {
    t: "Every day, by your team",
    s: "Five minutes before leaving",
    items: ["Dishes in the dishwasher or washed", "Kitchen counter and table wiped", "Food waste taken out", "Door handles and shared equipment wiped", "Chairs back, desks clear on cleaning days"],
  },
  {
    t: "Every visit, by your cleaner",
    s: "Once or twice a week",
    items: [
      "All trash and recycling emptied, liners changed",
      "Toilets, sinks, mirrors and bathroom floor",
      "Soap, paper towels and toilet paper refilled",
      "Kitchen counters, sink, microwave inside, appliance fronts",
      "Reception desk, tables and clear desks wiped",
      "Entry door and inside glass at hand height",
      "Rugs and carpet vacuumed, hard floors mopped",
      "Lights off, alarm on, doors locked",
    ],
  },
  {
    t: "Every month",
    s: "Rotate one or two per visit",
    items: ["Baseboards, sills and door frames", "Air vents and the top of cabinets", "Chair legs and under desks", "Inside the fridge, with a day's notice to the team", "Upholstered chairs vacuumed", "Phones, keyboards and remotes, with a damp cloth"],
  },
  {
    t: "Two to four times a year",
    s: "Often a separate job",
    items: ["Carpet shampoo", "Outside windows", "Floor wax or polish", "Blinds, one slat at a time", "Behind heavy furniture and appliances"],
  },
];

const OfficeChecklist = () => (
  <GuideShell
    path="/guides/office-cleaning-checklist"
    answer={<p>Split the work in four: small things your team does daily, the full clean on each visit, detail work once a month, and a few big jobs a year. Print it, cross out what you don't have, and give the rest to whoever cleans.</p>}
  >
    <div className="no-print mt-8">
      <button type="button" onClick={() => window.print()} className="btn-signal gap-2.5">
        <Printer className="h-5 w-5" /> Print the checklist
      </button>
    </div>
    <div className="mt-8 grid gap-x-10 gap-y-10 sm:grid-cols-2">
      {LISTS.map((l) => (
        <div key={l.t}>
          <h2 className="heading text-[24px] text-slate">{l.t}</h2>
          <p className="mt-0.5 text-[16px] text-concrete">{l.s}</p>
          <ul className="mt-3 border-t border-line">
            {l.items.map((i) => (
              <li key={i} className="flex gap-3 border-b border-line py-3 text-[17px] leading-snug text-slate">
                <span aria-hidden className="mt-0.5 h-5 w-5 flex-shrink-0 rounded-[6px] ring-2 ring-inset ring-concrete/60" />
                {i}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <h2>Work in this order</h2>
    <ol>
      <li>Trash first, so nothing drips on a clean floor.</li>
      <li>High to low: shelves and desks before floors.</li>
      <li>Kitchen before bathroom, with different cloths for each.</li>
      <li>Vacuum, then mop, starting from the far corner toward the door.</li>
    </ol>
    <h2>Leave these off a cleaner's list</h2>
    <p>Medical waste, sharps, confidential paper for shredding and anything plugged into a server rack. Mark those areas, and say it at the walkthrough. Dental and medical practices should also keep instruments and patient chairs with their own trained staff.</p>
    <h2>Turn it into a plan</h2>
    <p>
      Not sure how many visits it takes? <Link to="/guides/how-often-to-clean-an-office">Do the quick check</Link>. If you're in San Francisco, Daly City or South San Francisco, <Link to="/quote">ask for a walkthrough</Link> and John will adapt this list to your space and send a flat price.
    </p>
  </GuideShell>
);

export default OfficeChecklist;
