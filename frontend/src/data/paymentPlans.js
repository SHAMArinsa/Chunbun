/* ============================================================
   ARINSA FLEXIBLE PAY — internship pricing (single source of truth)
   Standard programme price + discount per payment option.
   Final amounts and instalments are fixed by ARINSA AI MINDS and set
   explicitly below; never derive instalments by dividing totals.
============================================================ */

export const RECRUITMENT_EMAIL = "recruitment@arinsaaiminds.com";


export const programmeFees = {
  advanced: {
    slug: "advanced",
    name: "Advanced Internship",
    duration: "12 Weeks",
    standardPrice: 8000,
    plans: [
      {
        id: "full",
        name: "Full Payment",
        badge: "BEST VALUE – MAXIMUM DISCOUNT",
        discountPercent: 38,
        total: 4960,
        payments: [{ label: "Full payment", window: "At registration", amount: 4960 }],
      },
      {
        id: "2",
        name: "2 Instalments",
        badge: "FLEXIBLE PAYMENT – SPECIAL DISCOUNT",
        tagline: "Pay in 2 convenient instalments.",
        discountPercent: 33,
        total: 5360,
        payments: [
          { label: "1st instalment", window: "At registration", amount: 3216 },
          { label: "2nd instalment", window: "Between Week 5–8", amount: 2144 },
        ],
      },
    ],
  },
  career: {
    slug: "career",
    name: "Career Internship",
    duration: "24 Weeks",
    standardPrice: 16000,
    plans: [
      {
        id: "full",
        name: "Full Payment",
        badge: "BEST VALUE – MAXIMUM DISCOUNT",
        discountPercent: 38,
        total: 9920,
        payments: [{ label: "Full payment", window: "At registration", amount: 9920 }],
      },
      {
        id: "2",
        name: "2 Instalments",
        badge: "FLEXIBLE PAYMENT – SPECIAL DISCOUNT",
        tagline: "Pay in 2 convenient instalments.",
        discountPercent: 33,
        total: 10720,
        payments: [
          { label: "1st instalment", window: "At registration", amount: 6432 },
          { label: "2nd instalment", window: "Between Week 8–18", amount: 4288 },
        ],
      },
      {
        id: "3",
        name: "3 Instalments",
        badge: "EXTENDED PAYMENT FLEXIBILITY",
        tagline: "Pay in 3 instalments across your internship.",
        discountPercent: 28,
        total: 11520,
        payments: [
          { label: "1st instalment", window: "At registration", amount: 4608 },
          { label: "2nd instalment", window: "Between Week 5–9", amount: 3456 },
          { label: "3rd instalment", window: "Between Week 14–18", amount: 3456 },
        ],
      },
      {
        id: "4",
        name: "4 Instalments",
        badge: "MAXIMUM PAYMENT FLEXIBILITY",
        tagline: "Spread your programme fee across four instalments.",
        discountPercent: 25,
        total: 12000,
        payments: [
          { label: "1st instalment", window: "At registration", amount: 4200 },
          { label: "2nd instalment", window: "Between Week 3–6", amount: 2600 },
          { label: "3rd instalment", window: "Between Week 8–12", amount: 2600 },
          { label: "4th instalment", window: "Between Week 14–18", amount: 2600 },
        ],
      },
    ],
  },
};

// Guard against typos: every plan must satisfy
//   standardPrice × discountPercent / 100 = standardPrice − total, and
//   the instalments must add up to total.
for (const programme of Object.values(programmeFees)) {
  for (const plan of programme.plans) {
    const discount = (programme.standardPrice * plan.discountPercent) / 100;
    const paid = plan.payments.reduce((sum, payment) => sum + payment.amount, 0);
    if (discount !== programme.standardPrice - plan.total || paid !== plan.total) {
      throw new Error(`Pricing mismatch in ${programme.name} – ${plan.name}`);
    }
  }
}

export const programmeOrder = ["advanced", "career"];

export const enrolSteps = [
  "Select your preferred internship programme.",
  "Choose Full Payment or your preferred Instalment Plan.",
  "Download the Internship Enrolment Form.",
  "Fill in all required details and sign the form.",
  `Email the photo copy of the form to ${RECRUITMENT_EMAIL}.`,
  `Complete the initial payment according to your selected payment plan (payment link will be sent from ${RECRUITMENT_EMAIL}).`,
];

// Show the standard programme price, discount % and discount amount.
// Approved by ARINSA AI MINDS for public display. Set to false to show only
// the final payable amounts and schedules.
export const PRICING_DISPLAY = {
  showStandardPrice: true,
};

// GST wording used across the website and the enrolment PDF.
// Switched off until the company's CA confirms the applicable tax treatment.
// No GST rate is assumed anywhere. Set show: true to display these labels.
export const TAX_LABELS = {
  show: false,
  short: "incl. GST", // after a total, e.g. "Final payable · incl. GST"
  bracket: "(Inclusive of GST)", // next to a programme fee
  inclusive: "Inclusive of GST", // under the total on the PDF
  note: "All programme fees, including instalment plan amounts, are inclusive of applicable GST. No additional GST will be charged.",
};

export const PLAN_CHOICE_MESSAGE =
  "Choose the payment option that works best for you. Pay in full to enjoy our highest available discount, or select a flexible instalment plan.";

export const paymentTerms = [
  "These are fee-based internship programmes. Participants are required to pay the applicable programme fee.",
  ...(TAX_LABELS.show ? [TAX_LABELS.note] : []),
  "Full payment and instalment options have different discount percentages and final payable amounts.",
  "The complete payment schedule is disclosed before enrolment.",
  "Participants selecting instalment plans must pay the first instalment at registration.",
  "All instalments must be paid within the specified deadlines confirmed by ARINSA AI MINDS.",
  "Participants must clear the complete programme fee according to their selected payment schedule.",
  "No salary or stipend will be provided during the internship.",
  "Eligible participants may receive interview opportunities for relevant openings at ARINSA AI MINDS or its partner companies, subject to vacancy availability and eligibility.",
  "Interview opportunities do not guarantee employment or job placement.",
  "Final recruitment decisions rest with the respective hiring companies.",
];

const inr = new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 });

export const formatINR = (amount) => inr.format(amount);

export function getPlan(programmeSlug, planId) {
  const programme = programmeFees[programmeSlug];
  if (!programme) return null;
  return programme.plans.find((plan) => plan.id === planId) || null;
}

export function planSummary(programmeSlug, planId) {
  const programme = programmeFees[programmeSlug];
  const plan = getPlan(programmeSlug, planId);
  if (!programme || !plan) return null;
  const [first, ...rest] = plan.payments;
  return {
    programme,
    plan,
    first,
    rest,
    atRegistration: first.amount,
    remaining: plan.total - first.amount,
    standardPrice: programme.standardPrice,
    discountPercent: plan.discountPercent,
    discountAmount: programme.standardPrice - plan.total,
  };
}

// Full-payment plan of a programme: the lowest final amount and highest discount.
export function bestPlan(programmeSlug) {
  return programmeFees[programmeSlug].plans.find((plan) => plan.id === "full");
}

// "Save ₹3,040 with Full Payment." or the plan's own tagline.
export function planTagline(programmeSlug, plan) {
  if (plan.id === "full") {
    return PRICING_DISPLAY.showStandardPrice
      ? `Save ${formatINR(programmeFees[programmeSlug].standardPrice - plan.total)} with Full Payment.`
      : "Our lowest price — one payment, nothing more to pay later.";
  }
  return plan.tagline;
}

export function scheduleText(plan) {
  return plan.payments
    .map((payment) => `${formatINR(payment.amount)} ${payment.window.replace(/^At /, "at ").replace(/^Between /, "between ")}`)
    .join(" + ");
}
