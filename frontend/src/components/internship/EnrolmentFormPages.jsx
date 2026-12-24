import { forwardRef } from "react";

import arinsaLogo from "../../assets/arinsa-logo.png";
import { PRICING_DISPLAY, RECRUITMENT_EMAIL, TAX_LABELS, formatMoney, planSummary, regions } from "../../data/paymentPlans";

/* Two fixed A4 pages (794 × 1123 CSS px at 96 dpi). Used for the on-screen
   preview, for printing, and as the source of the downloadable PDF. */

export const A4_WIDTH = 794;
export const A4_HEIGHT = 1123;

const ACCENT = "#1559bd";
const NAVY = "#071B3B";
const SOFT = "#F3F7FF";
const INK = "#111111";

const interviewTerms = {
  advanced: "I understand interview opportunities are available only to Career Internship participants and are not part of the Advanced Internship, and that this internship does not guarantee a job, placement or employment.",
  career: "I understand interview opportunities, available only to Career Internship participants, may be shared for relevant openings at ARINSA AI MINDS or partner companies, subject to vacancy and eligibility, and that an interview does not guarantee a job, placement or employment.",
};

const acknowledgements = (programme) => [
  "I understand this is a fee-based internship programme and I will pay the programme fee shown in this form.",
  "I understand full payment and instalment options have different discount percentages and final payable amounts, and I agree to pay the final payable amount for the plan selected in this form.",
  "For an instalment plan, I will pay the first instalment at registration and each remaining instalment within its payment window, by the due date ARINSA AI MINDS confirms.",
  "I understand that no salary or stipend is payable for taking part in this internship.",
  interviewTerms[programme],
  "I have reviewed my programme, payment schedule, final payable amount and these terms before signing.",
];

const Tick = ({ checked = false, size = 15 }) => (
  <span
    style={{ width: size, height: size, borderColor: INK }}
    className="inline-flex shrink-0 items-center justify-center border-[1.5px] rounded-[3px] text-[11px] font-bold leading-none"
  >
    {checked ? "✓" : ""}
  </span>
);

const Field = ({ label, hint, wide = false }) => (
  <div className={wide ? "col-span-2" : ""}>
    <div className="flex items-baseline justify-between">
      <span className="text-[11.5px] font-bold">{label}</span>
      {hint && <span className="text-[9.5px] text-black/50">{hint}</span>}
    </div>
    <div className="mt-1 h-[30px] rounded-[5px] border border-black/35 bg-white" />
  </div>
);

const Section = ({ number, title, children }) => (
  <section className="mt-5">
    <h2 className="flex items-center gap-2 text-[13px] font-bold tracking-wide">
      <span style={{ background: ACCENT }} className="w-6 h-6 rounded-full text-white text-[12px] inline-flex items-center justify-center">
        {number}
      </span>
      {title}
    </h2>
    <div className="mt-2.5">{children}</div>
  </section>
);

const PageFrame = ({ page, total, children }) => (
  <div
    className="enrolment-page relative bg-white overflow-hidden"
    style={{ width: A4_WIDTH, height: A4_HEIGHT, color: INK, fontFamily: "Arial, Helvetica, sans-serif" }}
  >
    <div style={{ background: ACCENT }} className="h-[6px]" />
    <div className="px-[46px] pt-[22px]">{children}</div>
    <footer className="absolute bottom-0 inset-x-0 px-[46px] pb-[18px]">
      <div className="border-t border-black/15 pt-2 flex justify-between text-[9.5px] text-black/60">
        <span>ARINSA AI MINDS · Internship Enrolment &amp; Payment Plan Form</span>
        <span>Questions? {RECRUITMENT_EMAIL}</span>
        <span>Page {page} of {total}</span>
      </div>
    </footer>
  </div>
);

const EnrolmentFormPages = forwardRef(function EnrolmentFormPages({ programme, planId, region, gap = 24 }, ref) {
  const summary = planSummary(programme, planId, region);
  const money = (amount) => formatMoney(amount, region);
  const international = region === "international";
  if (!summary) return null;
  const { programme: fees, plan } = summary;

  return (
    <div ref={ref} className="flex flex-col items-center" style={{ gap }}>
      {/* ================= PAGE 1 ================= */}
      <PageFrame page={1} total={2}>
        <header className="flex items-center gap-4">
          <img src={arinsaLogo} alt="ARINSA AI MINDS" className="w-[92px] h-[92px] object-contain -my-2" />
          <div className="flex-1">
            <p className="text-[11px] font-bold tracking-[.18em]" style={{ color: ACCENT }}>ARINSA AI MINDS</p>
            <h1 className="text-[22px] font-bold leading-tight mt-0.5">Internship Enrolment &amp; Payment Plan Form</h1>
            <p className="text-[11.5px] text-black/65 mt-1">Learn now, pay your way. Please fill this form in CAPITAL LETTERS using a black or blue pen.</p>
          </div>
        </header>

        {/* How to complete */}
        <div className="mt-4 rounded-[8px] border px-4 py-3" style={{ borderColor: ACCENT, background: SOFT }}>
          <p className="text-[12px] font-bold">How to complete this form — 4 easy steps</p>
          <ol className="mt-1.5 grid grid-cols-4 gap-3 text-[10.5px] leading-[14px]">
            {[
              "Fill in your details in section 1.",
              "Read and tick every box in section 3.",
              "Sign and date section 4 (parent/guardian too, if applicable).",
              `Scan or photograph both pages clearly and email them to ${RECRUITMENT_EMAIL}.`,
            ].map((step, index) => (
              <li key={step} className="flex gap-1.5">
                <span className="font-bold" style={{ color: ACCENT }}>{index + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ol>
        </div>

        {/* Selection */}
        <div className="mt-4 rounded-[8px] text-white px-5 py-4" style={{ background: `linear-gradient(135deg, ${NAVY}, ${ACCENT})` }}>
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-bold tracking-[.16em]" style={{ color: "#9CC3FF" }}>YOUR SELECTION</p>
              <p className="text-[19px] font-bold mt-1">{fees.name} · {fees.duration}</p>
              <p className="text-[12.5px] mt-0.5 text-white/80">Payment plan: <b className="text-white">{plan.name}</b> · Applying from: <b className="text-white">{regions[region].name}</b></p>
            </div>
            <div className="text-right">
              <p className="text-[10px] text-white/70">Final payable amount</p>
              <p className="text-[24px] font-bold" style={{ color: "#9CC3FF" }}>{money(plan.total)}</p>
              {TAX_LABELS.show && <p className="text-[9.5px] text-white/70">{TAX_LABELS.inclusive}</p>}
            </div>
          </div>
          <div className={`mt-3 grid gap-2.5 text-[11px] ${PRICING_DISPLAY.showStandardPrice ? "grid-cols-5" : "grid-cols-2"}`}>
            {[
              ...(PRICING_DISPLAY.showStandardPrice
                ? [
                    ["Standard price", money(summary.standardPrice)],
                    ["Discount", `${summary.discountPercent}%`],
                    ["Discount amount", `−${money(summary.discountAmount)}`],
                  ]
                : []),
              ["Initial payment due", money(summary.atRegistration)],
              ["Remaining balance", money(summary.remaining)],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[6px] bg-white/10 px-3 py-2">
                <p className="text-white/70">{label}</p>
                <p className="font-bold text-[13px] mt-0.5">{value}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Schedule */}
        <p className="mt-4 text-[12.5px] font-bold">Your payment schedule</p>
        <table className="mt-1.5 w-full border-collapse text-[11.5px]">
          <thead>
            <tr className="bg-[#F3F3F3] text-left">
              <th className="border border-black/25 px-2.5 py-1.5 w-[22%]">Payment</th>
              <th className="border border-black/25 px-2.5 py-1.5 w-[28%]">When to pay</th>
              <th className="border border-black/25 px-2.5 py-1.5 w-[18%] text-right">Amount</th>
              <th className="border border-black/25 px-2.5 py-1.5">Paid on / reference <span className="font-normal text-black/50">(office use)</span></th>
            </tr>
          </thead>
          <tbody>
            {plan.payments.map((payment) => (
              <tr key={payment.label}>
                <td className="border border-black/25 px-2.5 py-2 font-bold">{payment.label}</td>
                <td className="border border-black/25 px-2.5 py-2">{payment.window}</td>
                <td className="border border-black/25 px-2.5 py-2 text-right font-bold">{money(payment.amount)}</td>
                <td className="border border-black/25 px-2.5 py-2" />
              </tr>
            ))}
            <tr style={{ background: SOFT }}>
              <td colSpan={2} className="border border-black/25 px-2.5 py-2 font-bold">Final payable amount{TAX_LABELS.show && ` ${TAX_LABELS.bracket}`}</td>
              <td className="border border-black/25 px-2.5 py-2 text-right font-bold">{money(plan.total)}</td>
              <td className="border border-black/25 px-2.5 py-2" />
            </tr>
          </tbody>
        </table>
        <p className="text-[9.5px] text-black/55 mt-1">
          Week windows count from your internship start date. ARINSA AI MINDS will confirm the exact due dates by email. Instalments are never charged automatically.
        </p>

        <Section number={1} title="YOUR DETAILS">
          <div className="grid grid-cols-2 gap-x-5 gap-y-2.5">
            <Field label="Full name" hint="as on your ID" />
            <Field label="Date of birth" hint="DD / MM / YYYY" />
            <Field label="Mobile number" hint={international ? "with country code" : undefined} />
            <Field label="Email address" />
            <Field label="Residential address" wide />
            <Field label={international ? "City and country" : "City"} />
            <Field label={international ? "Postal code" : "PIN code"} />
            <div className="col-span-2">
              <span className="text-[11.5px] font-bold">I am currently</span>
              <span className="text-[9.5px] text-black/50"> — tick one · open to everyone, from any background</span>
              <div className="mt-1.5 flex flex-wrap gap-x-6 gap-y-1 text-[11.5px]">
                {["Student", "Graduate", "Working professional", "Between jobs", "Other"].map((option) => (
                  <span key={option} className="flex items-center gap-1.5"><Tick size={13} /> {option}</span>
                ))}
              </div>
            </div>
            <Field label="Highest qualification" hint="any stream, e.g. B.Com, BA, B.Sc, Diploma" />
            <Field label="College / organisation" hint="current or most recent" />
          </div>
        </Section>
      </PageFrame>

      {/* ================= PAGE 2 ================= */}
      <PageFrame page={2} total={2}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src={arinsaLogo} alt="" className="w-[52px] h-[52px] object-contain" />
            <div>
              <p className="text-[13px] font-bold">Internship Enrolment &amp; Payment Plan Form</p>
              <p className="text-[11px] text-black/60">{fees.name} · {plan.name} · {money(plan.total)}</p>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-bold">Full name</p>
            <div className="mt-1 w-[230px] h-[26px] rounded-[5px] border border-black/35" />
          </div>
        </div>

        <Section number={2} title="PROGRAMME & PLAN CONFIRMATION">
          <div className="flex gap-6 text-[11.5px]">
            <span className="flex items-center gap-2"><Tick checked /> {fees.name} ({fees.duration})</span>
            <span className="flex items-center gap-2"><Tick checked /> {plan.name} — {money(plan.total)} final payable</span>
          </div>
          <p className="text-[10px] text-black/55 mt-1.5">Pre-filled from your online selection. To change it, download a new form from the ARINSA website.</p>
        </Section>

        <Section number={3} title="PLEASE READ AND TICK EACH BOX">
          <ul className="space-y-2">
            {acknowledgements(programme).map((text) => (
              <li key={text} className="flex gap-2.5 text-[11.5px] leading-[16px]">
                <span className="pt-[1px]"><Tick /></span>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </Section>

        <Section number={4} title="DECLARATION & SIGNATURES">
          <p className="text-[11.5px] leading-[16px]">
            I declare that the information in this form is accurate and that I voluntarily choose the programme and payment plan shown above.
          </p>
          <div className="mt-3 grid grid-cols-2 gap-x-5 gap-y-3">
            {[
              ["Your signature", ""],
              ["Date", "DD / MM / YYYY"],
              ["Parent / guardian name", "if applicable"],
              ["Parent / guardian signature", "if applicable"],
              ["Place", ""],
            ].map(([label, hint]) => (
              <div key={label}>
                <div className="flex items-baseline justify-between">
                  <span className="text-[11.5px] font-bold">{label}</span>
                  {hint && <span className="text-[9.5px] text-black/50">{hint}</span>}
                </div>
                <div className="mt-1 h-[38px] rounded-[5px] border border-black/35" />
              </div>
            ))}
          </div>
        </Section>

        <Section number={5} title="BEFORE YOU SEND — QUICK CHECKLIST">
          <div className="grid grid-cols-2 gap-x-5 gap-y-1.5 text-[11.5px]">
            {[
              "All details in section 1 are filled in",
              "Every box in section 3 is ticked",
              "Form is signed and dated",
              "Both pages are scanned clearly",
            ].map((item) => (
              <span key={item} className="flex items-center gap-2"><Tick size={13} /> {item}</span>
            ))}
          </div>
          <p className="mt-2.5 text-[11.5px]">
            Email both pages to <b>{RECRUITMENT_EMAIL}</b> with the subject <b>“{fees.name} – {plan.name} – Your Name”</b>, then make your first payment of <b>{money(summary.atRegistration)}</b> using the payment link sent from <b>{RECRUITMENT_EMAIL}</b>.
          </p>
        </Section>

        <section className="mt-5 rounded-[8px] border border-dashed border-black/40 px-4 py-3">
          <p className="text-[11px] font-bold tracking-wide">FOR ARINSA AI MINDS OFFICE USE ONLY</p>
          <div className="mt-2 grid grid-cols-3 gap-4">
            {["Application received on", "Payment plan verified by", "Enrolment status"].map((label) => (
              <div key={label}>
                <p className="text-[10px] text-black/60">{label}</p>
                <div className="mt-1 h-[26px] border-b border-black/40" />
              </div>
            ))}
          </div>
        </section>
      </PageFrame>
    </div>
  );
});

export default EnrolmentFormPages;
