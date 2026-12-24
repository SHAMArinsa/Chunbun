import { useState } from "react";
import { Link } from "react-router-dom";
import {
  BadgeCheck,
  BriefcaseBusiness,
  CalendarClock,
  Check,
  CheckCircle2,
  Download,
  Eye,
  FileSignature,
  FileText,
  Info,
  Loader2,
  Lock,
  Mail,
  MousePointerClick,
  PenLine,
  Rocket,
  ShieldCheck,
  Sparkles,
  Wallet,
} from "lucide-react";

import useEnrolmentPdf from "./useEnrolmentPdf";
import {
  RECRUITMENT_EMAIL,
  enrolSteps,
  formatMoney,
  paymentTerms,
  planSummary,
  programmeOrder,
  PLAN_CHOICE_MESSAGE,
  PRICING_DISPLAY,
  TAX_LABELS,
  bestPlan,
  regionOrder,
  regions,
  planTagline,
} from "../../data/paymentPlans";

/* Same per-programme colours as the programme cards above. */
const themes = {
  advanced: {
    icon: Rocket,
    text: "text-[#1559bd]",
    soft: "bg-blue-50",
    border: "border-[#1559bd]",
    ring: "ring-[#1559bd]",
    dot: "bg-[#1559bd]",
    button: "bg-[#1559bd] hover:bg-[#0e479f]",
    gradient: "from-[#071B3B] to-[#1559bd]",
    accent: "accent-[#1559bd]",
  },
  career: {
    icon: BriefcaseBusiness,
    text: "text-violet-600",
    soft: "bg-violet-50",
    border: "border-violet-600",
    ring: "ring-violet-600",
    dot: "bg-violet-600",
    button: "bg-violet-700 hover:bg-violet-800",
    gradient: "from-[#1e1147] to-violet-700",
    accent: "accent-violet-600",
  },
};

const stepIcons = [MousePointerClick, Wallet, Download, PenLine, Mail, CalendarClock];

const StepHeading = ({ number, title, hint, theme }) => (
  <div className="flex items-start gap-3">
    <span className={`w-9 h-9 shrink-0 rounded-full text-white font-bold grid place-items-center ${theme.dot}`}>{number}</span>
    <div>
      <h3 className="text-xl md:text-2xl font-bold text-[#071B3B]">{title}</h3>
      {hint && <p className="text-sm text-slate-500 mt-0.5">{hint}</p>}
    </div>
  </div>
);

const Radio = ({ selected, theme }) => (
  <span className={`w-6 h-6 shrink-0 rounded-full border-2 grid place-items-center transition ${selected ? `${theme.border} ${theme.dot}` : "border-slate-300 bg-white"}`}>
    {selected && <Check size={14} strokeWidth={3} className="text-white" />}
  </span>
);

export default function FlexiblePay({ programme, onProgrammeChange, initialPlan, onPlanChange, region, onRegionChange }) {
  const allFees = regions[region].fees;
  const money = (amount) => formatMoney(amount, region);
  const [planByProgramme, setPlanByProgramme] = useState(() => {
    const defaults = Object.fromEntries(programmeOrder.map((slug) => [slug, "full"]));
    const valid = allFees[programme].plans.some((plan) => plan.id === initialPlan);
    return valid ? { ...defaults, [programme]: initialPlan } : defaults;
  });
  const [confirmed, setConfirmed] = useState(false);

  const fees = allFees[programme];
  const visiblePlans = fees.plans;
  const planId = planByProgramme[programme];
  const { downloading, error, clearError, start: startDownload, offscreenForm } = useEnrolmentPdf(programme, planId, region);
  const summary = planSummary(programme, planId, region);
  const theme = themes[programme];

  const changeRegion = (slug) => {
    onRegionChange(slug, planId);
    setConfirmed(false);
    clearError();
  };

  const changeProgramme = (slug) => {
    onProgrammeChange(slug);
    setConfirmed(false);
    clearError();
  };

  const choosePlan = (id) => {
    setPlanByProgramme((current) => ({ ...current, [programme]: id }));
    onPlanChange?.(id);
    setConfirmed(false);
    clearError();
  };

  const downloadPdf = () => {
    if (confirmed) startDownload();
  };

  const mailSubject = encodeURIComponent(`${fees.name} – ${summary.plan.name} – Enrolment`);
  const previewUrl = `/internship/enrolment-form?programme=${programme}&plan=${planId}${region === "international" ? "&region=international" : ""}`;

  return (
    <section id="flexible-pay" className="bg-[#f6f9ff] border-t border-blue-100 py-16 md:py-20 scroll-mt-24">
      <div className="max-w-[1100px] mx-auto px-6">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto">
          <span className="inline-flex items-center gap-2 rounded-full bg-white border border-blue-100 shadow-sm px-4 py-1.5 text-xs md:text-sm font-bold text-[#1559bd]">
            <Sparkles size={15} /> ARINSA Flexible Pay – Learn Now, Pay in Instalments
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#071B3B] mt-5">Flexible Internship Fee Payment Plans</h2>
          <p className="text-xl font-semibold mt-3 bg-gradient-to-r from-[#1559bd] to-violet-600 bg-clip-text text-transparent">
            Your Internship. Your Payment Choice.
          </p>
          <p className="text-lg leading-8 text-slate-600 mt-3">
            Invest in your future with flexible payment options. Choose to pay your internship
            programme fee in full or through convenient instalments.
          </p>
        </div>

        <div className="mt-12 rounded-3xl bg-white border border-slate-200 shadow-[0_20px_60px_-30px_rgba(7,27,59,.35)] p-5 sm:p-8 md:p-10">
          {/* Step 1: programme */}
          <StepHeading number={1} title="Pick your internship" hint="Payment options change based on the programme you choose." theme={theme} />
          <div className="mt-5 flex flex-col sm:flex-row sm:items-center gap-3">
            <p id="region-label" className="font-bold text-[#071B3B]">I am applying from</p>
            <div role="radiogroup" aria-labelledby="region-label" className="grid grid-cols-2 sm:inline-grid gap-1 rounded-xl bg-slate-100 p-1">
              {regionOrder.map((slug) => (
                <button
                  key={slug}
                  type="button"
                  role="radio"
                  aria-checked={slug === region}
                  onClick={() => changeRegion(slug)}
                  className={`min-h-11 px-5 rounded-lg text-sm font-bold transition ${slug === region ? `bg-white shadow ${theme.text}` : "text-slate-600 hover:text-[#071B3B]"}`}
                >
                  {regions[slug].name}
                </button>
              ))}
            </div>
            <p aria-live="polite" className="text-sm text-slate-600">{regions[region].currencyLabel}</p>
          </div>
          <div role="radiogroup" aria-label="Internship programme" className="grid sm:grid-cols-2 gap-4 mt-5">
            {programmeOrder.map((slug) => {
              const item = allFees[slug];
              const itemTheme = themes[slug];
              const Icon = itemTheme.icon;
              const selected = slug === programme;
              return (
                <button
                  key={slug}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  onClick={() => changeProgramme(slug)}
                  className={`text-left rounded-2xl border-2 p-5 flex items-center gap-4 transition ${selected ? `${itemTheme.border} ${itemTheme.soft}` : "border-slate-200 hover:border-slate-300 bg-white"}`}
                >
                  <span className={`w-12 h-12 shrink-0 rounded-xl grid place-items-center ${selected ? "bg-white" : itemTheme.soft} ${itemTheme.text}`}>
                    <Icon size={24} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-bold text-lg text-[#071B3B]">{item.name}</span>
                    <span className="block text-sm text-slate-600">
                      {item.duration} · {money(bestPlan(slug, region).total)} with full payment
                    </span>
                    <span className={`block text-xs font-bold mt-1 ${itemTheme.text}`}>
                      {item.plans.length} ways to pay
                    </span>
                  </span>
                  <Radio selected={selected} theme={itemTheme} />
                </button>
              );
            })}
          </div>

          {/* Step 2: plan */}
          <div className="mt-12">
            <StepHeading number={2} title="Choose how you'd like to pay" hint={PLAN_CHOICE_MESSAGE} theme={theme} />
            <div
              role="radiogroup"
              aria-label={`Payment plans for ${fees.name}`}
              className={`grid gap-4 mt-6 ${visiblePlans.length > 2 ? `sm:grid-cols-2 ${visiblePlans.length > 3 ? "lg:grid-cols-4" : "lg:grid-cols-3"}` : "sm:grid-cols-2"}`}
            >
              {visiblePlans.map((plan) => {
                const selected = plan.id === planId;
                const isFull = plan.id === "full";
                const discountAmount = fees.standardPrice - plan.total;
                return (
                  <button
                    key={plan.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => choosePlan(plan.id)}
                    className={`relative text-left rounded-2xl border-2 p-5 flex flex-col bg-white transition hover:-translate-y-0.5 ${selected ? `${theme.border} shadow-lg` : "border-slate-200 hover:border-slate-300 hover:shadow-md"}`}
                  >
                    {isFull ? (
                      <span className="self-start rounded-lg bg-emerald-700 text-white text-[10.5px] leading-4 font-bold uppercase tracking-wider px-2.5 py-1 mb-2 shadow-sm">
                        {plan.badge}
                      </span>
                    ) : (
                      <span className={`block text-[10.5px] leading-4 font-bold uppercase tracking-wider py-1 mb-2 ${theme.text}`}>{plan.badge}</span>
                    )}
                    <span className="flex items-center justify-between gap-3">
                      <span className="font-bold text-[#071B3B]">{plan.name}</span>
                      <Radio selected={selected} theme={theme} />
                    </span>
                    <span className="block text-xs text-slate-600 mt-1">{planTagline(programme, plan, region)}</span>

                    <span className={`mt-4 rounded-xl px-3 py-3 ${selected ? theme.soft : "bg-slate-50"}`}>
                      {PRICING_DISPLAY.showStandardPrice && (
                        <>
                          <span className="flex justify-between gap-2 text-xs text-slate-600">
                            <span>Standard price</span>
                            <span className="font-semibold">{money(fees.standardPrice)}</span>
                          </span>
                          <span className="mt-1.5 inline-flex rounded-full bg-emerald-100 text-emerald-700 text-xs font-bold px-2 py-0.5">
                            {plan.discountPercent}% off · Save {money(discountAmount)}
                          </span>
                        </>
                      )}
                      <span className="block text-xs text-slate-600 mt-2">Final payable{TAX_LABELS.show && ` · ${TAX_LABELS.short}`}</span>
                      <span className="block text-2xl font-bold text-[#071B3B]">{money(plan.total)}</span>
                    </span>

                    <span className="block mt-3 space-y-1.5 text-sm">
                      {plan.payments.map((payment, index) => (
                        <span key={payment.label} className="flex justify-between gap-3 text-slate-600">
                          <span className="flex items-center gap-1.5">
                            <CalendarClock size={14} className="text-slate-400 shrink-0" />
                            {index === 0 ? "At registration" : payment.window.replace("Between ", "")}
                          </span>
                          <span className="font-semibold text-[#071B3B]">{money(payment.amount)}</span>
                        </span>
                      ))}
                    </span>
                  </button>
                );
              })}
            </div>

            {programme === "advanced" && (
              <p className="text-sm text-slate-500 mt-4 flex gap-2">
                <Info size={16} className="shrink-0 mt-0.5" />
                The Advanced Internship offers Full Payment or 2 Instalments. 3 and 4 instalment plans are available for the Career Internship only.
              </p>
            )}
          </div>

          {/* Step 3 + 4 */}
          <div className="grid lg:grid-cols-[1.15fr_1fr] gap-6 mt-12">
            <div aria-live="polite">
              <StepHeading number={3} title="Check & confirm" theme={theme} />
              <div className="mt-5 rounded-2xl border border-slate-200 bg-slate-50/60 p-5 md:p-6">
                <dl className="divide-y divide-slate-200 text-sm">
                  {[
                    ["Internship programme", fees.name],
                    ["Duration", fees.duration],
                    ["Applying from", regions[region].name],
                    ["Payment plan", summary.plan.name],
                    ...(PRICING_DISPLAY.showStandardPrice
                      ? [
                          ["Standard programme price", money(summary.standardPrice)],
                          ["Discount", `${summary.discountPercent}%`],
                          ["Discount amount", `−${money(summary.discountAmount)}`],
                        ]
                      : []),
                    [`Final payable amount${TAX_LABELS.show ? ` (${TAX_LABELS.short})` : ""}`, money(summary.plan.total)],
                    ["Initial payment due", money(summary.atRegistration)],
                    ["Remaining balance", money(summary.remaining)],
                  ].map(([label, value]) => (
                    <div key={label} className="flex justify-between gap-4 py-2.5">
                      <dt className="text-slate-500">{label}</dt>
                      <dd className="font-bold text-[#071B3B] text-right">{value}</dd>
                    </div>
                  ))}
                  <div className="py-2.5">
                    <dt className="text-slate-500">Upcoming payments</dt>
                    <dd className="mt-2">
                      {summary.rest.length === 0 ? (
                        <span className="font-semibold text-[#071B3B]">None — you're all paid at registration 🎉</span>
                      ) : (
                        <ol className="space-y-2">
                          {summary.rest.map((payment) => (
                            <li key={payment.label} className="flex items-center justify-between gap-4 rounded-lg bg-white border border-slate-200 px-3 py-2">
                              <span className="text-slate-600">
                                <span className="font-semibold text-[#071B3B]">{payment.label}</span> · {payment.window}
                              </span>
                              <span className="font-bold text-[#071B3B]">{money(payment.amount)}</span>
                            </li>
                          ))}
                        </ol>
                      )}
                    </dd>
                  </div>
                </dl>

                {summary.plan.id === "full" ? (
                  <p className="mt-4 rounded-xl bg-emerald-50 border border-emerald-200 p-3 text-sm text-emerald-900 flex gap-2">
                    <BadgeCheck size={18} className="shrink-0 mt-0.5" />
                    {PRICING_DISPLAY.showStandardPrice
                      ? `Great choice — you get our highest discount of ${summary.discountPercent}%, saving ${money(summary.discountAmount)} on the standard price.`
                      : "Great choice — full payment has our lowest final payable amount."}
                  </p>
                ) : (
                  <p className={`mt-4 rounded-xl border p-3 text-sm flex gap-2 ${theme.soft} ${theme.border} text-[#071B3B]`}>
                    <Info size={18} className={`shrink-0 mt-0.5 ${theme.text}`} />
                    {PRICING_DISPLAY.showStandardPrice
                      ? `You save ${money(summary.discountAmount)} (${summary.discountPercent}%) with this plan. Want the biggest saving? Full payment gets our highest discount of ${bestPlan(programme, region).discountPercent}% — ${money(bestPlan(programme, region).total)} in one payment.`
                      : `Want the lowest final amount? Full payment is ${money(bestPlan(programme, region).total)} in one payment.`}
                  </p>
                )}

                <label className={`mt-4 flex gap-3 items-start rounded-xl border-2 p-4 text-sm leading-6 cursor-pointer transition ${confirmed ? `${theme.border} bg-white` : "border-dashed border-slate-300 bg-white hover:border-slate-400"}`}>
                  <input
                    type="checkbox"
                    checked={confirmed}
                    onChange={(event) => setConfirmed(event.target.checked)}
                    className={`mt-1 w-5 h-5 shrink-0 ${theme.accent}`}
                  />
                  <span className="text-slate-700">
                    I confirm I have selected the <strong>{fees.name}</strong> with the <strong>{summary.plan.name}</strong> plan,
                    and I agree to pay the final payable amount of <strong>{money(summary.plan.total)}</strong> as per the schedule above.
                  </span>
                </label>
              </div>
            </div>

            <div>
              <StepHeading number={4} title="Get your enrolment form" theme={theme} />
              <div className={`mt-5 rounded-2xl bg-gradient-to-br ${theme.gradient} text-white p-6 md:p-7 flex flex-col min-h-[calc(100%-3.75rem)]`}>
                <span className="w-12 h-12 rounded-xl bg-white/15 grid place-items-center">
                  <FileText size={24} />
                </span>
                <p className="text-lg font-bold mt-4">Your personalised PDF form</p>
                <p className="text-sm text-white/80 mt-1 leading-6">
                  Your programme, payment plan and schedule are filled in for you. Just print it, add your details, sign and send.
                </p>

                {confirmed ? (
                  <ul className="mt-4 space-y-1.5 text-sm">
                    <li className="flex gap-2"><CheckCircle2 size={17} className="shrink-0 mt-0.5 text-emerald-300" /> {fees.name} · {fees.duration}</li>
                    <li className="flex gap-2"><CheckCircle2 size={17} className="shrink-0 mt-0.5 text-emerald-300" /> {summary.plan.name} · {money(summary.plan.total)} total</li>
                  </ul>
                ) : (
                  <p className="mt-4 rounded-xl bg-white/10 border border-white/20 p-3 text-sm flex gap-2">
                    <Lock size={16} className="shrink-0 mt-0.5" />
                    Tick the confirmation box in step 3 to unlock your form.
                  </p>
                )}

                <button
                  type="button"
                  onClick={downloadPdf}
                  disabled={!confirmed || downloading}
                  className="mt-6 w-full rounded-xl bg-white text-[#071B3B] hover:bg-blue-50 disabled:opacity-50 disabled:cursor-not-allowed font-bold px-5 py-3.5 flex items-center justify-center gap-2 shadow-lg shadow-black/10 transition"
                >
                  {downloading ? <Loader2 size={18} className="animate-spin" /> : <Download size={18} />}
                  {downloading ? "Creating your PDF…" : "Download Internship Enrolment & Payment Form"}
                </button>
                <p className="text-xs text-white/60 mt-2 text-center">PDF · 2 pages · A4</p>

                {confirmed && (
                  <Link
                    to={previewUrl}
                    target="_blank"
                    rel="noopener"
                    className="mt-2 text-sm text-white/85 hover:text-white flex items-center justify-center gap-2 underline underline-offset-4"
                  >
                    <Eye size={16} /> Preview the form first
                  </Link>
                )}
                {error && <p role="alert" className="text-sm text-red-200 mt-3">{error}</p>}

                <a
                  href={`mailto:${RECRUITMENT_EMAIL}?subject=${mailSubject}`}
                  className="mt-auto pt-5 text-sm text-white/85 hover:text-white flex items-start gap-2"
                >
                  <Mail size={16} className="shrink-0 mt-0.5" />
                  <span>
                    Send it to
                    <span className="block font-semibold text-white">{RECRUITMENT_EMAIL}</span>
                  </span>
                </a>
              </div>
            </div>

            {/* Off-screen copy of the form, rendered only while the PDF is being created */}
            {offscreenForm}
          </div>
        </div>

        {/* How to enrol */}
        <div className="mt-14">
          <h3 className="text-2xl md:text-3xl font-bold text-[#071B3B] text-center">How to Enrol</h3>
          <p className="text-slate-600 text-center mt-2">Six simple steps from choosing your plan to starting your internship.</p>
          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
            {enrolSteps.map((step, index) => {
              const Icon = stepIcons[index] || FileSignature;
              return (
                <li key={step} className="relative rounded-2xl bg-white border border-slate-200 p-5 flex gap-4">
                  <span className="w-11 h-11 shrink-0 rounded-xl bg-blue-50 text-[#1559bd] grid place-items-center">
                    <Icon size={21} />
                  </span>
                  <span>
                    <span className="block text-xs font-bold text-[#1559bd]">STEP {index + 1}</span>
                    <span className="block text-sm text-slate-700 leading-6 mt-0.5">{step}</span>
                  </span>
                </li>
              );
            })}
          </ol>
        </div>

        {/* Terms */}
        <div className="mt-10 rounded-2xl bg-white border border-slate-200 p-6 md:p-8">
          <h3 className="text-xl font-bold text-[#071B3B] flex items-center gap-2">
            <ShieldCheck size={21} className="text-[#1559bd]" /> Important Terms &amp; Conditions
          </h3>
          <ul className="mt-5 grid md:grid-cols-2 gap-x-8 gap-y-3">
            {paymentTerms.map((term) => (
              <li key={term} className="flex gap-3 text-sm text-slate-600 leading-6">
                <CheckCircle2 size={17} className="shrink-0 mt-1 text-[#1559bd]" />
                {term}
              </li>
            ))}
          </ul>
          <p className="text-xs text-slate-500 mt-6 pt-4 border-t border-slate-100 leading-5">
            ARINSA Flexible Pay is a direct instalment schedule with ARINSA AI MINDS. It is not a loan, EMI or credit product, and future
            instalments are never charged automatically — you pay each instalment yourself within its payment window.
          </p>
        </div>
      </div>
    </section>
  );
}
