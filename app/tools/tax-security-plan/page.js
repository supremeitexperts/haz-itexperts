// app/tools/tax-security-plan/page.js
// Facts read in the originals on Dec 14, 2026: IRS Pub 5708 (Rev. 8-2024), IRS Pub 4557,
// Form W-12 (Rev. 10-2026) line 11, 16 CFR 314.4 and 314.6, FTC Safeguards Rule business guidance.
import Link from "next/link";
import PageHero from "@/components/PageHero";
import TaxPlanCheck from "@/components/TaxPlanCheck";
import { site } from "@/lib/siteConfig";

const baseUrl = (site?.url || "https://supremeitexperts.com").replace(/\/$/, "");
const brand = site?.name || "Supreme IT Experts";
const canonical = `${baseUrl}/tools/tax-security-plan`;

export async function generateMetadata() {
  // Keep brand out (layout template already adds it)
  const title = "WISP Check for Tax Preparers in Allentown and the Lehigh Valley (Free)";
  const description =
    "Tax preparers must have a written information security plan (WISP), whatever their size. Answer 12 plain questions and get your to-do list. Free, no sign-up, nothing you answer is sent to us.";
  const ogImage = `${baseUrl}/og-image.png?v=7`;

  return {
    metadataBase: new URL(baseUrl),
    title,
    description,
    alternates: { canonical },
    robots: { index: true, follow: true },
    openGraph: {
      title,
      description,
      type: "website",
      url: canonical,
      siteName: brand,
      images: [{ url: ogImage, width: 1200, height: 630, alt: `${brand}: free WISP check for tax preparers` }],
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage] },
  };
}

const FAQS = [
  {
    q: "I work alone. Do I still need a written plan?",
    a: "Yes. The IRS says tax and accounting professionals count as financial institutions under the FTC Safeguards Rule, regardless of size, and that rule requires a written plan. A plan for a one-person office can be short.",
  },
  {
    q: "Where does the IRS ask about it?",
    a: "On Form W-12, the form you use to get or renew your PTIN. Line 11, Data Security Responsibilities, asks you to mark that you know paid preparers are required by law to create and maintain a written information security plan.",
  },
  {
    q: "Do small offices get any relief?",
    a: "Some. If you hold information on fewer than 5,000 consumers, the FTC rule does not require a written risk assessment, yearly penetration testing with regular vulnerability scans (or continuous monitoring instead), a written incident response plan, or a yearly report to a board. The written plan itself, multi-factor sign-in, encryption and training still apply.",
  },
  {
    q: "Can I write it myself?",
    a: "Yes, and many small offices do. IRS Publication 5708 is free and includes a sample plan. The writing is usually the easier half. Making the computers match what the plan says is where people ask for help.",
  },
  {
    q: "What do you do, and what does it cost?",
    a: "The first 30 minutes are free: we go through your 12 answers and tell you what to fix first. If you want us to do the work, you get a fixed price in writing before anything starts. We handle the technical side and help you fill in the plan. We are not lawyers, and this page is not legal advice.",
  },
];

const SOURCES = [
  ["IRS Publication 5708: how to create the plan, with a sample", "https://www.irs.gov/pub/irs-pdf/p5708.pdf"],
  ["IRS Publication 4557: Safeguarding Taxpayer Data", "https://www.irs.gov/pub/irs-pdf/p4557.pdf"],
  ["IRS Form W-12, line 11", "https://www.irs.gov/pub/irs-pdf/fw12.pdf"],
  [
    "FTC: what the Safeguards Rule asks of your business",
    "https://www.ftc.gov/business-guidance/resources/ftc-safeguards-rule-what-your-business-needs-know",
  ],
];

const btn = "inline-flex items-center gap-2 text-sm rounded-lg px-4 py-2.5 border transition";

export default function TaxSecurityPlanPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: "WISP check for tax preparers",
        url: canonical,
        applicationCategory: "SecurityApplication",
        operatingSystem: "Any",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        provider: { "@type": "Organization", name: brand, url: baseUrl },
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <main>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <PageHero
        compact
        eyebrow="For tax preparers and accountants in the Lehigh Valley"
        title="Is your tax office’s security plan ready for the season?"
        sub="Every paid tax preparer must have a written information security plan, often called a WISP. Answer 12 questions and get a to-do list. It takes about three minutes, with no sign-up."
      />

      <section className="max-w-6xl mx-auto px-4 pb-10">
        <TaxPlanCheck />
        <p className="mt-4 text-sm text-slate-400 max-w-3xl">
          This is a quick self-check, not legal advice or a certificate. It covers the main points, not every line of the
          rule.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">Can scammers send email as your office?</h2>
        <p className="mt-3 text-slate-300 max-w-3xl">
          In November 2026 we read the public email records of 19 Lehigh Valley accounting and tax websites. 16 of them do
          not tell other mail servers to stop fake email sent in their name. You can check yours in 10 seconds.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/tools/email-security-check?source=tax-security-plan"
            className={`${btn} border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20`}
          >
            Check my email domain →
          </Link>
          <Link
            href="/reports/lehigh-valley-email-safety"
            className={`${btn} border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/10`}
          >
            Read the Lehigh Valley report
          </Link>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">Questions tax offices ask</h2>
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
        <h3 className="mt-8 font-semibold text-slate-100">Read the rules yourself</h3>
        <ul className="mt-3 space-y-2 text-sm list-disc pl-5">
          {SOURCES.map(([label, href]) => (
            <li key={href}>
              <a className="text-cyan-300 hover:underline" href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="max-w-6xl mx-auto px-4 pt-6 pb-20">
        <div className="rounded-3xl border border-cyan-300/20 bg-cyan-400/5 p-7 md:p-10">
          <h2 className="text-2xl md:text-3xl font-extrabold">Get it done before your busy weeks</h2>
          <p className="mt-3 text-slate-300 max-w-3xl">
            Book a free 30-minute Checkup by video or phone. We go through your answers, tell you what to fix first, and put a
            fixed price in writing if you want us to do it.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link
              href="/lp/it-ai-checkup?source=tax-security-plan"
              className={`${btn} border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20`}
            >
              Book the free Checkup →
            </Link>
            <Link href="/contact" className={`${btn} border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/10`}>
              Ask a question
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
