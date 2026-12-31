import type { QA } from "@/components/site/Faq";
import { PRICING } from "@/lib/estimate";
import { SITE } from "@/lib/site";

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
  { q: "How much does house cleaning cost?", a: `From $${PRICING.cleaning.base.studio} for a studio, bathroom included. A one-bedroom starts at $${PRICING.cleaning.base.one}, a two-bedroom starts at $${PRICING.cleaning.base.two} and a three-bedroom at $${PRICING.cleaning.base.three}. The calculator shows deep and move-out prices, and we confirm the final price before you book.` },
  recurring,
  { q: "Where do you work?", a: "San Francisco and the Peninsula, from Daly City to Palo Alto, and the East Bay. If you're somewhere else in the Bay Area, send your ZIP and we'll tell you." },
  { q: "Who will I talk to?", a: "John, who runs SanFranCleaners. He answers your texts and sends the prices. Experienced cleaners do the visits." },
  homeOrNot,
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
