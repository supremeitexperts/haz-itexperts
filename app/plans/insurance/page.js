// app/plans/insurance/page.js
// Options for a one-person insurance office that is just starting. Prices and lists live in lib/plans.js.
// noindex on purpose: we share this page by link after talking with someone.
import { Check, Minus, Phone } from "lucide-react";
import { site } from "@/lib/siteConfig";
import { BASE_URL } from "@/lib/seoIds";
import { INSURANCE, SERVICE_TERMS, PLAN_ROUTES } from "@/lib/plans";
import LeadFormSimple from "@/components/LeadFormSimple";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import { Glow, TierCard, PlainList, PriceRows, Faqs } from "../_components/PlanParts";

const SOURCE = "plans-insurance";

export async function generateMetadata() {
  // Keep brand out (layout template already adds it)
  return {
    metadataBase: new URL(BASE_URL),
    title: "IT Options for a New Insurance Office",
    description:
      "Four clear monthly options for a new one-person insurance office, from business email to fully managed IT.",
    alternates: { canonical: `${BASE_URL}${PLAN_ROUTES.insurance}` },
    robots: { index: false, follow: true },
  };
}

const FAQS = [
  {
    q: "I work under an agency or carrier. Do I need all of this?",
    a: "Maybe not. Some agencies and carriers give you an email address or require certain security tools. Ask them first and tell us what they said, and we will leave out anything you already have.",
  },
  {
    q: "Does Pennsylvania require this?",
    a: "Pennsylvania's insurance data security law lets license holders with fewer than 10 employees skip its formal written security program. Its rules on reporting a security incident are separate: when certain conditions are met, the Insurance Department must be told within five business days. These options lower the chance of an incident. This is not legal advice.",
  },
  {
    q: "Can I start small and add more later?",
    a: "Yes. Start with option 1 or 2 and move up when you are ready. Your email address and files stay the same.",
  },
  {
    q: "What if I leave?",
    a: "The domain is registered in your name and your email and files belong to you. We hand over the sign-ins and help you move.",
  },
];

function Cell({ value }) {
  if (value === true)
    return (
      <>
        <Check className="h-5 w-5 mx-auto text-cyan-300" aria-hidden="true" />
        <span className="sr-only">Included</span>
      </>
    );
  if (value === false)
    return (
      <>
        <Minus className="h-4 w-4 mx-auto text-slate-600" aria-hidden="true" />
        <span className="sr-only">Not included</span>
      </>
    );
  return <span>{value}</span>;
}

export default function InsurancePlanPage() {
  const phone = site?.phone || "+1 610-500-9209";
  const phoneShown = String(phone).replace(/^\+1\s?/, "");
  const { tiers } = INSURANCE;

  return (
    <main>
      <section className="relative overflow-hidden">
        <Glow />
        <div className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 pb-8">
          <div className="text-xs uppercase tracking-[0.2em] text-cyan-300/80">For new insurance offices</div>
          <h1 className="mt-3 text-3xl md:text-5xl font-extrabold leading-[1.08] max-w-4xl">
            Start your insurance business with{" "}
            <span className="bg-gradient-to-r from-cyan-300 to-violet-300 bg-clip-text text-transparent">
              safe, simple IT
            </span>
          </h1>
          <p className="mt-4 text-slate-200 max-w-[62ch]">
            Four options, from ${tiers[0].price} a month for business email to ${tiers[3].price} a month for everything
            handled. Pick what you need today and add more as you grow.
          </p>
          <p className="mt-3 text-sm text-slate-300 max-w-[62ch]">{INSURANCE.covers}</p>
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm">
            <a
              href="#start"
              className="inline-flex items-center rounded-lg px-4 py-2.5 border border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20 transition"
            >
              Choose an option
            </a>
            <TrackedPhoneLink phone={phone} source={SOURCE} className="inline-flex items-center gap-2 text-cyan-300 hover:underline">
              <Phone className="h-4 w-4" /> {phoneShown}
            </TrackedPhoneLink>
          </div>
        </div>
      </section>

      <section id="options" className="max-w-6xl mx-auto px-4 py-8 scroll-mt-24">
        <h2 className="text-2xl md:text-3xl font-extrabold">Your four options</h2>
        <div className="mt-6 grid md:grid-cols-2 gap-6">
          {tiers.map((t) => (
            <TierCard key={t.key} tier={t} highlight={Boolean(t.badge)}>
              {t.badge ? <p className="mt-5 text-sm font-semibold text-cyan-200">{t.badge}</p> : null}
            </TierCard>
          ))}
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">Side by side</h2>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 overflow-x-auto">
          <table className="w-full text-xs sm:text-sm text-slate-200">
            <thead>
              <tr className="border-b border-white/10">
                <th scope="col" className="p-2 sm:p-4 text-left font-semibold">
                  What you get
                </th>
                {tiers.map((t, i) => (
                  <th key={t.key} scope="col" className="p-2 sm:p-4 text-center font-semibold">
                    <span className="block text-slate-400 font-normal">Option {i + 1}</span>${t.price}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {INSURANCE.compare.map(([label, values]) => (
                <tr key={label} className="border-b border-white/5 last:border-0">
                  <th scope="row" className="p-2 sm:p-4 text-left font-normal">
                    {label}
                  </th>
                  {values.map((v, i) => (
                    <td key={tiers[i].key} className="p-2 sm:p-4 text-center">
                      <Cell value={v} />
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">Add later, when you need it</h2>
        <div className="mt-6">
          <PriceRows rows={INSURANCE.later} />
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">Good to know</h2>
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-6">
          <PlainList items={[...INSURANCE.notes, SERVICE_TERMS.response, SERVICE_TERMS.hours, SERVICE_TERMS.tax]} />
        </div>
      </section>

      <section id="start" className="scroll-mt-28 max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Tell us which one fits</h2>
            <p className="mt-3 text-slate-300">
              Send the option number, or just your questions. We reply by the next business day with a written agreement to
              read. You do not pay anything now.
            </p>
            <h3 className="mt-8 text-xl font-bold">Fair questions</h3>
            <div className="mt-4">
              <Faqs items={FAQS} />
            </div>
          </div>
          <LeadFormSimple
            source={SOURCE}
            title="Choose an option"
            sub="Please do not send passwords or client information here."
            cta="Send my choice"
            defaultSubject="New insurance office: chosen option"
            messagePlaceholder="Example: Option 2, please. One Windows laptop. I would like a domain like smithinsurance.com."
          />
        </div>
      </section>
    </main>
  );
}
