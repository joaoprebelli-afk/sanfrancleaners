import { useEffect, useRef, useState } from "react";
import { Check } from "lucide-react";
import Segmented from "./Segmented";
import { Foam } from "@/components/art/Art";
import type { LeadInput } from "@/lib/submitLead";
import { SITE, smsHref, telHref } from "@/lib/site";

const KINDS = ["Standard", "Deep", "Move-out", "Not sure"] as const;
type Kind = (typeof KINDS)[number];
type Often = "One time" | "Every 2 weeks" | "Weekly";

// The lead module brings in the Supabase client. Load it only when someone starts typing.
const loadLead = () => import("@/lib/submitLead");

type Props = { area?: string };

/** Quote request for homes the calculator doesn't cover. Asks only for what John needs to send a price. */
const QuoteForm = ({ area = "" }: Props) => {
  const [kind, setKind] = useState<Kind>("Not sure");
  const [often, setOften] = useState<Often>("One time");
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
      service: `House cleaning quote: ${kind}`,
      message: [
        `Clean: ${kind}`,
        `How often: ${often}`,
        get("bedrooms") && `Bedrooms: ${get("bedrooms")}`,
        get("bathrooms") && `Bathrooms: ${get("bathrooms")}`,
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
          <h2 className="heading text-[42px] text-lamp sm:text-[60px]">Bigger home, or something special?</h2>
          <p className="mt-4 max-w-[42ch] text-[18px] leading-relaxed text-white/80">
            Tell us about the place. John writes back by text or email with a price, and nothing is booked until you say yes.
          </p>
          <p className="mt-8 text-[16px] text-white/70">Rather just text?</p>
          <a href={smsHref("Hi! I'd like a quote for cleaning my home.")} className="heading mt-1 inline-block py-1 text-[32px] text-white sm:text-[40px]">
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
                John will write to you{phone && ` at ${phone}`} with a price. Nothing is booked until you say yes.
              </p>
            </div>
          ) : (
            <form onSubmit={submit} onFocus={() => void loadLead()} className="space-y-6">
              <fieldset>
                <legend className="mb-2.5 text-[16px] font-semibold">What kind of clean?</legend>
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
                <p className="mb-2.5 text-[16px] font-semibold">How often?</p>
                <Segmented
                  label="How often?"
                  value={often}
                  onChange={setOften}
                  options={[
                    { value: "One time", label: "One time" },
                    { value: "Every 2 weeks", label: "Every 2 weeks" },
                    { value: "Weekly", label: "Weekly" },
                  ]}
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Neighborhood or address</span>
                  <input required name="where" defaultValue={area} autoComplete="street-address" className="field" />
                </label>
                <div className="grid grid-cols-2 gap-4">
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Bedrooms</span>
                  <select name="bedrooms" defaultValue="" className="field h-[53px] appearance-none">
                    <option value="">Choose</option>
                    <option>Studio</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4</option>
                    <option>5 or more</option>
                  </select>
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Bathrooms</span>
                  <select name="bathrooms" defaultValue="" className="field h-[53px] appearance-none">
                    <option value="">Choose</option>
                    <option>1</option>
                    <option>2</option>
                    <option>3</option>
                    <option>4 or more</option>
                  </select>
                </label>
                </div>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Your name</span>
                  <input required name="name" autoComplete="name" className="field" />
                </label>
                <label className="block">
                  <span className="mb-1.5 block text-[15px] font-semibold">Phone</span>
                  <input required name="phone" type="tel" inputMode="tel" autoComplete="tel" pattern="[0-9()+\-.\s]{7,}" className="field" />
                </label>
                <label className="block sm:col-span-2">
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
                <textarea name="note" rows={2} placeholder="Pets, stairs, what's bothering you most" className="field resize-none" />
              </label>
              <input name="company_site" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

              {state === "error" && (
                <p role="alert" className="text-[16px] text-destructive">
                  That didn't go through. Please try again, or call {SITE.phoneDisplay}.
                </p>
              )}
              <button type="submit" disabled={state === "sending"} className="btn-signal w-full">
                {state === "sending" ? "Sending…" : "Send my request"}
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
