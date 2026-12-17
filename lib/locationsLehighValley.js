// lib/locationsLehighValley.js
// More Lehigh Valley location pages: Bethlehem, Easton, Whitehall (same shape as lib/locations.js entries).
// Allentown, Macungie and Emmaus stay in lib/locations.js. Paragraphs and FAQs are written per town;
// no client names, numbers or testimonials are claimed here.

function slugId(city) {
  return city.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function sections(city, notes = {}) {
  const id = slugId(city);
  return [
    {
      id: `managed-it-services-${id}`,
      title: `Managed IT Services in ${city}, PA`,
      sub: notes.managedSub || `Predictable monthly IT support for ${city} offices, practices and shops.`,
      href: "/services/managed-it",
      text:
        notes.managedText ||
        `Managed IT for ${city} businesses means one team owns your technology: monitoring, consistent patching, a helpdesk your staff will actually use, and backups that are tested, not just scheduled.`,
      bullets: [
        "Helpdesk with clear ownership of every issue",
        "Proactive monitoring and patching",
        "Tested backups and a written recovery plan",
        "Onsite visits, planned ahead, when remote is not enough",
      ],
    },
    {
      id: `email-security-${id}`,
      title: `Email Security & Anti-Impersonation in ${city}`,
      sub: "Stop scammers from sending invoices that look like they came from you.",
      href: "/tools/email-security-check",
      text:
        `Most attacks on small businesses start in the inbox. Three settings (SPF, DKIM and DMARC) tell other mail servers which email really comes from your domain. Run the free email check on your own domain in under a minute, then see what we found across Lehigh Valley businesses in our Email Safety Report.`,
      bullets: [
        "Free email security check for any domain",
        "SPF, DKIM and DMARC set up and monitored",
        "Multi-factor login on every mailbox",
        "Lehigh Valley Email Safety Report",
      ],
    },
    {
      id: `cybersecurity-${id}`,
      title: `Cybersecurity for ${city} Businesses`,
      sub: "The basics cyber-insurance applications now ask about.",
      href: "/services/cybersecurity",
      text:
        notes.securityText ||
        `We put the practical controls in place: multi-factor login, endpoint protection with someone watching the alerts, patching discipline, and backups you can restore. The goal is fewer ways in and a fast way back if something does go wrong.`,
      bullets: [
        "MFA and identity hardening",
        "Endpoint protection and monitoring",
        "Patching and device baselines",
        "Cyber-insurance readiness",
      ],
    },
    {
      id: `compliance-${id}`,
      title: "Tax Offices, Dental and Medical: Written Security Plans",
      sub: "Plain-English help for regulated offices.",
      href: "/tools/tax-security-plan",
      text:
        `Paid tax preparers must keep a Written Information Security Plan (WISP), and dental and medical offices have HIPAA security rules. Our free 12-question security plan check shows a tax office what its plan is missing; for other regulated offices we put the controls and the paperwork in place without a six-month project.`,
      bullets: [
        "Free security plan check for tax offices",
        "WISP and HIPAA security basics",
        "Device encryption and access controls",
        "Staff security awareness basics",
      ],
    },
    {
      id: `microsoft-365-google-workspace-${id}`,
      title: "Microsoft 365 & Google Workspace Support",
      sub: "Email, files and sign-ins that simply work.",
      href: "/services/cloud-workspace",
      text: `Migrations off old email hosting, secure tenant settings, license cleanup and day-to-day support for ${city} teams on Microsoft 365 or Google Workspace.`,
      bullets: [
        "Migrations from old or registrar-hosted email",
        "Secure settings and sharing permissions",
        "License and cost cleanup",
        "Day-to-day user support",
      ],
    },
    {
      id: `ai-automation-${id}`,
      title: `AI Automation for ${city} Businesses`,
      sub: "Practical AI, set up safely by your IT and security team.",
      href: "/services/ai-workflows",
      text:
        notes.aiText ||
        `We put AI to work on the busywork: after-hours calls answered, missed calls followed up, estimates and reminders sent on time. Any AI that talks to your customers says it is an assistant, and you approve every script before it goes live.`,
      bullets: [
        "AI front desk for after-hours calls",
        "Lead and estimate follow-up",
        "Appointment reminders",
        "Secure rollout of Copilot, Gemini, ChatGPT or Claude",
      ],
    },
  ];
}

function faqs(city, distance, extra = []) {
  return [
    {
      q: `Do you support businesses in ${city}?`,
      a: `Yes. Day-to-day support is remote, which is the fastest way to fix most problems. We are based in Havertown (Delaware County), ${distance}, and onsite visits in ${city} are planned ahead when a job needs hands on site.`,
    },
    {
      q: "What is the free IT + AI Checkup?",
      a: "A 30-minute conversation about how your calls, scheduling and paperwork really flow, plus a quick security check. You get a short list of priority fixes and what we would do first. You keep it either way.",
    },
    ...extra,
    {
      q: "We already have an IT person. Can you still help?",
      a: "Yes. We can work alongside internal IT or another provider, for example on email security or a written security plan. If your IT is solid, we will say so.",
    },
    {
      q: "How is pricing structured?",
      a: "Managed IT is a predictable monthly fee, and one-off fixes are a fixed price agreed before we start. Our published plans and prices are on the Plans page.",
    },
  ];
}

function make({ slug, city, lede, nearby, paragraphs, microTrust, notes, distance, extraFaqs }) {
  return {
    slug,
    city,
    state: "PA",
    title: `IT Support & Cybersecurity in ${city}, PA`,
    lede,
    nearby,
    copy: {
      paragraphs,
      primaryCtaText: "Free 30-min IT + AI Checkup",
      secondaryCtaText: "Contact us",
      microTrust,
    },
    serviceSections: sections(city, notes),
    faqs: faqs(city, distance, extraFaqs),
  };
}

export const LEHIGH_VALLEY_LOCATIONS = [
  make({
    slug: "bethlehem-pa",
    city: "Bethlehem",
    lede:
      "IT support, email security and practical AI for Bethlehem businesses, on both sides of the Lehigh River. Remote-first help, tested backups, and a free email check you can run today.",
    nearby: ["Allentown", "Easton", "Whitehall", "Hellertown"],
    distance: "about an hour from Bethlehem",
    paragraphs: [
      "Bethlehem's small businesses sit in two counties: the dental and medical offices, accountants, insurance agencies and law firms of Lehigh and Northampton counties, the shops and restaurants of Main Street and the SouthSide, and the contractors and distributors along Route 22 and the industrial parks. Most have no one whose real job is the computers. Things work until a mailbox is taken over, a backup turns out to be empty, or a cyber-insurance renewal asks questions nobody can answer.",
      "Supreme IT Experts gives Bethlehem teams one place for all of it: a helpdesk that answers, monitoring and patching that prevent repeat problems, and the security basics insurers now ask about. A good first step costs nothing: run our free email security check on your domain, then book a free 30-minute IT + AI Checkup to get a short list of priority fixes.",
    ],
    microTrust:
      "Remote-first support for Bethlehem and the Lehigh Valley • Security basics included • Published plans and prices.",
    extraFaqs: [
      {
        q: "Can you help a Bethlehem tax or accounting office with its security plan (WISP)?",
        a: "Yes. Start with our free 12-question security plan check, which lists what your written plan is missing. We can then help you put the controls in place and write the plan.",
      },
    ],
  }),
  make({
    slug: "easton-pa",
    city: "Easton",
    lede:
      "IT support, cybersecurity and email protection for Easton businesses, from the downtown offices around Centre Square to the shops and practices in Palmer and Forks.",
    nearby: ["Bethlehem", "Palmer Township", "Forks Township", "Nazareth"],
    distance: "about an hour and a quarter from Easton",
    paragraphs: [
      "Easton is the Northampton County seat, so its downtown is full of the offices that handle other people's sensitive information: law firms, title and real-estate offices, accountants and insurance agencies, plus the dental and veterinary practices in Palmer and Forks townships. These are exactly the businesses scammers target with fake invoices and look-alike emails, because one convincing message can move real money.",
      "We help Easton teams close those gaps: email anti-impersonation settings (SPF, DKIM, DMARC), multi-factor login, managed devices and tested backups, with day-to-day support handled remotely so problems get fixed quickly. Run the free email check on your domain to see where you stand, or book a free 30-minute IT + AI Checkup.",
    ],
    microTrust:
      "Remote-first support for Easton and Northampton County • Email security first • Published plans and prices.",
    extraFaqs: [
      {
        q: "We handle client funds and closings. What should we fix first?",
        a: "Usually email: turn on multi-factor login for every mailbox and set up DMARC so nobody can send mail that looks like it came from your domain. Then a simple rule that wire or payment changes are confirmed by phone. Our free email check shows your current settings in under a minute.",
      },
    ],
  }),
  make({
    slug: "whitehall-pa",
    city: "Whitehall",
    lede:
      "IT support, cybersecurity and practical AI for Whitehall Township businesses, from the MacArthur Road retail corridor to the offices and service companies around it.",
    nearby: ["Allentown", "Catasauqua", "Coplay", "Bethlehem"],
    distance: "about an hour from Whitehall",
    paragraphs: [
      "Whitehall Township, just north of Allentown, is one of the Lehigh Valley's busiest commercial areas: retail and restaurants along MacArthur Road and Grape Street, plus dental and medical offices, insurance and real-estate agencies, auto service shops and contractors. Busy front counters mean shared computers, card terminals, guest Wi-Fi and a phone that never stops, and that is where small IT problems turn into lost hours.",
      "Supreme IT Experts keeps Whitehall businesses running with remote-first support, separate networks for staff, guests and devices, managed and patched computers, and backups that are tested. When the phone is the bottleneck, an AI front desk can answer after-hours calls and take the details. Start with a free 30-minute IT + AI Checkup, or run the free email check on your domain.",
    ],
    microTrust:
      "Remote-first support for Whitehall and Lehigh County • Networks, devices and security basics • Published plans and prices.",
    extraFaqs: [
      {
        q: "Can you separate our guest Wi-Fi from our business computers and card terminal?",
        a: "Yes. Keeping guests, staff computers and devices like card terminals, cameras and printers on separate networks is one of the first fixes we make for busy customer-facing businesses.",
      },
    ],
  }),
];
