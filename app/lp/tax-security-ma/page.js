// app/lp/tax-security-ma/page.js
// Landing page for the January 2027 letter to Massachusetts tax offices (short address: /ma).
// noindex on purpose: visits here come from the letter, so they can be counted as its result.
// Law text read in the originals on Dec 23, 2026: 201 CMR 17.03 and 17.04, G.L. c. 93H s. 3.
import { site } from "@/lib/siteConfig";
import { BASE_URL } from "@/lib/seoIds";
import PageHero from "@/components/PageHero";
import TaxPlanCheck from "@/components/TaxPlanCheck";
import LeadFormSimple from "@/components/LeadFormSimple";
import TrackedPhoneLink from "@/components/TrackedPhoneLink";

const SOURCE = "ma-tax-letter";

export async function generateMetadata() {
  // Keep brand out (layout template already adds it)
  return {
    metadataBase: new URL(BASE_URL),
    title: "Written Security Plan Check for Massachusetts Tax Offices (Free)",
    description:
      "Massachusetts and federal rules both ask tax offices for a written security program. Answer 12 plain questions and get your to-do list. Free, and your answers stay on your device.",
    alternates: { canonical: `${BASE_URL}/lp/tax-security-ma` },
    robots: { index: false, follow: true },
  };
}

const RULES = [
  {
    t: "Put it in writing",
    d: "Any business that holds personal information about a Massachusetts resident must keep a written information security program, fitted to its size.",
    src: "201 CMR 17.03",
  },
  {
    t: "Protect the computers",
    d: "Encrypt personal information on laptops and portable devices, keep firewall, updates and malware protection current, and train your staff, as far as technically feasible.",
    src: "201 CMR 17.04",
  },
  {
    t: "Be ready for the question",
    d: "If client data is stolen, your report to the state must say whether you keep a written information security program.",
    src: "G.L. c. 93H, s. 3",
  },
];

const FAQS = [
  {
    q: "Is this from the IRS or the state?",
    a: "No. We are Supreme IT Experts, a small private IT company in Pennsylvania. We wrote to you because tax offices must have this plan, and we help small offices with the technical side of it.",
  },
  {
    q: "Can I write the plan myself for free?",
    a: "Yes. IRS Publication 5708 is free and includes a sample plan. Massachusetts asks for a few things of its own, so read 201 CMR 17.00 next to it. Making the computers match the plan is the part where people usually ask for help.",
  },
  {
    q: "Does one plan cover both the federal and the state rule?",
    a: "It can. The Massachusetts rule says your program must be consistent with the federal safeguards that apply to you, so one written plan can answer both if it covers the points of each.",
  },
  {
    q: "You are in Pennsylvania. How would you help an office in Massachusetts?",
    a: "Remotely: by phone, video and secure screen sharing, with you watching. If something needs hands in your office, we say so before you decide anything.",
  },
  {
    q: "What does it cost?",
    a: "The 12 questions and the first 30-minute call are free. If you want us to do the work, you get a fixed price in writing before anything starts. We are not lawyers, and this page is not legal advice.",
  },
];

const LINKS = [
  ["Massachusetts rule: 201 CMR 17.00", "https://www.law.cornell.edu/regulations/massachusetts/201-CMR-17-03"],
  ["Massachusetts breach report: G.L. c. 93H, s. 3", "https://malegislature.gov/Laws/GeneralLaws/PartI/TitleXV/Chapter93H/Section3"],
  ["IRS Publication 5708: how to create the plan, with a sample", "https://www.irs.gov/pub/irs-pdf/p5708.pdf"],
];

const btn = "inline-flex items-center gap-2 text-sm rounded-lg px-4 py-2.5 border transition";

export default function MassachusettsTaxPage() {
  const phone = site?.phone || "+1 610-500-9209";
  const phoneShown = String(phone).replace(/^\+1\s?/, "");

  return (
    <main>
      <PageHero
        compact
        eyebrow="For tax and accounting offices in Massachusetts"
        title="Is your written security plan ready for tax season?"
        sub="Federal rules ask every tax office for one, and Massachusetts has its own rule on top. Answer 12 questions and get a to-do list you can print. It takes about three minutes, with no sign-up."
      />

      <section className="max-w-6xl mx-auto px-4 pb-10">
        <TaxPlanCheck source={SOURCE} helpHref="#ask" />
        <p className="mt-4 text-sm text-slate-400 max-w-3xl">
          This is a quick self-check, not legal advice or a certificate. It covers the main points, not every line of the
          federal or state rules. We never see your answers.
        </p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10">
        <h2 className="text-2xl md:text-3xl font-extrabold">What Massachusetts adds</h2>
        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {RULES.map((r) => (
            <div key={r.t} className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <h3 className="font-semibold text-slate-100">{r.t}</h3>
              <p className="mt-2 text-sm text-slate-300">{r.d}</p>
              <p className="mt-3 text-xs text-slate-400">{r.src}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="ask" className="scroll-mt-28 max-w-6xl mx-auto px-4 py-10">
        <div className="grid lg:grid-cols-2 gap-8 items-start">
          <div>
            <h2 className="text-2xl md:text-3xl font-extrabold">Go through your list with us, free</h2>
            <p className="mt-3 text-slate-300">
              Thirty minutes by phone or video. We go through your answers, tell you what to fix first, and say which parts
              you can do yourself. If you want us to do the rest, you see a fixed price in writing first.
            </p>
            <p className="mt-3 text-slate-300">
              We never ask for client files or passwords. If you have our letter, add the code printed on it.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <TrackedPhoneLink
                phone={phone}
                source={SOURCE}
                className={`${btn} border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20`}
              >
                Call {phoneShown}
              </TrackedPhoneLink>
              <a
                href="/tools/email-security-check?source=ma-tax-letter"
                className={`${btn} border-white/10 bg-white/5 hover:border-cyan-300/30 hover:bg-white/10`}
              >
                Check my email domain in 10 seconds
              </a>
            </div>
          </div>
          <LeadFormSimple
            source={SOURCE}
            title="Ask for the free call"
            sub="We answer by the next business day."
            cta="Request the call"
            defaultSubject="Massachusetts tax office: security plan call"
            messagePlaceholder="Example: Code MA-001. Two people, no written plan yet. Weekday afternoons work."
          />
        </div>
      </section>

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
        <h3 className="mt-8 font-semibold text-slate-100">Read the rules yourself</h3>
        <ul className="mt-3 space-y-2 text-sm list-disc pl-5">
          {LINKS.map(([label, href]) => (
            <li key={href}>
              <a className="text-cyan-300 hover:underline" href={href} target="_blank" rel="noopener noreferrer">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </main>
  );
}
