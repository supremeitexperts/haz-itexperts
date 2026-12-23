// components/PlanPrices.jsx
// The published prices, in short, for pages other than /plans. SOHO numbers come from lib/plans.js.
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SOHO, SUPREMECARE, PLAN_ROUTES } from "@/lib/plans";

const CARDS = [
  {
    t: `${SOHO.name}: up to 9 people`,
    p: `From $${SOHO.tiers[0].price}`,
    u: SOHO.tiers[0].unit,
    d: `Monitoring, updates and protection on every computer. With remote help included: $${SOHO.tiers[1].price} ${SOHO.tiers[1].unit}.`,
    href: PLAN_ROUTES.soho,
    cta: "See the SOHO plan",
  },
  {
    t: `${SUPREMECARE.name}: 10 or more people`,
    p: `From $${SUPREMECARE.price}`,
    u: SUPREMECARE.unit,
    d: "Fully managed IT, quoted after a free 30-minute Checkup, so the price fits what you have.",
    href: "/lp/it-ai-checkup?source=services-pricing",
    cta: "Book the free Checkup",
  },
  {
    t: "One-time work",
    p: "Fixed price",
    u: "agreed in writing before we start",
    d: "For example, our Email Security Fix-in-a-Day is $300, one time.",
    href: "/lp/email-security-fix?source=services-pricing",
    cta: "See the email fix",
  },
];

export default function PlanPrices() {
  return (
    <div className="grid md:grid-cols-3 gap-4">
      {CARDS.map(({ t, p, u, d, href, cta }) => (
        <article key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col">
          <h3 className="font-semibold text-slate-100">{t}</h3>
          <div className="mt-3 text-2xl font-extrabold text-slate-100">{p}</div>
          <div className="text-sm text-slate-300">{u}</div>
          <p className="mt-3 text-sm text-slate-300 flex-1">{d}</p>
          <Link href={href} className="mt-4 inline-flex items-center gap-2 text-sm text-cyan-300 hover:underline">
            {cta} <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </article>
      ))}
    </div>
  );
}
