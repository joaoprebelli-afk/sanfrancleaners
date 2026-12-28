import { Route, Routes } from "react-router-dom";
import Index from "./pages/Index";
import OfficeCleaning from "./pages/OfficeCleaning";
import Niche from "./pages/Niche";
import HouseCleaning from "./pages/HouseCleaning";
import HouseExtra from "./pages/HouseExtra";
import Areas from "./pages/Areas";
import AreaPage from "./pages/AreaPage";
import Guides from "./pages/Guides";
import HowOften from "./pages/guides/HowOften";
import OfficeChecklist from "./pages/guides/OfficeChecklist";
import MoveOutDeposit from "./pages/guides/MoveOutDeposit";
import HousePrices from "./pages/guides/HousePrices";
import Quote from "./pages/Quote";
import Estimate from "./pages/Estimate";
import JunkRemoval from "./pages/JunkRemoval";
import GarageCleanout from "./pages/GarageCleanout";
import NotFound from "./pages/NotFound";
import { AREAS } from "./content/areas";
import { NICHES } from "./content/services";

type Page = { path: string; el: React.ReactElement; sitemap?: boolean };

/** One list drives the router, the prerender and sitemap.xml (see scripts/prerender.mjs). */
export const PAGES: Page[] = [
  { path: "/", el: <Index /> },
  { path: "/office-cleaning", el: <OfficeCleaning /> },
  ...NICHES.map((n) => ({ path: n.path, el: <Niche key={n.path} n={n} /> })),
  { path: "/house-cleaning", el: <HouseCleaning /> },
  { path: "/deep-cleaning", el: <HouseExtra key="deep" page="deep" /> },
  { path: "/move-out-cleaning", el: <HouseExtra key="moveout" page="moveout" /> },
  { path: "/areas", el: <Areas /> },
  ...AREAS.map((a) => ({ path: `/areas/${a.slug}`, el: <AreaPage key={a.slug} a={a} /> })),
  { path: "/guides", el: <Guides /> },
  { path: "/guides/how-often-to-clean-an-office", el: <HowOften /> },
  { path: "/guides/office-cleaning-checklist", el: <OfficeChecklist /> },
  { path: "/guides/move-out-cleaning-deposit-california", el: <MoveOutDeposit /> },
  { path: "/guides/house-cleaning-prices-san-francisco", el: <HousePrices /> },
  { path: "/quote", el: <Quote /> },
  // Not in the menu since the move to cleaning only. Kept live until John decides what to do with them.
  { path: "/junk-removal", el: <JunkRemoval /> },
  { path: "/garage-cleanout", el: <GarageCleanout /> },
  { path: "/estimate", el: <Estimate />, sitemap: false },
];

export const PRERENDER_PATHS = [...PAGES.map((p) => p.path), "/404"];
export const SITEMAP_PATHS = PAGES.filter((p) => p.sitemap !== false).map((p) => p.path);

const AppRoutes = () => (
  <Routes>
    {PAGES.map((p) => (
      <Route key={p.path} path={p.path} element={p.el} />
    ))}
    <Route path="*" element={<NotFound />} />
  </Routes>
);

export default AppRoutes;
