import { Fragment } from "react";
import { Link } from "react-router-dom";
import { Art, Foam, type ArtName } from "@/components/art/Art";

export type Crumb = { to: string; label: string };

export const Crumbs = ({ items, here }: { items: Crumb[]; here: string }) => (
  <nav aria-label="Breadcrumb" className="text-[15px] font-semibold">
    {[{ to: "/", label: "Home" }, ...items].map((c) => (
      <Fragment key={c.to}>
        <Link to={c.to} className="inline-block py-2 underline underline-offset-4">
          {c.label}
        </Link>
        <span aria-hidden className="px-2 opacity-60">
          /
        </span>
      </Fragment>
    ))}
    <span aria-current="page">{here}</span>
  </nav>
);

const TONES = { sun: "bg-sun text-slate", soap: "bg-soap text-slate", ink: "bg-slate text-white" };

type Props = {
  tone: keyof typeof TONES;
  art: ArtName;
  title: string;
  lead: string;
  crumbs?: Crumb[];
  here: string;
  /** Color of the section that follows, for the foam line. */
  next?: string;
  children?: React.ReactNode;
};

/** Page opener: a flat color field, the words, and one thing from the cleaning cupboard standing in the foam. */
const PageHero = ({ tone, art, title, lead, crumbs, here, next = "text-white", children }: Props) => (
  <section className={TONES[tone]}>
    <div className="wrap grid pt-4 sm:pt-7 lg:grid-cols-[1.25fr_1fr] lg:gap-10">
      <div className="lg:pb-16">
        <Crumbs items={crumbs ?? []} here={here} />
        <h1 className={`display mt-5 max-w-[14ch] text-[44px] min-[400px]:text-[48px] sm:mt-9 sm:text-[76px] ${tone === "ink" ? "text-lamp" : ""}`}>{title}</h1>
        <p className="mt-5 max-w-[42ch] text-[19px] leading-relaxed sm:text-[22px]">{lead}</p>
        {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
      </div>
      <Art name={art} className="mx-auto mt-9 h-[270px] w-full self-end sm:h-[340px] lg:h-[430px]" />
    </div>
    <Foam className={`relative -mt-7 ${next}`} />
  </section>
);

export default PageHero;
