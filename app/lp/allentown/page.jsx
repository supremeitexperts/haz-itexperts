// app/lp/allentown/page.jsx
// Local landing page for Allentown and the Lehigh Valley. One offer: the free 30-minute IT + AI Checkup.
// The Allentown numbers come from our own published report (/reports/lehigh-valley-email-safety).
// Plan prices come from lib/plans.js. No client in the Lehigh Valley is claimed here.
import Link from "next/link";
import { ArrowRight, CalendarClock, CheckCircle2, MailWarning, Phone, PhoneMissed, ShieldCheck } from "lucide-react";
import { site } from "@/lib/siteConfig";
import { BASE_URL } from "@/lib/seoIds";
import { SOHO } from "@/lib/plans";
import LeadFormSimple from "@/components/LeadFormSimple";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";
import GoogleReviews from "@/components/GoogleReviews";

// Allentown row of the November 2026 report: domains counted, domains that can be impersonated
const ALLENTOWN_DOMAINS = 270;
const ALLENTOWN_IMPERSONABLE = 207;

export async function generateMetadata() {
  const brand = site?.name || "Supreme IT Experts";
  const canonical = `${BASE_URL}/lp/allentown`;
  // Keep brand out (layout template already adds it)
  const title = "IT Support for Small Businesses in Allentown, PA: Free 30-Minute Checkup";
  const description =
    "IT, email security and call answering for Allentown and Lehigh Valley small businesses. Start with a free 30-minute Checkup by video or phone and get a one-page report with fixed prices.";
  const ogImage = `${BASE_URL}/og-image.png?v=7`;

  return {
    metadataBase: new URL(BASE_URL),
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: brand,
      type: "website",
      locale: "en_US",
      images: [{ url: ogImage, width: 1200, height: 630, alt: brand }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

const GET = [
  "The three places your business loses time or calls",
  "Your three biggest security gaps, including whether scammers can email as you",
  "What we would fix first, with a fixed price in writing",
];

const HELP = [
  {
    Icon: MailWarning,
    t: "Stop fake email in your name",
    d: "We set up the three email records (SPF, DKIM and DMARC) that tell other mail servers which email is really yours.",
    price: "$300, one time",
    href: "/lp/email-security-fix?source=lp-allentown",
    cta: "What is included",
  },
  {
    Icon: ShieldCheck,
    t: "Keep every computer looked after",
    d: "Updates, antivirus, threat detection and web filtering on each PC or Mac, for offices with up to 9 people.",
    price: `From $${SOHO.tiers[0].price} per computer, per month`,
    href: "/plans/soho",
    cta: "See the plan",
  },
  {
    Icon: PhoneMissed,
    t: "Answer the calls you miss",
    d: "An AI assistant picks up when you cannot, says it is an assistant, takes the details and passes them to you.",
    price: "Fixed price after the Checkup",
    href: "/services/ai-workflows",
    cta: "How it works",
  },
];

const FAQS = [
  {
    q: "Do you already have clients in Allentown?",
    a: "We are new to the Lehigh Valley and building our client base here. That is why the Checkup is free, and why our prices are on this website before you talk to us.",
  },
  {
    q: "Where are you based, and do you come onsite?",
    a: "We are based in Havertown, Pennsylvania, about an hour from Allentown. Most problems are fixed remotely, which is also the fastest way. When a job needs hands on site, we plan the visit ahead and tell you the cost first.",
  },
  {
    q: "We already have an IT person. Is this still useful?",
    a: "Yes. Use the report as a second opinion and keep your IT person. If your setup is solid, the report says so.",
  },
  {
    q: "Do you need our passwords?",
    a: "No. The Checkup is a conversation, plus a look at records anyone can read publicly.",
  },
];

const btnMain =
  "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-slate-950 bg-cyan-300 hover:bg-cyan-200 transition";
const btnSoft =
  "inline-flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm border border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/10 transition";

export default function AllentownLP() {
  const source = "lp-allentown";
  const phone = site?.phone || "+1 610-500-9209";
  const phoneShown = String(phone).replace(/^\+1\s?/, "");
  const share = Math.round((ALLENTOWN_IMPERSONABLE / ALLENTOWN_DOMAINS) * 100);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      {/* OFFER + FORM */}
      <section className="max-w-6xl mx-auto px-4 pt-12 md:pt-16 pb-12">
        <div className="grid lg:grid-cols-[1.05fr_0.95fr] gap-8 items-start">
          <div>
            <h1 className="text-3xl md:text-5xl font-extrabold leading-[1.08]">
              IT support for small businesses in Allentown and the Lehigh Valley
            </h1>
            <p className="mt-4 text-slate-200 max-w-[60ch]">
              Start with a free 30-minute Checkup by video or phone. Within 48 hours you get one plain page:
            </p>
            <ul className="mt-5 space-y-3">
              {GET.map((g) => (
                <li key={g} className="flex gap-3 text-sm md:text-base text-slate-200">
                  <CheckCircle2 className="h-5 w-5 mt-0.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-slate-300 max-w-[60ch]">The page is yours to keep, whether or not you hire us.</p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              {/* /book redirects to the Google Calendar booking page (next.config.mjs) */}
              <a href="/book" target="_blank" rel="noopener noreferrer" className={btnMain}>
                <CalendarClock className="h-4 w-4" aria-hidden="true" /> Pick a time
              </a>
              <TrackedPhoneLink phone={phone} source={source} className={btnSoft}>
                <Phone className="h-4 w-4" aria-hidden="true" /> Call {phoneShown}
              </TrackedPhoneLink>
            </div>
          </div>

          <div id="claim" className="scroll-mt-28">
            <LeadFormSimple
              source={source}
              title="Ask for your free Checkup"
              sub="Tell us a good day and time. We confirm by email or phone within one business day."
              cta="Request my Checkup"
              defaultSubject="Free IT + AI Checkup request (Allentown)"
              messagePlaceholder="Example: We are a 6-person office in Allentown. Email problems, and we miss calls at lunch. Tuesday after 3 works."
            />
          </div>
        </div>
      </section>

      {/* LOCAL FACT */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <div className="rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-6 md:p-8 grid md:grid-cols-[auto_1fr] gap-6 items-center">
          <div className="text-5xl md:text-6xl font-extrabold text-cyan-300">{share}%</div>
          <div>
            <h2 className="text-xl md:text-2xl font-extrabold">of the Allentown businesses we checked can be faked by email</h2>
            <p className="mt-2 text-slate-300 max-w-3xl">
              In November 2026 we read the public email records of {ALLENTOWN_DOMAINS} Allentown business websites.{" "}
              {ALLENTOWN_IMPERSONABLE} of them do not tell other mail servers to stop email that pretends to be them, such as
              a fake invoice. Checking yours takes about 10 seconds, with no sign-up.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <Link href="/tools/email-security-check?source=lp-allentown" className={btnMain}>
                Check my business <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link href="/reports/lehigh-valley-email-safety" className={btnSoft}>
                Read the full report
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* WHAT WE FIX, WITH PRICES */}
      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">What we fix, and what it costs</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {HELP.map(({ Icon, t, d, price, href, cta }) => (
            <div key={t} className="rounded-2xl border border-white/10 bg-white/5 p-6 flex flex-col">
              <Icon className="h-6 w-6 text-cyan-300" aria-hidden="true" />
              <h3 className="mt-3 font-semibold text-slate-100">{t}</h3>
              <p className="mt-2 text-sm text-slate-300 flex-1">{d}</p>
              <p className="mt-4 text-sm font-semibold text-slate-100">{price}</p>
              <Link href={href} className="mt-2 text-sm text-cyan-300 hover:underline">
                {cta} →
              </Link>
            </div>
          ))}
        </div>
        <p className="mt-5 text-sm text-slate-300">
          Tax or accounting office? The law asks you to keep a written security plan.{" "}
          <Link href="/tools/tax-security-plan" className="text-cyan-300 hover:underline">
            See what yours is missing
          </Link>{" "}
          in about three minutes.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <GoogleReviews />
      </section>

      {/* FAQ */}
      <section className="max-w-6xl mx-auto px-4 pt-10 pb-20">
        <h2 className="text-2xl md:text-3xl font-extrabold">Fair questions</h2>
        <div className="mt-6 space-y-3">
          {FAQS.map((f) => (
            <details key={f.q} className="group rounded-2xl border border-white/10 bg-white/5 p-5">
              <summary className="cursor-pointer list-none font-semibold text-slate-100 flex items-center justify-between gap-4">
                {f.q}
                <span className="text-cyan-300 transition group-open:rotate-45" aria-hidden="true">
                  +
                </span>
              </summary>
              <p className="mt-3 text-sm text-slate-300">{f.a}</p>
            </details>
          ))}
        </div>
        <a href="#claim" className={`mt-8 ${btnMain}`}>
          Ask for the free Checkup
        </a>
      </section>
    </main>
  );
}
