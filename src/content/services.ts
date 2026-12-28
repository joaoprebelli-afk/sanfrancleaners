import type { QA } from "@/components/site/Faq";
import { PRICING } from "@/lib/estimate";
import { SITE } from "@/lib/site";
import type { SERVICE_SCENES } from "@/components/street/scenes";

export type Row = { task: string; once: string; twice: string };

export const OFFICE_PLAN: Row[] = [
  { task: "Trash and recycling emptied, liners changed", once: "Every visit", twice: "Every visit" },
  { task: "Bathrooms cleaned and restocked with your supplies", once: "Every visit", twice: "Every visit" },
  { task: "Kitchen or break area: counters, sink, microwave", once: "Every visit", twice: "Every visit" },
  { task: "Floors vacuumed and mopped", once: "Every visit", twice: "Every visit" },
  { task: "Door handles, switches and shared equipment wiped", once: "Every visit", twice: "Every visit" },
  { task: "Desks and tables wiped, if they're clear", once: "Every visit", twice: "Every visit" },
  { task: "Entry doors and inside glass", once: "Every visit", twice: "Once a week" },
  { task: "Sills, baseboards and vents dusted", once: "Once a month", twice: "Every two weeks" },
  { task: "Inside the fridge", once: "When you ask", twice: "When you ask" },
];

export const OFFICE_FAQ: QA[] = [
  {
    q: "How much does office cleaning cost?",
    a: "It depends on the size, the number of bathrooms, the type of floors and how often we come. John walks through the space in about 10 minutes, then sends a flat price per visit. You know the number before you say yes.",
  },
  {
    q: "When do you clean?",
    a: "After you close, before you open or on your quiet day. We agree on the days and the time window at the walkthrough.",
  },
  {
    q: "Is once a week enough?",
    a: "For many small offices, yes. If clients walk in every day, or more than about ten people share a bathroom, twice a week usually works better. Our guide on cleaning frequency has a quick check you can do.",
  },
  {
    q: "How do you get in?",
    a: "However you prefer: a key, a door code, a badge or someone from your team. We write down the entry and alarm steps before the first visit.",
  },
  {
    q: "Who brings the supplies?",
    a: "We settle that at the walkthrough. Some offices already have a closet full of products they like, and some don't have a vacuum.",
  },
  {
    q: "Where do you clean offices?",
    a: "San Francisco, Daly City, South San Francisco and nearby Peninsula cities.",
  },
];

export type Niche = {
  path: string;
  nav: string;
  scene: keyof typeof SERVICE_SCENES;
  kind: "Dental or medical" | "Fitness studio" | "Salon or spa";
  title: string;
  description: string;
  h1: string;
  lead: string;
  why: { h: string; p: string[] };
  does: string[];
  doesnt: { h: string; items: string[] };
  rhythm: { h: string; p: string[] };
  faq: QA[];
};

export const NICHES: Niche[] = [
  {
    path: "/dental-office-cleaning",
    nav: "Dental offices",
    scene: "dental",
    kind: "Dental or medical",
    title: "Dental Office Cleaning in San Francisco | SanFranCleaners",
    description:
      "After-hours cleaning for dental and medical offices in San Francisco and the Peninsula: reception, bathrooms, floors and common areas. Your team keeps the clinical side. Flat price after a walkthrough.",
    h1: "Dental office cleaning in San Francisco",
    lead: "Reception, bathrooms, floors and common areas, cleaned after your last patient. Your team keeps the clinical side.",
    why: {
      h: "Patients judge the practice from the waiting room",
      p: [
        "Your assistants already turn over the operatories between patients. By 6 pm nobody has energy left for the waiting room carpet, the bathroom and the fingerprints on the front door.",
        "That's the part we take. We come when the office is empty and leave it ready for the first appointment.",
      ],
    },
    does: [
      "Waiting room chairs, tables and front desk",
      "Patient and staff bathrooms",
      "Floors in every room, operatories included",
      "Staff kitchen and break area",
      "Entry door, inside glass and door handles",
      "Regular trash and recycling",
    ],
    doesnt: {
      h: "What stays with your team",
      items: ["Sharps, red bags and any medical waste", "Instruments and sterilization", "Dental chairs, units and other clinical surfaces"],
    },
    rhythm: {
      h: "Twice a week for most practices",
      p: [
        "A practice with one or two providers and a short week can do well with one visit. With several providers, Saturday hours or lots of kids, two visits keep the bathroom and floors from slipping.",
        "If a floor needs a specific product, or a room is off limits, we write it into the plan at the walkthrough.",
      ],
    },
    faq: [
      { q: "Do you clean the operatories?", a: "We do the floors there and empty regular trash. Chairs, units, trays and anything clinical stay with your team, who are trained for it." },
      { q: "Do you handle medical waste?", a: "No. Sharps and biohazard waste have to go through your licensed medical waste service." },
      { q: "Can you come while we're closed on weekends?", a: "Often, yes. Put your hours in the form and John will tell you which windows are open." },
    ],
  },
  {
    path: "/fitness-studio-cleaning",
    nav: "Yoga and fitness studios",
    scene: "studio",
    kind: "Fitness studio",
    title: "Yoga & Fitness Studio Cleaning in San Francisco | SanFranCleaners",
    description:
      "Deep, scheduled cleaning for yoga, pilates and fitness studios in San Francisco and Daly City: floors, mirrors, bathrooms, showers and locker rooms. Before opening or after the last class.",
    h1: "Yoga and fitness studio cleaning",
    lead: "Floors, mirrors, showers and locker rooms, before the first class or after the last one.",
    why: {
      h: "A wipe between classes doesn't get the smell out",
      p: [
        "Your team mops between classes and it helps. But sweat gets into corners, under the mat racks and around the drains, and that's where the smell starts. Heated rooms get there faster.",
        "A scheduled deep pass once or twice a week gets to the places a five-minute turnover can't.",
      ],
    },
    does: [
      "Studio floor vacuumed, then mopped with a product that suits it",
      "Mirrors, from the floor to arm's reach",
      "Under and behind mat racks, props and benches",
      "Showers, drains and tile",
      "Bathrooms and changing rooms",
      "Front desk, cubbies and entry glass",
    ],
    doesnt: {
      h: "What stays with your team",
      items: ["Mats and props between classes", "Moving machines and heavy equipment", "Laundry and towels, unless we agree on it"],
    },
    rhythm: {
      h: "Match the visits to your class count",
      p: [
        "One room with a few classes a day can do well with a weekly visit. Daily heated classes, showers or two rooms usually call for two.",
        "Wood, rubber and vinyl need different care, and too much water ruins a sprung floor. Tell us what you have, and send the installer's care sheet if you still have it.",
      ],
    },
    faq: [
      { q: "Our first class is at 6 am. Can you still clean?", a: "Then late evening is the better slot. We finish with enough time for the floor to dry overnight." },
      { q: "Do you use strong-smelling products?", a: "We can stick to unscented or low-scent products. If you already have a brand your floor needs, we'll use that." },
      { q: "Do you clean the equipment?", a: "We wipe handles, frames and seats you can reach without taking anything apart. Maintenance stays with your equipment company." },
    ],
  },
  {
    path: "/salon-spa-cleaning",
    nav: "Salons and spas",
    scene: "salon",
    kind: "Salon or spa",
    title: "Salon & Spa Cleaning in San Francisco | SanFranCleaners",
    description:
      "After-hours cleaning for hair salons, med spas and day spas in San Francisco: floors, sinks, mirrors, treatment rooms and bathrooms, once or twice a week. Flat price after a walkthrough.",
    h1: "Salon and spa cleaning in San Francisco",
    lead: "Hair out of the corners, mirrors without streaks and treatment rooms that feel calm again.",
    why: {
      h: "Your team is there to see clients",
      p: [
        "Stylists sweep all day and still find hair behind the stations. In a spa, oil gets on the floor, wax ends up on the baseboards and nobody has time for the ceiling fan above the table.",
        "We do the full clean when the chairs are empty, so your team opens the door and starts.",
      ],
    },
    does: [
      "Floors, corners and behind the stations",
      "Mirrors, counters and station fronts",
      "Shampoo bowls and sink surrounds",
      "Treatment rooms: floors, surfaces, handles, light dusting",
      "Bathrooms and laundry corner",
      "Reception, retail shelves and front glass",
    ],
    doesnt: {
      h: "What stays with your team",
      items: ["Tools, brushes and implements that must be disinfected between clients", "Clearing drains and plumbing", "Needles, sharps and medical devices in med spas"],
    },
    rhythm: {
      h: "Plan around your slow day",
      p: [
        "Many salons close Sunday or Monday. One visit on that day, plus one midweek evening if you're busy, is a good start.",
        "Color stains and wax come off better the sooner they're treated. If you see a new one, leave a note and we'll start there.",
      ],
    },
    faq: [
      { q: "Do you clean med spas?", a: "Yes, the non-clinical part: reception, bathrooms, floors, surfaces in empty rooms. Devices, needles and medical waste stay with your clinical team." },
      { q: "Can you clean more than one location?", a: "Yes. If they're close together we can plan them as one route and quote them together." },
      { q: "Do you take care of towels?", a: "Not by default. If you have a washer on site and want it started or emptied during the visit, ask at the walkthrough." },
    ],
  },
];

const cleaningIncluded: QA = {
  q: "What's included in a house cleaning?",
  a: "Kitchen, bathrooms, bedrooms and living areas: dusting, surfaces, floors, sinks, toilets and showers. Bathrooms are never an extra. Inside the oven and inside the fridge are optional add-ons.",
};
const priceFinal: QA = {
  q: "Is the online price final?",
  a: "It's an estimate. The final price depends on your city, the size and condition of the home and what you need done. We send the exact price by text or email. Nothing is booked until you say yes.",
};
const recurring: QA = {
  q: "Do you offer recurring cleaning?",
  a: `Yes. Every two weeks saves ${PRICING.cleaning.frequency.biweekly * 100}% and weekly saves ${PRICING.cleaning.frequency.weekly * 100}% on every visit.`,
};
const types: QA = {
  q: "What's the difference between standard, deep and move-out?",
  a: "Standard keeps a lived-in home clean. Deep adds baseboards, door frames, built-up grime and the spots that get skipped. Move-out is a deep clean of an empty home, inside cabinets and closets included.",
};
const pay: QA = { q: "How do I pay?", a: "We send a secure card payment link through Stripe. Nothing is charged when you send a request." };
const homeOrNot: QA = {
  q: "Do I need to be home?",
  a: "No. Send us the door code or tell us where the key is, plus anything we should know about pets or alarms.",
};
const textUs: QA = { q: "Can I just text you?", a: `Yes. Text ${SITE.phoneDisplay} with your neighborhood, home size and what you need.` };

export const HOUSE_FAQ: QA[] = [cleaningIncluded, types, recurring, priceFinal, homeOrNot, pay, textUs];

export const HOME_PAGE_FAQ: QA[] = [
  OFFICE_FAQ[0],
  OFFICE_FAQ[1],
  { q: "How much does house cleaning cost?", a: `From $${PRICING.cleaning.base.studio} for a studio or one-bedroom, bathroom included. A two-bedroom starts at $${PRICING.cleaning.base.two} and a three-bedroom at $${PRICING.cleaning.base.three}. The calculator shows deep and move-out prices, and we confirm the final price before you book.` },
  recurring,
  { q: "Where do you work?", a: "Offices in San Francisco, Daly City, South San Francisco and nearby Peninsula cities. House cleaning across the Bay Area." },
  { q: "Who will I talk to?", a: "John, who runs SanFranCleaners. He does the walkthroughs, sends the prices and answers the phone. Experienced cleaners do the visits." },
  pay,
];

export const DEEP_FAQ: QA[] = [
  { q: "When do I need a deep clean?", a: "When it's been a few months, before a baby or guests arrive, after building work, or as the first visit before regular cleaning." },
  { q: "How long does it take?", a: "It depends on the size and condition of the home. A few photos of the kitchen and bathroom help us give you a realistic time with the price." },
  priceFinal,
  homeOrNot,
  pay,
];

export const MOVEOUT_FAQ: QA[] = [
  { q: "Should the place be empty?", a: "Yes, or close to it. Book the clean for after the movers leave and before you hand back the keys." },
  { q: "Will I get my deposit back?", a: "Nobody can promise that, because your landlord also looks at damage and wear. A clean unit with dated photos puts you in a much better position. Our deposit guide explains what California law says about cleaning charges." },
  { q: "Do you take away things I leave behind?", a: "No. Please have furniture and bags gone before we start." },
  priceFinal,
  pay,
];
