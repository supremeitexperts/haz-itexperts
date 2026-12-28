// lib/plans.js
// ✅ Single source of truth for the monthly plans shown at /plans, /plans/soho and /plans/personal.
// Prices are in USD and exclude any sales tax that applies. Change a number here and every page follows.

export const PLAN_ROUTES = {
  hub: "/plans",
  soho: "/plans/soho",
  personal: "/plans/personal",
  insurance: "/plans/insurance",
};

// What every Basic plan does on each computer (same list for SOHO and Personal unless noted).
const BASIC_CORE = [
  "Round-the-clock monitoring through a small agent on each computer, with alerts that come to us",
  "Managed antivirus, with updates and scans watched for you",
  "Managed detection and response (EDR) for threats that get past antivirus",
  "Web filtering that blocks harmful sites",
  "Windows, macOS and common app updates installed for you",
  "Disk space, drive health and memory watched, so a failing drive is caught early",
  "A weekly automatic tune-up that clears temporary files",
  "Secure remote access, so help can start right away or at a time you choose",
];

// 10 or more people: quoted after a Checkup; this is the starting price.
export const SUPREMECARE = {
  name: "SupremeCare",
  price: 47,
  unit: "per user, per month",
};

export const SOHO = {
  name: "SupremeCare SOHO",
  audience: "Small offices and home-based businesses with up to 9 people",
  biggerNote: "Ten or more people? That is our SupremeCare plan, quoted after a free IT + AI Checkup.",
  tiers: [
    {
      key: "basic",
      name: "Basic",
      price: 50,
      unit: "per business computer, per month",
      setup: "$45 one-time setup per computer",
      extraPrice: "A personal-use-only computer on the same account is $36 per month.",
      summary: "We keep every PC or Mac watched, patched and protected. Hands-on help is billed at your subscriber rate.",
      includes: [
        ...BASIC_CORE,
        "A list of your hardware and software, kept up to date",
        "A monthly activity and health report",
        "Remote labor for operating-system updates and security-software problems",
        "A password manager, free for the first 3 months (then $5 per user per month if you keep it)",
      ],
      perks: [
        "Priority over non-subscribers",
        "20% off labor for anything the plan does not cover",
        "Malware cleanup with the installed tools, labor included when it can be done remotely",
        "Written records of your setup, so nothing lives in one person's head",
        "Quick questions under 10 minutes are free",
      ],
      notIncluded: [
        "On-demand troubleshooting and projects",
        "On-site work",
        "Adding and removing users, and network administration",
        "Installing or upgrading apps, and operating-system upgrades",
        "Email problems and email moves",
        "Hardware parts and repair, and setting up new devices",
        "Internet service setup",
        "Software licences, and troubleshooting individual apps",
      ],
    },
    {
      key: "remote",
      name: "Basic + Remote Help",
      price: 125,
      unit: "per person or PC, per month",
      setup: "$45 one-time setup per person or PC",
      summary: "Everything in Basic, plus all labor for covered requests that we can handle remotely.",
      includes: [
        "Everything in Basic",
        "All labor for covered service requests handled remotely",
        "Work that cannot be done remotely is done on-site at 20% off",
      ],
      conditions: ["3-month minimum", "$150 minimum monthly bill"],
      extraDevices: [
        { name: "Second computer for the same person (for example a travel laptop)", price: "$35 setup, then $50 per month" },
        { name: "Small server or network storage (NAS)", price: "$35 setup, then $129 to $299 per month, by size and role" },
        { name: "Office firewall or router", price: "$39 per month (up to 3 people) or $69 per month (4 to 9 people)" },
      ],
      notIncluded: [
        "Dispatch fee for on-site visits: $65 in Zone 1, $95 in Zone 2",
        "On-site labor (your 20% discount applies)",
        "Parts and software licences",
        "Support for your industry software, unless it is added to the agreement",
      ],
    },
  ],
  fees: [
    { name: "New account setup and onboarding", price: "$250 one-time" },
    { name: "Removing an existing antivirus or anti-malware product", price: "$25 one-time per computer" },
  ],
  addOns: [
    { name: "Remote firewall management", price: "$49 per month (up to 3 people), from $69 per month (4 to 10 people)" },
    { name: "Email security bundle: spam, phishing, identity and account-takeover protection", price: "$10 setup, then $15 per mailbox per month" },
    { name: "Network and peripheral support: modems, switches, Wi-Fi, printers, storage", price: "$150 to $250 per month, quoted" },
    { name: "Industry (line-of-business) software support", price: "$50 per month with Remote Help; billed by time on Basic" },
    { name: "On-site coverage (Remote Help only): no dispatch fees", price: "$100 to $250 per month, quoted" },
    { name: "Extended-hours coverage", price: "Quoted" },
    { name: "Microsoft 365 licences", price: "At Microsoft's published prices" },
    { name: "Application allow-listing: only approved programs can run", price: "$50 setup, then $10 per computer per month" },
  ],
  backup: [
    { name: "Managed online backup for a computer: unlimited cloud and local backup, old versions kept for 1 year", price: "$50 setup, then $25 per computer per month" },
    { name: "Managed online backup for a server, with disaster-recovery options", price: "$100 setup, then $250 per month" },
    { name: "File sync and share", price: "$50 setup; $10 per user per month (up to 10 GB), $25 (up to 100 GB) or $50 (unlimited, for 5 or more users); extra storage $0.35 per GB" },
    { name: "Microsoft 365 backup: mailbox, OneDrive and SharePoint", price: "$50 setup, then $6 per user per month" },
  ],
  labor: [
    { name: "Business", standard: "$225 per hour", subscriber: "$180 per hour" },
    { name: "Personal or home-based business", standard: "$190 per hour", subscriber: "$150 per hour" },
  ],
  laborNote: "Billed in 15-minute steps. Minimum 30 minutes for remote work and 1 hour on-site.",
  billing: [
    "Automatic monthly payment from a bank account at no extra cost, or by credit card with a 3% card fee (no fee on debit cards)",
    "Accounts with 1 or 2 people can prepay a year by check and save 5%",
    "No retainer and no deposit",
  ],
};

export const PERSONAL = {
  name: "SupremeCare Personal",
  audience: "Home computers used for personal, non-business things: PCs and Macs",
  reducedLabel: "Retired seniors and students",
  tiers: [
    {
      key: "basic",
      name: "Basic",
      price: 36,
      reduced: 32,
      unit: "per computer, per month",
      summary: "Your computer is watched, updated and protected in the background. Hands-on help is billed at your subscriber rate.",
      includes: [
        ...BASIC_CORE,
        "One in-depth malware scan each year, free",
        "Malware cleanup with the installed tools, labor included when it can be done remotely",
        "Priority over non-subscribers",
        "20% off labor for anything the plan does not cover",
        "Quick questions under 10 minutes are free",
        "Lower prices on our other services, such as online backup",
      ],
    },
    {
      key: "remote",
      name: "Basic + Remote Help",
      price: 65,
      reduced: 59,
      unit: "per computer, per month",
      summary: "Everything in Basic, plus the labor for any request we can handle remotely.",
      includes: [
        "Everything in Basic",
        "All labor for any request that can be handled remotely",
        "Plain how-to help for everyday computer tasks, and short advice calls",
      ],
    },
  ],
  setup: "$40 one-time setup per computer. Waived when we supply the computer.",
  annual: "Pay for a year up front and get one month free.",
  notIncluded: [
    "On-demand services that the plan does not list, remote or on-site",
    "Installing or upgrading software, and operating-system upgrades",
    "Email problems and email moves",
    "Hardware upgrades and repairs, including parts",
    "Adding a new computer, printer or other device",
    "Internet setup and troubleshooting",
    "Software licences",
    "Troubleshooting individual apps, such as Microsoft Office, iTunes or Quicken",
  ],
  addOns: [
    { name: "Managed online backup of the whole computer (Windows only): unlimited cloud storage and recovery if the computer dies", price: "$20 per month", reduced: "$18 per month" },
    { name: "Managed online backup for Microsoft 365: mailbox, OneDrive and similar data", price: "$6 per user per month", reduced: "$5.50 per user per month" },
  ],
  labor: { standard: "$190 per hour", subscriber: "$150 per hour" },
  laborNote:
    "Remote requests over 10 minutes are billed with a half-hour minimum, then in quarter hours. On-site visits have a 1-hour minimum, then quarter hours.",
  billing: [
    "Monthly plans are paid automatically: from a bank account at no extra cost, or by credit card with a 3% card fee (no fee on debit cards)",
    "Nothing is charged until you have approved a written agreement",
  ],
};

// The same for both plans. Our working hours are stated as they are today.
export const SERVICE_TERMS = {
  response: "Send a request any time, by phone or email. We answer by the next business day.",
  hours: "Remote sessions are scheduled Monday to Friday, 2:30 PM to 7:00 PM Eastern.",
  surcharge:
    "Same-day emergencies, later evenings and weekends are possible by arrangement, at 50% above your subscriber rate. We tell you the cost before we start. Planned maintenance is never surcharged.",
  holidays: "Closed on New Year's Day, Memorial Day, Independence Day, Labor Day, Thanksgiving and Christmas.",
  zones: [
    { name: "Zone 1", detail: "within 15 miles of Havertown: Delaware County, the Main Line and most of Philadelphia" },
    { name: "Zone 2", detail: "the rest of our on-site area, from the Lehigh Valley down to Wilmington, Delaware" },
  ],
  remote: "Remote help works anywhere in the United States.",
  tax: "Prices do not include any sales tax that applies.",
};

// One-person insurance offices that are just starting: bundles shown at /plans/insurance (noindex, shared by link).
// Each price covers 1 person with 1 computer, licences included. Keep them in step with the SOHO prices above.
export const INSURANCE = {
  name: "New Insurance Office",
  unit: "per month",
  covers: "Every price covers one person with one computer, and the licenses are included.",
  tiers: [
    {
      key: "email",
      name: "1. Business Email",
      price: 25,
      unit: "per month",
      setup: "$99 one-time setup",
      summary: "Look like a real business from the first email you send.",
      includes: [
        "Your own business domain, registered in your name and looked after by us",
        "Email on your domain with Microsoft 365 Business Basic: mailbox, calendar, Teams and 1 TB of online storage",
        "SPF, DKIM and DMARC records, so others find it harder to send email pretending to be you",
        "Two-step sign-in turned on",
        "Your old email moved or forwarded, so you do not miss anything",
      ],
    },
    {
      key: "protected",
      name: "2. Email + Protected Laptop",
      price: 69,
      unit: "per month",
      setup: "$149 one-time setup",
      summary: "Your business email, plus a laptop that is watched and protected.",
      includes: [
        "Everything in option 1",
        "Huntress threat detection on your laptop, with a security team watching day and night",
        "DNSFilter web filtering, which blocks known scam and malware sites",
        "Windows, macOS and common app updates installed for you",
        "Drive health, disk space and memory watched, so a failing drive is caught early",
        "20% off labor when you need hands-on help",
      ],
    },
    {
      key: "secure",
      name: "3. Secure Office",
      price: 99,
      unit: "per month",
      badge: "Our pick for a new agency",
      setup: "$199 one-time setup",
      summary: "Remote help is included, your inbox is protected, and your work has a second copy.",
      includes: [
        "Everything in option 2",
        "Remote help included: all remote labor for covered requests, with no hourly bill",
        "Check Point email security (formerly Avanan), which checks for phishing, fake invoices and harmful attachments",
        "Backup of your Microsoft 365 mailbox, OneDrive and SharePoint",
        "Upgrade to Microsoft 365 Business Standard, with Word, Excel and Outlook installed on your laptop",
      ],
    },
    {
      key: "managed",
      name: "4. Fully Managed",
      price: 199,
      unit: "per month",
      setup: "$249 one-time setup",
      conditions: ["3-month minimum"],
      summary: "We are your IT department, remotely and in person.",
      includes: [
        "Everything in option 3",
        "2 free on-site visits a year, with no dispatch fee or labor charge",
        "Upgrade to Microsoft 365 Business Premium: a lost laptop can be locked or wiped from a distance",
        "Laptop encryption turned on and checked, where the laptop supports it",
        "Full online backup of your laptop",
        "A password manager",
        "A yearly security review, with written notes you can show a carrier or insurer",
      ],
    },
  ],
  // Rows for the side-by-side table: true/false or short text, in tier order.
  compare: [
    ["Business domain and email", [true, true, true, true]],
    ["Microsoft 365", ["Basic", "Basic", "Standard", "Premium"]],
    ["Two-step sign-in", [true, true, true, true]],
    ["Huntress threat detection", [false, true, true, true]],
    ["DNSFilter web filtering", [false, true, true, true]],
    ["Updates and health checks", [false, true, true, true]],
    ["Check Point email security", [false, false, true, true]],
    ["Microsoft 365 backup", [false, false, true, true]],
    ["Laptop backup", [false, false, false, true]],
    ["Password manager", [false, false, false, true]],
    ["Lost-laptop lock and wipe", [false, false, false, true]],
    ["Remote help", ["Hourly", "20% off", "Included", "Included"]],
    ["Free on-site visits", [false, false, false, "2 a year"]],
  ],
  later: [
    { name: "Another computer for the same person, protected like the first", price: "$50 per month" },
    { name: "Laptop backup on option 2 or 3", price: "$25 per month" },
    { name: "A simple website for your agency", price: "Fixed price, quoted first" },
    { name: "Phone answering when you are with a client (AI front desk)", price: "Quoted" },
    { name: "More people", price: "Quoted, by person" },
  ],
  notes: [
    "Options 1 to 3 run month to month. Option 4 has a 3-month minimum, then runs month to month.",
    "You can move up or down between options as your agency grows.",
    "Your domain name is billed once a year at what it costs us.",
    "Covered requests are day-to-day problems with the person and computer on your plan that we can fix remotely.",
    "The free on-site visits are for our on-site area, from the Lehigh Valley through Philadelphia to Wilmington, Delaware.",
    "Other on-site visits, projects, new equipment, parts and support for your insurance software are separate. We tell you the price first.",
    "Pay from a bank account at no extra cost, or by credit card with a 3% card fee (no fee on debit cards).",
    "Nothing is charged until you have approved a written agreement.",
  ],
};
