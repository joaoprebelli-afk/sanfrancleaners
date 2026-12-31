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
    short: "Stucco homes by the bay, with salt on the windows and sand in the entry",
    title: "House Cleaning in the Marina and Cow Hollow, San Francisco",
    description:
      "House and apartment cleaning in the Marina and Cow Hollow, with extra attention to salt film, window tracks and sandy entries. See the price for your home size online.",
    lead: "Houses and flats a few blocks from the water, where salt, sand and wind find a way in.",
    streets: ["Chestnut Street", "Union Street", "Lombard Street", "Fillmore Street", "Marina Boulevard"],
    homes: {
      h: "Homes near the water collect salt and sand",
      p: [
        "Much of the Marina is two-story stucco with the garage at street level and the living space upstairs. The stairs from the garage take most of the dirt, so we start there and work up.",
        "Wind off the bay leaves a film on windows and sills, and beach sand ends up in entry tile and floor vents. On a deep clean we do window tracks, sills and vents. After that, a visit every two weeks usually keeps it under control.",
      ],
    },
    focus: [
      { t: "Garage stairs and entry", d: "Vacuumed edge to edge, handrail wiped." },
      { t: "Sills and window tracks", d: "Salt film and grit removed on a deep clean." },
      { t: "Floor vents and corners", d: "Where the sand ends up after a windy week." },
    ],
    access: "Garages front most of the sidewalk here, so street parking is short. If you have a driveway or a guest space we can use during the visit, mention it when you book.",
    faq: [
      { q: "How often makes sense this close to the water?", a: "Every two weeks suits most homes here. If you keep the windows open or have a dog that goes to the beach, weekly keeps the floors from getting gritty." },
      { q: "Do you clean outside windows?", a: "Inside glass, sills and tracks are part of a deep clean. For outside glass above the ground floor you need a window company with the right ladders." },
    ],
    near: ["nob-hill-russian-hill", "noe-valley", "soma"],
  },
  {
    slug: "noe-valley",
    art: "broom",
    name: "Noe Valley",
    short: "Victorian and Edwardian rows, with a lot of trim to dust",
    title: "House Cleaning in Noe Valley, San Francisco",
    description:
      "House cleaning for Noe Valley Victorians and Edwardians: trim, baseboards, stairs and busy family kitchens. See the price for your home size online.",
    lead: "Row houses with a lot of trim, a lot of stairs and, often, a high chair in the kitchen.",
    streets: ["24th Street", "Church Street", "Castro Street", "Sanchez Street", "Clipper Street"],
    homes: {
      h: "Old houses have more edges to dust",
      p: [
        "Most homes here went up in the late 1800s and early 1900s, many of them just after the 1906 earthquake. That means picture rails, deep baseboards, paneled doors, radiators and stair spindles. All of it holds dust.",
        "A standard visit covers what you touch and walk on. A deep clean adds the trim, door frames and baseboards. In a house this age, one deep clean first makes every regular visit after it quicker.",
      ],
    },
    focus: [
      { t: "Trim and baseboards", d: "Picture rails, paneled doors and stair spindles on a deep clean." },
      { t: "Kitchen and high chairs", d: "Crumbs under the table, cabinet fronts, the floor around the trash." },
      { t: "Glass and doors at kid height", d: "Fingerprints on windows, handles and the oven door." },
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
    short: "Older apartment buildings, small kitchens and a lot of move-outs",
    title: "Apartment Cleaning in Nob Hill and Russian Hill, SF",
    description:
      "Apartment cleaning and move-out cleans in Nob Hill and Russian Hill, for studios, one-bedrooms and larger flats. See the price for your home size online.",
    lead: "Studios and one-bedrooms in older apartment buildings, and the move-outs between one lease and the next.",
    streets: ["Polk Street", "Hyde Street", "California Street", "Mason Street", "Larkin Street"],
    homes: {
      h: "Small apartments, a lot packed in",
      p: [
        "Many homes here are studios and one-bedrooms in older buildings. The kitchen is small and works hard, the bathroom has little air, and there's one closet for everything.",
        "In a small place, grease and steam build up faster than dust. We spend the most time on the stove, backsplash, shower and tile. For anyone leaving a lease, the move-out clean adds inside cabinets, drawers and closets.",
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
    title: "House Cleaning in the Sunset, Parkside and West Portal",
    description:
      "House cleaning for Sunset and Parkside row houses, with extra attention to moisture, window tracks and sand. See the price for your home size online.",
    lead: "Row houses that sit in the fog, with sand at the front door and damp in the corners.",
    streets: ["Irving Street", "Judah Street", "Noriega Street", "Taraval Street", "West Portal Avenue"],
    homes: {
      h: "Fog is the thing to clean for",
      p: [
        "Much of the Sunset was built between 1925 and 1950: attached stucco houses on 25-foot lots, garage below, living space above. They touch on both sides, so light and air come mostly from the front and back.",
        "Add fog and you get damp corners. Black spots on window tracks, behind the shower curtain and on the wall behind a bed are common. We clean them at every deep clean and tell you when a spot keeps coming back, because that's a ventilation problem and wiping won't fix it.",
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
    short: "Shared flats, dogs and small houses on steep streets",
    title: "House Cleaning in the Mission and Bernal Heights, SF",
    description:
      "Cleaning for Mission flats and Bernal Heights homes, shared apartments included: kitchens, bathrooms, pet hair and hallways. See the price for your home size online.",
    lead: "Edwardian flats, shared apartments and small houses up the hill.",
    streets: ["Valencia Street", "Mission Street", "24th Street", "Cortland Avenue", "Folsom Street"],
    homes: {
      h: "Shared flats need a neutral referee",
      p: [
        "A lot of Mission flats are three bedrooms with three schedules and one kitchen. A regular visit settles the argument about whose turn it is.",
        "For shared places we focus on the kitchen, bathroom, hallway and living room, and do bedrooms only if the person living there wants it. Bernal houses are smaller and hillier, often with a dog, so floors and the entry come first.",
      ],
    },
    focus: [
      { t: "Kitchen and shared bathroom", d: "Sink, stove, shower and floor, every visit." },
      { t: "Pet hair", d: "Couch edges, stairs and under the furniture you can move." },
      { t: "Hallway and stairs", d: "The part everyone uses and nobody owns." },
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
    short: "Lofts, condos and converted warehouses",
    title: "Loft & Condo Cleaning in SoMa, San Francisco",
    description:
      "Loft, condo and apartment cleaning in SoMa: open kitchens, concrete floors, ledges and glass. See the price for your home size online.",
    lead: "Lofts with one big room, and condos with a lot of glass.",
    streets: ["Folsom Street", "Howard Street", "Brannan Street", "Townsend Street", "2nd Street"],
    homes: {
      h: "Lofts are tall and open",
      p: [
        "In a loft there's no door to close on the kitchen. Cooking grease travels up to the mezzanine and dust settles on beams and ducts where you can see it from the bed.",
        "Polished concrete also shows every drip. We use a damp mop with little product, because too much leaves a haze. Reachable ledges and rails are part of a deep clean. Anything that needs a tall ladder isn't.",
      ],
    },
    focus: [
      { t: "Open kitchen", d: "Stove, hood and the cabinet tops you can see from upstairs." },
      { t: "Inside glass", d: "Fingerprints, sills and tracks. High panes need a window company." },
      { t: "Hard floors", d: "Concrete, wood or tile, vacuumed first and mopped with the right product." },
    ],
    access: "Many buildings need a fob, a name at the front desk or an elevator booking. Put us in touch with the property manager and we'll sort it out before the first visit.",
    faq: [
      { q: "Can you clean while I'm at work?", a: "Yes, once we've agreed how to get in: a fob, a code or the front desk, plus the alarm steps if you have one." },
      { q: "Is a loft priced as a studio?", a: "Pick the number of bedrooms and you'll see the estimate. If the loft is large, or has a mezzanine and two bathrooms, add that in the note so the final price is right." },
    ],
    near: ["mission-bernal-heights", "nob-hill-russian-hill", "south-san-francisco"],
  },
  {
    slug: "daly-city",
    art: "box",
    name: "Daly City",
    short: "Westlake row houses with busy kitchens",
    title: "House Cleaning in Daly City and Westlake",
    description:
      "House cleaning in Daly City and Westlake, for full houses with busy kitchens and shared bathrooms. Weekly, every two weeks or one time. See the price online.",
    lead: "Westlake's long rows of houses, often with a full family and one busy kitchen.",
    streets: ["Westlake", "Serramonte", "John Daly Boulevard", "Mission Street", "Gellert Boulevard"],
    homes: {
      h: "Full houses, busy kitchens",
      p: [
        "Henry Doelger built Westlake after World War II in long rows of boxy houses, with the garage under the living room. Many share the same few layouts, so we know where to start: upstairs at the back, finishing at the garage stairs.",
        "What changes is how many people live there. When four or five people share one kitchen and two bathrooms, a clean every week does more for you than one big clean a month.",
      ],
    },
    focus: [
      { t: "Kitchen, every surface", d: "Stove, hood, cabinet fronts and the floor under the table." },
      { t: "Bathrooms used by many", d: "Shower, toilet base, mirror and door handles." },
      { t: "Garage stairs", d: "Vacuumed step by step, handrail wiped." },
    ],
    access: "Most homes have a driveway. Leave it free for the visit if you can, or tell us where to park.",
    faq: [
      { q: "Is Daly City priced the same as San Francisco?", a: "The online estimate is the same. The final price can change with distance and the size of the job, and we send it before you book." },
      { q: "Do you go farther down the Peninsula?", a: "Yes, all the way to Palo Alto. We also clean across the bay in the East Bay." },
    ],
    near: ["sunset-west-portal", "south-san-francisco", "noe-valley"],
  },
  {
    slug: "south-san-francisco",
    art: "bucket",
    name: "South San Francisco",
    short: "Hillside family homes and older houses near Grand Avenue",
    title: "House Cleaning in South San Francisco",
    description:
      "House cleaning in South San Francisco, from Westborough and the hills to the streets around Grand Avenue. Weekly, every two weeks or one time, with prices online.",
    lead: "Family homes up in the hills, and older, smaller houses near Grand Avenue.",
    streets: ["Grand Avenue", "El Camino Real", "Westborough", "Linden Avenue", "Chestnut Avenue"],
    homes: {
      h: "Hillside homes and downtown bungalows",
      p: [
        "Up in Westborough and the hills you find family homes with several bathrooms and carpeted bedrooms. Downtown near Grand Avenue the houses are older and smaller, with wood floors and one bath.",
        "The estimate covers up to three bedrooms. For anything bigger, send the request with the number of rooms and we'll price it for you.",
      ],
    },
    focus: [
      { t: "Family bathrooms", d: "Shower, toilet base, mirror and floor in each one." },
      { t: "Carpeted bedrooms", d: "Vacuumed slowly, edges and closets included." },
      { t: "Wood floors", d: "Vacuumed first, then a damp mop, never a wet one." },
    ],
    access: "Tell us about gates, steep driveways and where to park, and which door you want us to use.",
    faq: [
      { q: "My house has four bedrooms. Can you clean it?", a: "Yes. The online estimate stops at three, so send the request with the number of bedrooms and bathrooms and we'll write back with a price." },
      { q: "Can you do only part of the house?", a: "Yes. Tell us which rooms matter most and we'll price those." },
    ],
    near: ["daly-city", "soma", "sunset-west-portal"],
  },
];

export const areaBySlug = (slug: string) => AREAS.find((a) => a.slug === slug)!;
