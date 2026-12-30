import type { QA } from "@/components/site/Faq";
import { PRICING } from "@/lib/estimate";
import type { ArtName } from "@/components/art/Art";

export type AreaSlug =
  | "marina-cow-hollow"
  | "noe-valley"
  | "nob-hill-russian-hill"
  | "sunset-west-portal"
  | "mission-bernal-heights"
  | "soma"
  | "daly-city"
  | "south-san-francisco";

export type Area = {
  slug: AreaSlug;
  art: ArtName;
  name: string;
  short: string;
  title: string;
  description: string;
  lead: string;
  streets: string[];
  homes: { h: string; p: string[] };
  offices: { h: string; p: string[] };
  focus: { t: string; d: string }[];
  access: string;
  faq: QA[];
  near: AreaSlug[];
};

export const AREAS: Area[] = [
  {
    slug: "marina-cow-hollow",
    art: "spray",
    name: "Marina and Cow Hollow",
    short: "Stucco homes by the bay, studios and spas on Chestnut and Union",
    title: "House & Office Cleaning in the Marina and Cow Hollow, SF",
    description:
      "Cleaning for Marina and Cow Hollow homes, and for the studios, spas and dental offices on Chestnut and Union Street. House prices online, office quotes after a 10-minute walkthrough.",
    lead: "Homes a few blocks from the water, and the studios, spas and practices along Chestnut and Union.",
    streets: ["Chestnut Street", "Union Street", "Lombard Street", "Fillmore Street", "Marina Boulevard"],
    homes: {
      h: "Homes near the water collect salt and sand",
      p: [
        "Much of the Marina is two-story stucco with the garage at street level and the living space upstairs. The stairs from the garage take most of the dirt, so we start there and work up.",
        "Wind off the bay leaves a film on windows and sills, and beach sand ends up in entry tile and floor vents. On a deep clean we do window tracks, sills and vents. After that, a visit every two weeks usually keeps it under control.",
      ],
    },
    offices: {
      h: "Studios and spas open early and close late",
      p: [
        "Chestnut and Union are full of ground-floor businesses where clients take their shoes off: yoga and barre, facials, massage, dental. People notice the floor and the bathroom before anything else.",
        "We clean before the first class or after the last appointment. Tell us your opening hours in the quote form and we'll plan around them.",
      ],
    },
    focus: [
      { t: "Garage stairs and entry", d: "Vacuumed edge to edge, handrail wiped." },
      { t: "Sills and window tracks", d: "Salt film and grit removed on a deep clean." },
      { t: "Changing rooms and showers", d: "Drains, benches and corners, for studios and spas." },
    ],
    access: "Garages front most of the sidewalk here, so street parking is short. If you have a driveway or a guest space we can use during the visit, mention it when you book.",
    faq: [
      { q: "Can you clean a studio between classes?", a: "A full clean needs an empty room. We come before you open, after you close, or on your quiet day. Your team keeps handling the quick wipe-down between classes." },
      { q: "Do you clean outside windows?", a: "Inside glass, sills and tracks are part of a deep clean. For outside glass above the ground floor you need a window company with the right ladders." },
    ],
    near: ["nob-hill-russian-hill", "noe-valley", "soma"],
  },
  {
    slug: "noe-valley",
    art: "broom",
    name: "Noe Valley",
    short: "Victorian and Edwardian rows, small practices on 24th Street",
    title: "House & Office Cleaning in Noe Valley, San Francisco",
    description:
      "House cleaning for Noe Valley Victorians and Edwardians, and after-hours cleaning for the dental offices, salons and shops on 24th Street. See house prices online.",
    lead: "Row houses with a lot of trim, and the small practices, salons and shops along 24th Street.",
    streets: ["24th Street", "Church Street", "Castro Street", "Sanchez Street", "Clipper Street"],
    homes: {
      h: "Old houses have more edges to dust",
      p: [
        "Most homes here went up in the late 1800s and early 1900s, many of them just after the 1906 earthquake. That means picture rails, deep baseboards, paneled doors, radiators and stair spindles. All of it holds dust.",
        "A standard visit covers what you touch and walk on. A deep clean adds the trim, door frames and baseboards. In a house this age, one deep clean first makes every regular visit after it quicker.",
      ],
    },
    offices: {
      h: "Waiting rooms full of families",
      p: [
        "24th Street has dentists, orthodontists, pediatric practices and salons within a few blocks. With kids in the waiting room, chairs, low tables and the bathroom need more than a quick pass.",
        "Some offices are upstairs with no elevator. We ask about stairs in the quote so there's a plan for getting equipment up quietly.",
      ],
    },
    focus: [
      { t: "Trim and baseboards", d: "Picture rails, paneled doors and stair spindles on a deep clean." },
      { t: "Kitchen and high chairs", d: "Crumbs under the table, cabinet fronts, the floor around the trash." },
      { t: "Waiting rooms", d: "Chairs, low tables, door handles and glass at kid height." },
    ],
    access: "The side streets are steep and driveways are narrow. A note about where to load, and which door to use, saves time on the first visit.",
    faq: [
      { q: "We have a baby. Can you use products we choose?", a: "Yes. Leave out the products you want used, or tell us which ones to avoid, and we'll put it in the notes for every visit." },
      { q: "Do you clean around nap time?", a: "Tell us the window that works and we'll start in the rooms farthest away. We confirm the time with you before each booking." },
    ],
    near: ["mission-bernal-heights", "sunset-west-portal", "marina-cow-hollow"],
  },
  {
    slug: "nob-hill-russian-hill",
    art: "keys",
    name: "Nob Hill and Russian Hill",
    short: "Apartment buildings, move-outs and ground-floor offices",
    title: "Apartment & Office Cleaning in Nob Hill and Russian Hill, SF",
    description:
      "Apartment cleaning, move-out cleans and small office cleaning in Nob Hill and Russian Hill. Studio and one-bedroom prices online, office quotes after a short walkthrough.",
    lead: "Studios and one-bedrooms in older apartment buildings, move-outs, and the offices tucked in below them.",
    streets: ["Polk Street", "Hyde Street", "California Street", "Mason Street", "Larkin Street"],
    homes: {
      h: "Small apartments, a lot packed in",
      p: [
        "Many homes here are studios and one-bedrooms in older buildings. The kitchen is small and works hard, the bathroom has little air, and there's one closet for everything.",
        "In a small place, grease and steam build up faster than dust. We spend the most time on the stove, backsplash, shower and tile. For anyone leaving a lease, the move-out clean adds inside cabinets, drawers and closets.",
      ],
    },
    offices: {
      h: "Offices inside residential buildings",
      p: [
        "Nob Hill has practices, studios and small companies on the ground floor of apartment buildings. Neighbors live upstairs, so late-evening vacuuming can be a problem.",
        "We check the building's quiet hours at the walkthrough and pick a time that works for your lease and the people above you.",
      ],
    },
    focus: [
      { t: "Stove, hood and backsplash", d: "Degreased, rinsed and dried." },
      { t: "Shower and tile", d: "Soap film, grout lines and the fan cover." },
      { t: "Empty-unit details", d: "Inside cabinets, drawers and closets on a move-out." },
    ],
    access: "Parking on the hill is tight at any hour. Buildings with a loading zone, a freight elevator or a front desk make it easier, so send us the building's rules if there are any.",
    faq: [
      { q: "Does my building need anything from you first?", a: "Some buildings ask for a name, a time window or an elevator booking. Ask your manager and forward us the message. We'll tell you before you book if we can't meet a requirement." },
      { q: "How much is a studio?", a: `The estimate starts at $${PRICING.cleaning.base.studio} for a standard clean, bathroom included. A one-bedroom starts at $${PRICING.cleaning.base.one}. The house cleaning page shows deep and move-out prices too.` },
    ],
    near: ["marina-cow-hollow", "soma", "mission-bernal-heights"],
  },
  {
    slug: "sunset-west-portal",
    art: "pane",
    name: "Sunset, Parkside and West Portal",
    short: "Row houses over the garage, fog, sand and moisture",
    title: "House & Office Cleaning in the Sunset, Parkside and West Portal",
    description:
      "House cleaning for Sunset and Parkside row houses, with extra attention to moisture and sand, plus office cleaning on Irving, Taraval and West Portal Avenue.",
    lead: "Row houses that sit in the fog, and the neighborhood offices on Irving, Taraval, Noriega and West Portal Avenue.",
    streets: ["Irving Street", "Judah Street", "Noriega Street", "Taraval Street", "West Portal Avenue"],
    homes: {
      h: "Fog is the thing to clean for",
      p: [
        "Much of the Sunset was built between 1925 and 1950: attached stucco houses on 25-foot lots, garage below, living space above. They touch on both sides, so light and air come mostly from the front and back.",
        "Add fog and you get damp corners. Black spots on window tracks, behind the shower curtain and on the wall behind a bed are common. We clean them at every deep clean and tell you when a spot keeps coming back, because that's a ventilation problem and wiping won't fix it.",
      ],
    },
    offices: {
      h: "Neighborhood practices with steady traffic",
      p: [
        "Dentists, acupuncturists, tutoring centers and salons fill the ground floors along the streetcar lines. Wet shoes and sand come in with every client for a good part of the year.",
        "For most of these, floors and entry glass are the reason to go from once a week to twice.",
      ],
    },
    focus: [
      { t: "Window tracks and corners", d: "Moisture spots wiped down and dried." },
      { t: "Bathroom walls and ceiling edge", d: "Where steam settles in rooms without a window." },
      { t: "Entry floors", d: "Sand vacuumed before mopping, so it doesn't scratch." },
    ],
    access: "Parking is easier here than downtown. The tunnel entrance and the garage often have separate locks, so tell us which one to use.",
    faq: [
      { q: "Can you get rid of mold?", a: "We clean light surface mildew on tile, glass and window tracks. Anything large, soft or coming back through the paint needs a mold specialist, and we'll say so." },
      { q: "Do you clean the garage level?", a: "The stairs and entry, yes. If the lower level has a finished room or a second bathroom, add it to your request so the price is right." },
    ],
    near: ["daly-city", "noe-valley", "marina-cow-hollow"],
  },
  {
    slug: "mission-bernal-heights",
    art: "sponge",
    name: "Mission and Bernal Heights",
    short: "Shared flats, storefront studios and shops",
    title: "House & Office Cleaning in the Mission and Bernal Heights, SF",
    description:
      "Cleaning for Mission flats and Bernal Heights homes, shared apartments included, plus studios, salons and small offices on Valencia, Mission, 24th and Cortland.",
    lead: "Edwardian flats, shared apartments, and the shops, studios and small offices on Valencia, 24th and Cortland.",
    streets: ["Valencia Street", "Mission Street", "24th Street", "Cortland Avenue", "Folsom Street"],
    homes: {
      h: "Shared flats need a neutral referee",
      p: [
        "A lot of Mission flats are three bedrooms with three schedules and one kitchen. A regular visit settles the argument about whose turn it is.",
        "For shared places we focus on the kitchen, bathroom, hallway and living room, and do bedrooms only if the person living there wants it. Bernal houses are smaller and hillier, often with a dog, so floors and the entry come first.",
      ],
    },
    offices: {
      h: "Storefronts where the window is the sign",
      p: [
        "On Valencia and Cortland, people decide to come in by looking through the glass. Fingerprints on the door and dust on the display do more harm than a scuffed back office.",
        "We put the front glass, the counter and the bathroom at the top of the list, then floors, then the back room.",
      ],
    },
    focus: [
      { t: "Kitchen and shared bathroom", d: "Sink, stove, shower and floor, every visit." },
      { t: "Pet hair", d: "Couch edges, stairs and under the furniture you can move." },
      { t: "Front door and display glass", d: "Clean before you open." },
    ],
    access: "The Mission has street sweeping and busy bike lanes, so we plan the start time around the signs on your block.",
    faq: [
      { q: "Can roommates split the bill?", a: "One person books and pays the card link. How you split it is up to the house." },
      { q: "Do we need to tidy up first?", a: "Clear the dishes and pick up clothes if you can. The less we move, the more we clean." },
    ],
    near: ["noe-valley", "soma", "nob-hill-russian-hill"],
  },
  {
    slug: "soma",
    art: "bucket",
    name: "SoMa",
    short: "Open-plan offices, lofts and converted warehouses",
    title: "Office & Loft Cleaning in SoMa, San Francisco",
    description:
      "Once or twice a week office cleaning in SoMa, planned around the days your team is in, plus loft and condo cleaning. Flat price after a 10-minute walkthrough.",
    lead: "Open-plan offices that fill up midweek, and the lofts and condos around them.",
    streets: ["Folsom Street", "Howard Street", "Brannan Street", "Townsend Street", "2nd Street"],
    homes: {
      h: "Lofts are tall and open",
      p: [
        "In a loft there's no door to close on the kitchen. Cooking grease travels up to the mezzanine and dust settles on beams and ducts where you can see it from the bed.",
        "Polished concrete also shows every drip. We use a damp mop with little product, because too much leaves a haze. Reachable ledges and rails are part of a deep clean. Anything that needs a tall ladder isn't.",
      ],
    },
    offices: {
      h: "Clean after the busy days",
      p: [
        "If your team is mostly in Tuesday to Thursday, a Friday clean leaves you with two messy days in the middle of the week. Tuesday night and Thursday night work better for many small offices.",
        "We look at which days people really come in, then set one or two visits. Kitchens, bathrooms, phone booths and glass meeting rooms get the most attention.",
      ],
    },
    focus: [
      { t: "Kitchenette", d: "Counters, sink, microwave, fridge handles and the coffee corner." },
      { t: "Glass rooms and phone booths", d: "Fingerprints, table tops and door pulls." },
      { t: "Hard floors", d: "Concrete, wood or tile, vacuumed first and mopped with the right product." },
    ],
    access: "Many buildings need a badge, an after-hours list or a freight elevator. Put us in touch with the property manager and we'll sort it out before the first visit.",
    faq: [
      { q: "Can you work without anyone from our team there?", a: "Yes, once you've agreed how we get in: a badge, a code or a key, plus the alarm steps. We write it down at the walkthrough." },
      { q: "Do you restock supplies?", a: "We put out the paper, soap and liners you keep on site, and tell you when something is running low." },
    ],
    near: ["mission-bernal-heights", "nob-hill-russian-hill", "south-san-francisco"],
  },
  {
    slug: "daly-city",
    art: "box",
    name: "Daly City",
    short: "Westlake homes, practices near the shopping centers",
    title: "House & Office Cleaning in Daly City and Westlake",
    description:
      "House cleaning in Daly City and Westlake, and once or twice a week cleaning for dental offices, studios and small businesses. House prices online, office quotes after a walkthrough.",
    lead: "Westlake's long rows of houses, and the practices, studios and offices near the shopping centers.",
    streets: ["Westlake", "Serramonte", "John Daly Boulevard", "Mission Street", "Gellert Boulevard"],
    homes: {
      h: "Full houses, busy kitchens",
      p: [
        "Henry Doelger built Westlake after World War II in long rows of boxy houses, with the garage under the living room. Many share the same few layouts, so we know where to start: upstairs at the back, finishing at the garage stairs.",
        "What changes is how many people live there. When four or five people share one kitchen and two bathrooms, a clean every week does more for you than one big clean a month.",
      ],
    },
    offices: {
      h: "Big dental offices, heated studios",
      p: [
        "Practices near the Westlake and Serramonte shopping centers often have several providers and long hours. Reception and bathrooms wear out faster than the rest.",
        "Fitness studios with heated rooms and showers need a scrub on a schedule. We cover floors, locker rooms and bathrooms, twice a week if classes run daily.",
      ],
    },
    focus: [
      { t: "Kitchen, every surface", d: "Stove, hood, cabinet fronts and the floor under the table." },
      { t: "Bathrooms used by many", d: "Shower, toilet base, mirror and door handles." },
      { t: "Locker rooms", d: "Benches, floors, drains and showers for studios." },
    ],
    access: "Most homes have a driveway, and shopping-center offices have a lot. For offices inside a center, check if the property has rules for after-hours work.",
    faq: [
      { q: "Is Daly City priced the same as San Francisco?", a: "The online estimate is the same. The final price can change with distance and the size of the job, and we send it before you book." },
      { q: "Do you go farther down the Peninsula?", a: "Yes. House cleaning covers the Bay Area. For offices we take San Francisco, Daly City, South San Francisco and nearby cities, so ask." },
    ],
    near: ["sunset-west-portal", "south-san-francisco", "noe-valley"],
  },
  {
    slug: "south-san-francisco",
    art: "bucket",
    name: "South San Francisco",
    short: "Grand Avenue, Westborough and offices off El Camino",
    title: "Office & House Cleaning in South San Francisco",
    description:
      "Small office cleaning in South San Francisco once or twice a week: Grand Avenue, Westborough and El Camino Real. House cleaning too, with prices online.",
    lead: "Real estate, dental and professional offices on Grand Avenue, in Westborough and along El Camino Real, plus the homes around them.",
    streets: ["Grand Avenue", "El Camino Real", "Westborough", "Linden Avenue", "Chestnut Avenue"],
    homes: {
      h: "Hillside homes and downtown bungalows",
      p: [
        "Up in Westborough and the hills you find family homes with several bathrooms and carpeted bedrooms. Downtown near Grand Avenue the houses are older and smaller, with wood floors and one bath.",
        "The estimate covers up to three bedrooms. For anything bigger, send the request with the number of rooms and we'll price it for you.",
      ],
    },
    offices: {
      h: "The offices behind the big campuses",
      p: [
        "The city counts more than 250 biotech companies, with the big campuses out east of 101. We don't clean labs. We clean the offices that work around them: accountants, clinics, real estate, insurance, small company suites.",
        "These are often 1,000 to 3,000 square feet with one or two bathrooms and a reception area. Once a week is enough for many of them. Offices with walk-in clients tend to need two.",
      ],
    },
    focus: [
      { t: "Reception and meeting room", d: "Ready for the first client of the day." },
      { t: "Carpet and entry mats", d: "Vacuumed slowly, edges included." },
      { t: "Bathrooms", d: "Cleaned, dried and restocked with your supplies." },
    ],
    access: "Office parks and shopping centers here usually have parking and a manager who controls the lights and alarm. We ask for that contact at the walkthrough.",
    faq: [
      { q: "Do you clean labs or clean rooms?", a: "No. Those need trained crews and special procedures. We clean the front office, meeting rooms, kitchens and bathrooms." },
      { q: "Our office is small. Is it worth it?", a: "Yes. Small offices are who we look for: one floor, one or two bathrooms, once or twice a week." },
    ],
    near: ["daly-city", "soma", "sunset-west-portal"],
  },
];

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug)!;
