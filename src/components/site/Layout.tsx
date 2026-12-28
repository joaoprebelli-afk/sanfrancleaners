import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import mark from "@/assets/mark.webp";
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

const Wordmark = () => (
  <span className="flex items-center gap-2">
    <img src={mark} alt="" width={36} height={36} className="h-9 w-9 rounded-[9px] bg-slate p-1" />
    <span className="whitespace-nowrap text-[18px] font-bold tracking-[-0.02em] text-slate">
      SanFran<span className="text-concrete">Cleaners</span>
    </span>
  </span>
);

const Header = () => {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-40 bg-white" style={{ paddingTop: "env(safe-area-inset-top)" }}>
      <div className="wrap flex h-[60px] items-center justify-between gap-3">
        <Link to="/" aria-label="SanFranCleaners home" onClick={() => setOpen(false)}>
          <Wordmark />
        </Link>
        <nav aria-label="Main" className="hidden items-center gap-6 lg:flex">
          {NAV.map((n) => (
            <NavLink
              key={n.to}
              to={n.to}
              className={({ isActive }) => `text-[16px] font-medium ${isActive ? "text-slate" : "text-concrete hover:text-slate"}`}
            >
              {n.label}
            </NavLink>
          ))}
          <a href={telHref} className="text-[16px] font-semibold text-slate">
            {SITE.phoneDisplay}
          </a>
          <Link to="/quote" className="inline-flex min-h-[42px] items-center rounded-full bg-signal px-5 text-[15px] font-bold text-slate">
            Get a quote
          </Link>
        </nav>
        <div className="flex items-center gap-1 lg:hidden">
          <a href={telHref} aria-label={`Call ${SITE.phoneDisplay}`} className="inline-flex min-h-[44px] items-center gap-1.5 whitespace-nowrap rounded-full bg-fog px-4 text-[15px] font-semibold text-slate">
            <Phone className="h-4 w-4" /> Call
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            className="flex h-11 w-11 items-center justify-center rounded-full text-slate"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="mobile-nav" aria-label="Main" className="wrap max-h-[calc(100dvh-60px)] overflow-y-auto pb-6 lg:hidden">
          <ul>
            {[...SERVICES, ...NAV.slice(2)].map((n) => (
              <li key={n.to} className="border-b border-line">
                <Link to={n.to} onClick={() => setOpen(false)} className="flex min-h-[54px] items-center text-[19px] font-medium text-slate">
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
              <MessageCircle className="h-5 w-5" /> Text us
            </a>
          </div>
        </nav>
      )}
    </header>
  );
};

const FootList = ({ title, items }: { title: string; items: { to: string; label: string }[] }) => (
  <div>
    <p className="text-[16px] font-semibold">{title}</p>
    <ul className="mt-3 space-y-0.5 text-[15px] text-white/75">
      {items.map((n) => (
        <li key={n.to}>
          <Link to={n.to} className="inline-block py-1.5 hover:text-white">
            {n.label}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);

const Footer = () => (
  <footer className="bg-slate pb-32 pt-14 text-white lg:pb-12">
    <div className="wrap grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1.2fr]">
      <div>
        <p className="heading text-[26px]">SanFranCleaners</p>
        <p className="mt-2 max-w-xs text-[15px] text-white/75">Office and house cleaning in San Francisco and nearby. Run by John, who picks up the phone.</p>
        <ul className="mt-5 space-y-0.5 text-[16px]">
          <li>
            <a href={telHref} className="inline-block py-1.5 font-semibold text-lamp">
              {SITE.phoneDisplay}
            </a>
          </li>
          <li>
            <a href={`mailto:${SITE.email}`} className="inline-block break-all py-1.5 text-white/75 hover:text-white">
              {SITE.email}
            </a>
          </li>
        </ul>
      </div>
      <FootList title="Services" items={SERVICES} />
      <FootList title="Areas" items={AREAS.map((a) => ({ to: `/areas/${a.slug}`, label: a.name }))} />
      <FootList title="Guides" items={GUIDES.map((g) => ({ to: g.path, label: g.name }))} />
    </div>
    <p className="wrap mt-12 text-[14px] text-white/60">© {new Date().getFullYear()} SanFranCleaners, San Francisco, California</p>
  </footer>
);

/** Phone-width action bar. Pages with the price calculator bring their own bar, so they turn this one off. */
const ActionBar = ({ to, label }: { to: string; label: string }) => (
  <div className="no-print fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white pb-safe lg:hidden">
    <div className="wrap grid grid-cols-[auto_1fr] gap-3 pt-3">
      <a href={smsHref()} className="btn-ghost min-h-[48px] px-5">
        <MessageCircle className="h-5 w-5" /> Text
      </a>
      {to.startsWith("#") ? (
        <a href={to} className="btn-signal min-h-[48px]">
          {label}
        </a>
      ) : (
        <Link to={to} className="btn-signal min-h-[48px]">
          {label}
        </Link>
      )}
    </div>
  </div>
);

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
