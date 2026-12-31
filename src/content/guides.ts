export type GuideMeta = { path: string; name: string; title: string; description: string; blurb: string; minutes: number };

export const GUIDES: GuideMeta[] = [
  {
    path: "/guides/move-out-cleaning-deposit-california",
    name: "Move-out cleaning and your deposit in California",
    title: "Move-Out Cleaning and Your Security Deposit in California | SanFranCleaners",
    description: "What a California landlord can charge for cleaning, the 21-day rule, the photo requirement, and a room-by-room list for handing back a San Francisco apartment.",
    blurb: "What a landlord can charge for cleaning, and a room-by-room list before you hand back the keys.",
    minutes: 6,
  },
  {
    path: "/guides/house-cleaning-prices-san-francisco",
    name: "Our house cleaning prices in San Francisco, explained",
    title: "House Cleaning Prices in San Francisco, Explained | SanFranCleaners",
    description: "Every SanFranCleaners house cleaning price in one table: standard, deep and move-out, by home size, with weekly and biweekly discounts and what changes the total.",
    blurb: "Every price in one table, what moves it up or down, and how to pay less per visit.",
    minutes: 3,
  },
];

export const guide = (path: string) => GUIDES.find((g) => g.path === path)!;
