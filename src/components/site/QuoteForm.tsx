import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import Segmented from "./Segmented";
import { Foam } from "@/components/art/Art";
import type { LeadInput } from "@/lib/submitLead";
import { SITE, smsHref, telHref } from "@/lib/site";

const KINDS = ["Office", "Dental or medical", "Fitness studio", "Salon or spa", "Shop", "Something else"] as const;
export type SpaceKind = (typeof KINDS)[number];
type Often = "1x a week" | "2x a week" | "Not sure";

// The lead module brings in the Supabase client. Load it only when someone starts typing.
const loadLead = () => import("@/lib/submitLead");

type Props = { kind?: SpaceKind; area?: string; title?: string; intro?: string };

/** Office quote request. Asks only for what John needs to set up the walkthrough. */
const QuoteForm = ({ kind: initial = "Office", area = "", title = "Get an office quote", intro }: Props) => {
  const [kind, setKind] = useState<SpaceKind>(initial);
  const [often, setOften] = useState<Often>("Not sure");
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [phone, setPhone] = useState("");
  const card = useRef<HTMLDivElement>(null);

  // The confirmation is much shorter than the form, so bring it back into view.
  useEffect(() => {
    if (state === "sent") card.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, [state]);

  const submit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    const get = (k: string) => String(f.get(k) || "").trim();
    if (get("company_site")) return setState("sent"); // honeypot
    setState("sending");
    const lead: LeadInput = {
      name: get("name"),
      phone: get("phone"),
      email: get("email"),
      timeline: "flexible",
      source: "contact",
      service: `Office cleaning: ${kind}`,
      message: [
        `Space: ${kind}`,
        `How often: ${often}`,
        get("size") && `Size: ${get("size")}`,
        get("business") && `Business: ${get("business")}`,
        `Where: ${get("where")}`,
        get("note") && `Note: ${get("note")}`,
      ]
        .filter(Boolean)
        .join(" | "),
    };
    const { ok } = await loadLead()
      .then((m) => m.submitLead(lead))
      .catch(() => ({ ok: false }));
    setPhone(lead.phone);
    setState(ok ? "sent" : "error");
  };

  return (
    <section id="quote" className="bg-slate pt-16 text-white sm:pt-24">
      <div className="wrap grid gap-10 lg:grid-cols-[0.85fr_1fr] lg:gap-16">
        <div>
          <h2 className="heading text-[42px] text-lamp sm:text-[60px]">{title}</h2>
          <p className="mt-4 max-w-[42ch] text-[18px] leading-relaxed text-white/80">
            {intro ?? "Tell us about the space. John writes back to set up a 10-minute walkthrough, then sends a flat price per visit."}
          </p>
          <p className="mt-8 text-[16px] text-white/70">Rather just text?</p>
          <a href={smsHref("Hi! I'd like a quote for cleaning our office.")} className="heading mt-1 inline-block py-1 text-[32px] text-white sm:text-[40px]">
            {SITE.phoneDisplay}
          </a>
          <p className="mt-2 text-[16px] text-white/75">
            <a href={telHref} className="inline-block py-1.5 underline underline-offset-4">
              Call
            </a>{" "}
            or write to{" "}
            <a href={`mailto:${SITE.email}`} className="inline-block py-1.5 underline underline-offset-4">
              {SITE.email}
            </a>
          </p>
        </div>

        <div ref={card} className="rounded-[16px] bg-white p-5 text-slate sm:p-8" aria-live="polite">
          {state === "sent" ? (
            <div className="py-10">
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sun">
                <Check className="h-7 w-7 text-slate" strokeWidth={3} />
              </span>
              <p className="heading mt-5 text-[26px]">Request sent</p>
              <p className="mt-2 text-[17px] leading-relaxed text-concrete">
                John will write to you{phone && ` at ${phone}`} to set up the walkthrough. Nothing is booked until you say yes to a price.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} onFocus={() => void loadLead()} className="space-y-6">
              <fieldset>
                <legend className="mb-2.5 text-[16px] font-semibold">What kind of space is it?</legend>
                <div className="flex flex-wrap gap-2">
                  {KINDS.map((k) => (
                    <label key={k} className="cursor-pointer">
                      <input type="radio" name="kind" value={k} checked={kind === k} onChange={() => setKind(k)} className="peer sr-only" />
                      <span className="flex min-h-[44px] items-center rounded-[10px] px-4 text-[16px] font-bold text-slate ring-2 ring-inset ring-slate/25 peer-checked:bg-slate peer-checked:text-white peer-checked:ring-slate peer-focus-visible:outline peer-focus-visible:outline-[3px] peer-focus-visible:outline-offset-2 peer-focus-visible:outline-signal">
                        {k}
                      </span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <div>
                <p className="mb-2.5 text-[16px] font-semibold">How many times a week?</p>
                <Segmented
                  label="How many times a week?"
                  value={often}
                  onChange={setOften}
                  options={[
                    { value: "1x a week", label: "Once" },
                    { value: "2x a week", label: "Twice" },
                    { value: "Not sure", label: "Not sure" },
                  ]}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Neighborhood or address</span>
                  <input required name="where" defaultValue={area} autoComplete="street-address" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Approximate size</span>
                  <select name="size" defaultValue="" className="field h-[53px] appearance-none">
                    <option value="">Not sure</option>
                    <option>Under 1,000 sq ft</option>
                    <option>1,000 to 3,000 sq ft</option>
                    <option>3,000 to 6,000 sq ft</option>
                    <option>Over 6,000 sq ft</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Your name</span>
                  <input required name="name" autoComplete="name" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Phone</span>
                  <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9()+\-.\s]{7,}" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">
                    Business name <span className="font-normal text-concrete">(optional)</span>
                  </span>
                  <input name="business" autoComplete="organization" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">
                    Email <span className="font-normal text-concrete">(optional)</span>
                  </span>
                  <input name="email" type="email" autoComplete="email" className="field" />
                </label>
              </div>
              <label className="block">
                <span className="mb-1.5 block text-[15px] font-semibold">
                  Anything else? <span className="font-normal text-concrete">(optional)</span>
                </span>
                <textarea name="note" rows={2} placeholder="Opening hours, number of bathrooms, what's bothering you now" className="field resize-none" />
              </label>
              <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              {state === "error" && (
                <p role="alert" className="text-[16px] text-destructive">
                  That didn't go through. Please try again, or call {SITE.phoneDisplay}.
                </p>
              )}
              <button type="submit" disabled={state === "sending"} className="btn-signal w-full">
                {state === "sending" ? "Sending…" : "Request a walkthrough"}
              </button>
              <p className="text-center text-[14px] text-concrete">No payment and no commitment. We only use your details to answer you.</p>
            </form>
          )}
        </div>
      </div>
      <Foam className="mt-14 text-sun sm:mt-20" />
    </section>
  );
};

export default QuoteForm;
