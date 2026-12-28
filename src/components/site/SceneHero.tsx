import { Fragment } from "react";
import { Link } from "react-router-dom";
import Street, { SKY, type Scene } from "@/components/street/Street";

export type Crumb = { to: string; label: string };

export const Crumbs = ({ items, here, light }: { items: Crumb[]; here: string; light?: boolean }) => (
  <nav aria-label="Breadcrumb" className={`text-[15px] ${light ? "text-white/75" : "text-concrete"}`}>
    {[{ to: "/", label: "Home" }, ...items].map((c) => (
      <Fragment key={c.to}>
        <Link to={c.to} className={`inline-block py-2 ${light ? "hover:text-white" : "hover:text-slate"}`}>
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

type Props = {
  night?: boolean;
  scene: Scene;
  label: string;
  title: string;
  lead: string;
  crumbs?: Crumb[];
  here?: string;
  children?: React.ReactNode;
};

/** Page opener: words on the sky, the street underneath. */
const SceneHero = ({ night = false, scene, label, title, lead, crumbs, here, children }: Props) => (
  <section className={night ? "text-white" : "text-slate"} style={{ background: `linear-gradient(${SKY[night ? "night" : "day"].join(",")})` }}>
    <div className="wrap pb-7 pt-5 sm:pb-9 sm:pt-8">
      {here && <Crumbs items={crumbs ?? []} here={here} light={night} />}
      <h1 className="display mt-4 max-w-[17ch] text-[42px] min-[400px]:text-[46px] sm:mt-6 sm:text-[64px]">{title}</h1>
      <p className={`mt-4 max-w-[46ch] text-[18px] leading-relaxed sm:text-[20px] ${night ? "text-white/85" : "text-slate/80"}`}>{lead}</p>
      {children && <div className="mt-6 flex flex-wrap gap-3">{children}</div>}
    </div>
    <div className="h-[230px] sm:h-[300px] lg:h-[350px]">
      <Street scene={scene} night={night} label={label} />
    </div>
  </section>
);

export default SceneHero;
