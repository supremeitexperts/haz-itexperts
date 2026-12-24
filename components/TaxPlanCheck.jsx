"use client";

// Self-check for small tax and accounting offices. Answers never leave the browser:
// nothing is stored or sent, and analytics only records that a check was finished.
import { useState } from "react";
import Link from "next/link";
import { track } from "@/lib/track";

const RULE = "FTC rule";
const ADVICE = "IRS advice";

// Sources: 16 CFR 314.4 (FTC Safeguards Rule), IRS Publications 5708 (Rev. 8-2024) and 4557
const QUESTIONS = [
  {
    id: "plan",
    src: RULE,
    q: "Do you have a written information security plan you could show someone today?",
    fix: "Write the plan. IRS Publication 5708 has a sample you can fill in. It must be written and easy to get to.",
  },
  {
    id: "lead",
    src: RULE,
    q: "Is one named person in charge of it?",
    fix: "Name one person in the plan. In a one-person office, that is you.",
  },
  {
    id: "inventory",
    src: RULE,
    q: "Do you have a list of every computer, phone, drive and online service that holds client data?",
    fix: "List every device and online service that holds client data, and who uses it.",
  },
  {
    id: "mfa",
    src: RULE,
    q: "Does everyone need a second step (a code or an app) to sign in to email, tax software and file storage?",
    fix: "Turn on multi-factor sign-in for every person, on every system that holds client data.",
  },
  {
    id: "access",
    src: RULE,
    q: "Can each person open only the client files they need, and do people who left have no access?",
    fix: "Limit access to what each job needs. Close the accounts of former and seasonal staff.",
  },
  {
    id: "encrypt",
    src: RULE,
    q: "Are the drives on your computers and laptops encrypted?",
    fix: "Turn on drive encryption on every computer and laptop, then keep the recovery keys somewhere safe.",
  },
  {
    id: "send",
    src: RULE,
    q: "Do clients send and get tax papers through a secure portal or encrypted email, never plain attachments?",
    fix: "Move client papers to a secure portal or encrypted email, and tell clients which one is yours.",
  },
  {
    id: "dispose",
    src: RULE,
    q: "Do you have a rule for how long client records are kept and how they are destroyed?",
    fix: "Write down how long you keep records and how you destroy them, on paper and on old drives.",
  },
  {
    id: "training",
    src: RULE,
    q: "Has everyone, including seasonal help, had security training?",
    fix: "Train everyone before they touch client data, then again at least once a year. Keep a signed record.",
  },
  {
    id: "vendors",
    src: RULE,
    q: "Do your contracts make your IT, software and cloud vendors protect client data?",
    fix: "List your vendors and check that each contract requires them to protect client data.",
  },
  {
    id: "breach",
    src: ADVICE,
    q: "Is there a written page that says who to call if client data is stolen?",
    fix: "Write a one-page call list: your local IRS stakeholder liaison, the states you file in, the police and your insurer. If 500 or more people are affected, the FTC must be told within 30 days of discovery.",
  },
  {
    id: "backup",
    src: ADVICE,
    q: "Are client files backed up, encrypted, and have you tried restoring one?",
    fix: "Set up encrypted backups and test that a file really comes back.",
  },
];

const ANSWERS = [
  ["yes", "Yes"],
  ["no", "No"],
  ["unsure", "Not sure"],
];

function openPrintable(gaps) {
  const w = window.open("", "_blank");
  if (!w) return;
  const items = gaps.map((g) => `<li><strong>${g.q}</strong><br>${g.fix} <em>(${g.src})</em></li>`).join("");
  w.document.write(
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Security plan to-do list</title>` +
      `<style>body{font:15px/1.5 system-ui,sans-serif;max-width:700px;margin:32px auto;padding:0 16px;color:#111}li{margin:0 0 14px}</style></head><body>` +
      `<h1>Security plan to-do list</h1><p>${new Date().toLocaleDateString("en-US", { dateStyle: "long" })}. From your own answers. Not legal advice.</p>` +
      `<ol>${items}</ol><p>Sample plan: IRS Publication 5708, irs.gov. Questions: Supreme IT Experts, supremeitexperts.com</p></body></html>`
  );
  w.document.close();
  w.focus();
  w.print();
}

export default function TaxPlanCheck({
  source = "tax-security-plan",
  helpHref = "/lp/it-ai-checkup?source=tax-security-plan",
}) {
  const [answers, setAnswers] = useState({});
  const [done, setDone] = useState(false);

  const answered = Object.keys(answers).length;
  const left = QUESTIONS.length - answered;
  const gaps = QUESTIONS.filter((x) => answers[x.id] && answers[x.id] !== "yes");

  function finish() {
    setDone(true);
    track("tax_plan_check", { source });
  }

  return (
    <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-5 md:p-8">
      <ol className="space-y-4">
        {QUESTIONS.map((x, i) => (
          <li key={x.id}>
            <fieldset className="rounded-2xl border border-white/10 bg-white/5 p-4 md:flex md:items-center md:justify-between md:gap-6">
              <legend className="sr-only">{x.q}</legend>
              <div aria-hidden="true" className="text-slate-100">
                <span className="text-cyan-300 font-semibold">{i + 1}.</span> {x.q}{" "}
                <span className="text-xs text-slate-400 whitespace-nowrap">({x.src})</span>
              </div>
              <div className="mt-3 md:mt-0 flex gap-2 shrink-0">
                {ANSWERS.map(([value, label]) => (
                  <label
                    key={value}
                    className={`cursor-pointer rounded-lg border px-3 py-2 text-sm whitespace-nowrap transition focus-within:ring-2 focus-within:ring-cyan-300 ${
                      answers[x.id] === value
                        ? "border-cyan-300/60 bg-cyan-400/20 text-cyan-100"
                        : "border-white/10 bg-black/20 text-slate-300 hover:border-cyan-300/30"
                    }`}
                  >
                    <input
                      type="radio"
                      name={`tp-${x.id}`}
                      value={value}
                      checked={answers[x.id] === value}
                      onChange={() => setAnswers((a) => ({ ...a, [x.id]: value }))}
                      className="sr-only"
                    />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
          </li>
        ))}
      </ol>

      <div className="mt-6 flex flex-wrap items-center gap-4">
        <button
          type="button"
          onClick={finish}
          disabled={left > 0}
          className="rounded-lg px-5 py-3 text-sm font-semibold border border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20 transition disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Show my to-do list
        </button>
        <span className="text-sm text-slate-400">
          {left > 0 ? `${left} ${left === 1 ? "question" : "questions"} left.` : "All answered."} Your answers stay on this
          device.
        </span>
      </div>

      <div aria-live="polite">
        {done && left === 0 ? (
          <div className="mt-8 rounded-2xl border border-cyan-300/20 bg-cyan-400/5 p-5 md:p-6">
            {gaps.length === 0 ? (
              <>
                <h3 className="text-xl font-extrabold">You said yes to all 12</h3>
                <p className="mt-2 text-slate-300">
                  That is a strong place to be. Read your plan again at least once a year, and whenever your staff, software
                  or office changes. These 12 questions do not cover every part of the rule.
                </p>
              </>
            ) : (
              <>
                <h3 className="text-xl font-extrabold">
                  {gaps.length} {gaps.length === 1 ? "thing" : "things"} to fix or find out
                </h3>
                <ol className="mt-4 space-y-3 list-decimal pl-5 text-slate-300">
                  {gaps.map((g) => (
                    <li key={g.id}>
                      {g.fix} <span className="text-xs text-slate-400">({g.src})</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => openPrintable(gaps)}
                    className="text-sm rounded-lg px-4 py-2.5 border border-white/10 bg-white/5 hover:border-cyan-300/30 transition"
                  >
                    Print or save this list
                  </button>
                  <Link
                    href={helpHref}
                    className="text-sm rounded-lg px-4 py-2.5 border border-cyan-300/30 text-cyan-300 bg-cyan-400/10 hover:bg-cyan-400/20 transition"
                  >
                    Go through it with us, free →
                  </Link>
                </div>
              </>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
}
