import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AREAS } from "@/content/areas";
import { GUIDES } from "@/content/guides";
import { SITE, smsHref, telHref } from "@/lib/site";

const NAV = [
  { to: "/office-cleaning", label: "Office cleaning" },
  { to: "/house-cleaning", label: "House cleaning" },
  { to: "/areas", label: "Areas" },
  { to: "/guides", label: "Guides" },
];

const SERVICES = [
  { to: "/office-cleaning", label: "Office cleaning" },
  { to: "/dental-office-cleaning", label: "Dental offices" },
  { to: "/fitness-studio-cleaning", label: "Yoga and fitness studios" },
  { to: "/salon-spa-cleaning", label: "Salons and spas" },
  { to: "/house-cleaning", label: "House cleaning" },
  { to: "/deep-cleaning", label: "Deep cleaning" },
  { to: "/move-out-cleaning", label: "Move-out cleaning" },
];

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-sun" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="wrap flex h-[62px] items-center justify-between gap-3">
        <Link to="/" aria-label="SanFranCleaners home" onClick={() => setOpen(false)} className="heading text-[23px] text-slate sm:text-[27px]">
          SanFranCleaners
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-7 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) => `py-2 text-[17px] font-semibold text-slate decoration-2 underline-offset-[6px] hover:underline ${isActive ? "underline" : ""}`}
            >
              {n.label}
            </NavLink>
          ))}
          <a href={smsHref()} className="py-2 text-[17px] font-bold text-slate">
            Text {SITE.phoneDisplay}
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label={open ? "Close menu" : "Open menu"}
          className="-mr-2 min-h-[44px] px-2 text-[17px] font-bold text-slate underline decoration-2 underline-offset-[6px] lg:hidden"
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="wrap max-h-[calc(100dvh-62px)] overflow-y-auto pb-7 lg:hidden">
          <ul>
            {[...SERVICES, ...NAV.slice(2)].map((n) => (
              <li key={n.to}>
                <Link to={n.to} onClick={() => setOpen(false)} className="heading flex min-h-[50px] items-center text-[25px] text-slate">
                  {n.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-5 grid grid-cols-2 gap-3">
            <Link to="/quote" onClick={() => setOpen(false)} className="btn-signal px-3">
              Get a quote
            </Link>
            <a href={smsHref()} className="btn-ghost px-3">
              Text John
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

const FootList = ({ title, items }: { title: string; items: { to: string; label: string }[] }) => (
  <div>
    <p className="heading text-[20px]">{title}</p>
    <ul className="mt-2 text-[16px]">
      {items.map((n) => (
        <li key={n.to}>
          <Link to={n.to} className="inline-block py-1.5 underline-offset-4 hover:underline">
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => (
  <footer className="overflow-hidden bg-sun pt-14 text-slate">
    <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
      <div>
        <p className="max-w-[22ch] text-[19px] font-semibold leading-snug">Office and house cleaning in San Francisco and nearby. Run by John.</p>
        <ul className="mt-4 text-[17px]">
          <li>
            <a href={smsHref()} className="inline-block py-1.5 font-bold">
              Text {SITE.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={telHref} className="inline-block py-1.5 underline-offset-4 hover:underline">
              Call the same number
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="inline-block break-all py-1.5 underline-offset-4 hover:underline">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
      <FootList title="Services" items={SERVICES} />
      <FootList title="Areas" items={AREAS.map((a) => ({ to: `/areas/${a.slug}`, label: a.name }))} />
      <FootList title="Guides" items={GUIDES.map((g) => ({ to: g.path, label: g.name }))} />
    </div>
    <p className="wrap mt-12 text-[15px]">© {new Date().getFullYear()} SanFranCleaners, San Francisco, California</p>
    <p aria-hidden className="heading mt-3 whitespace-nowrap text-center text-[11.2vw] leading-[0.95] max-lg:pb-[84px]">
      SanFranCleaners
    </p>
  </footer>
);

/** Phone-width action bar, edge to edge. Pages with the price calculator bring their own bar, so they turn this one off. */
const ActionBar = ({ to, label }: { to: string; label: string }) => {
  const main = "flex min-h-[58px] items-center justify-center bg-slate px-4 text-[18px] font-bold text-white";
  return (
    <div className="no-print fixed inset-x-0 bottom-0 z-30 grid grid-cols-[2fr_3fr] bg-slate lg:hidden" style={{ paddingBottom: "var(--safe-bottom)" }}>
      <a href={smsHref()} className="flex min-h-[58px] items-center justify-center bg-soap px-4 text-[18px] font-bold text-slate">
        Text John
      </a>
      {to.startsWith("#") ? (
        <a href={to} className={main}>
          {label}
        </a>
      ) : (
        <Link to={to} className={main}>
          {label}
        </Link>
      )}
    </div>
  );
};

type LayoutProps = { children: React.ReactNode; action?: string; actionLabel?: string };

const Layout = ({ children, action, actionLabel = "Get a quote" }: LayoutProps) => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
      Skip to content
    </a>
    <Header />
    <main id="main">{children}</main>
    <Footer />
    {action && <ActionBar to={action} label={actionLabel} />}
  </>
);

export default Layout;
