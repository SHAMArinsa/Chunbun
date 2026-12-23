import { useEffect, useRef } from "react";
import { ArrowRight, X } from "lucide-react";
import useEnquiryForm from "./forms/useEnquiryForm";
import { Field, PrivacyNote, SendEmail } from "./forms/FormParts";

const fields = {
  firstName: { label: "First name", required: true, max: 60, type: "person", autoComplete: "given-name" },
  lastName: { label: "Last name", required: true, max: 59, type: "person", autoComplete: "family-name" },
  email: { label: "Email address", required: true, max: 254, type: "email", autoComplete: "email" },
  phone: { label: "Phone number", max: 40, type: "tel", autoComplete: "tel" },
  company: { label: "Company name", max: 150, autoComplete: "organization" },
  service: { label: "Service", required: true, max: 100, options: ["AI Strategy & Consulting", "Generative AI Solutions", "AI Agents & Automation", "Data Analytics & BI", "Web Development", "Mobile App Development", "Cloud & DevOps", "Custom Software Development"] },
  budget: { label: "Budget range", required: true, max: 50, options: ["Less than $5,000", "$5,000 - $10,000", "$10,000 - $25,000", "$25,000+"] },
  timeline: { label: "Timeline", required: true, max: 50, options: ["Immediately", "Within 1 Month", "Within 3 Months", "Just Exploring"] },
  message: { label: "About your project", required: true, max: 5_000, rows: 6, hint: "What should improve, and which systems are involved?" },
};

const toEmail = (v) => ({
  subject: `Proposal request: ${v.service}`,
  rows: [["Name", `${v.firstName} ${v.lastName}`], ["Email", v.email], ["Phone", v.phone], ["Company", v.company], ["Service", v.service], ["Budget", v.budget], ["Timeline", v.timeline]],
  message: v.message,
});

export default function QuoteModal({ isOpen, onClose }) {
  const dialog = useRef(null);
  const form = useEnquiryForm({ fields, toEmail });

  /* A real dialog: the browser keeps the focus inside, closes it with Escape
     and returns the focus to the button that opened it. */
  useEffect(() => {
    const node = dialog.current;
    if (isOpen && !node.open) node.showModal();
    if (!isOpen && node.open) node.close();
  }, [isOpen]);

  return (
    <dialog
      ref={dialog}
      onClose={onClose}
      aria-labelledby="proposal-title"
      className="m-auto w-[calc(100%-2rem)] max-w-6xl max-h-[90vh] overflow-y-auto overscroll-contain rounded-3xl bg-white p-5 text-left shadow-2xl backdrop:bg-black/70 sm:p-8"
    >
      {isOpen && (
        <>
          <button type="button" aria-label="Close" onClick={() => dialog.current.close()} className="float-right p-1 text-[#071B3B]"><X size={28} /></button>
          <h2 id="proposal-title" className="text-3xl font-bold text-[#071B3B] sm:text-4xl">Request a Proposal</h2>
          <p className="mb-8 mt-3 text-gray-600">Tell us about your project. We will review it and reply about scope, estimated cost and timeline.</p>

          {form.email ? (
            <SendEmail email={form.email} onEdit={form.edit} />
          ) : (
            <form onSubmit={form.submit} noValidate className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                {["firstName", "lastName", "email", "phone", "company", "service", "budget", "timeline"].map((name) => <Field key={name} {...form.field(name)} />)}
              </div>
              <Field {...form.field("message")} />
              <PrivacyNote />
              <button type="submit" className="flex items-center gap-2 rounded-xl bg-[#1E40AF] px-8 py-4 font-semibold text-white hover:bg-[#1D4ED8]">
                Prepare my email <ArrowRight size={18} />
              </button>
            </form>
          )}
        </>
      )}
    </dialog>
  );
}
