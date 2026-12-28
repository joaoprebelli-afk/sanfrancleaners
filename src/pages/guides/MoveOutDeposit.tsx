import { Link } from "react-router-dom";
import GuideShell from "@/components/site/GuideShell";

const CODE = "https://law.justia.com/codes/california/code-civ/division-3/part-4/title-5/chapter-2/section-1950-5";
const CITY = "https://www.sf.gov/upcoming-changes-to-security-deposit-laws-photograph-requirements";

const ROOMS = [
  { t: "Kitchen", d: "Inside the oven and fridge, stovetop and hood filter, inside every cabinet and drawer, sink and drain, floor under the appliances you can move." },
  { t: "Bathroom", d: "Soap film on glass and tile, grout lines, toilet base, behind the door, inside the medicine cabinet, fan cover." },
  { t: "Rooms and closets", d: "Closet shelves, baseboards, outlets and switches, marks on doors, nail dust under the holes." },
  { t: "Windows", d: "Sills, tracks and inside glass. In foggy neighborhoods, look for black spots in the corners." },
  { t: "Outside your door", d: "Balcony, storage locker, mailbox, garage spot. They're part of the unit if they're in your lease." },
];

const MoveOutDeposit = () => (
  <GuideShell
    path="/guides/move-out-cleaning-deposit-california"
    action="/move-out-cleaning#price"
    answer={<p>A California landlord can take cleaning costs from your deposit only to make the unit as clean as it was when you moved in. They have 21 days to send you the itemized list and the rest of the money.</p>}
  >
    <h2>What the law says</h2>
    <p>
      The rules are in <a href={CODE} rel="noopener">California Civil Code section 1950.5</a>. The parts that matter for cleaning:
    </p>
    <ul>
      <li>
        <strong>The standard is move-in day.</strong> The deposit can pay for cleaning needed to return the unit to "the same level of cleanliness it was in at the inception of the tenancy." If it was dirty when you got it, you don't owe a perfect one.
      </li>
      <li>
        <strong>21 days.</strong> No later than 21 calendar days after you leave, the landlord sends an itemized statement and what's left of the deposit.
      </li>
      <li>
        <strong>Receipts.</strong> If repairs and cleaning together cost more than $125, the statement has to come with copies of bills or receipts.
      </li>
      <li>
        <strong>A first inspection.</strong> You can ask for one before you leave. The landlord tells you what they'd deduct, and you get the chance to fix it.
      </li>
      <li>
        <strong>Photos.</strong> Since April 1, 2025, landlords have to photograph the unit after you leave and again after the repairs or cleaning they charge for. For leases that began on or after July 1, 2025, they also need photos from the start. <a href={CITY} rel="noopener">San Francisco has a summary</a>.
      </li>
    </ul>
    <h2>Order of the last week</h2>
    <ol>
      <li>Find your move-in photos or checklist. That's your target.</li>
      <li>Ask in writing for the first inspection.</li>
      <li>Move everything out. An empty room takes half the effort.</li>
      <li>Clean, or have it cleaned, after the movers and before the keys go back.</li>
      <li>Take dated photos and a slow video of each room, inside cabinets and the oven too.</li>
      <li>Keep the cleaning receipt, and give the landlord your new address in writing.</li>
    </ol>
    <h2>The places people miss</h2>
    <dl className="mt-5 border-t border-line">
      {ROOMS.map((r) => (
        <div key={r.t} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[190px_1fr] sm:gap-6">
          <dt className="text-[18px] font-semibold text-slate">{r.t}</dt>
          <dd className="text-[17px] leading-relaxed text-concrete">{r.d}</dd>
        </div>
      ))}
    </dl>
    <h2>Do it yourself or hire someone?</h2>
    <p>If the place is small and you have a free day, you can do it with this list. Hiring makes sense when you're moving the same day, when grease or soap film has built up, or when you want a receipt that shows the unit was cleaned.</p>
    <p>
      Our <Link to="/move-out-cleaning">move-out clean</Link> covers inside cabinets and closets. Inside the oven and fridge are add-ons in the calculator, and for a move-out you'll usually want both.
    </p>
    <h2>If you disagree with a charge</h2>
    <p>Write to the landlord with your photos and the section number, and ask for the receipts. If that goes nowhere, small claims court handles deposit cases, and tenant counseling groups in the city can help you prepare.</p>
    <p className="!text-[15px]">This is general information, not legal advice. We read the law in December 2026; check the current text before you rely on it.</p>
  </GuideShell>
);

export default MoveOutDeposit;
