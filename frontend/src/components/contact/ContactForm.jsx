import { ArrowRight } from "lucide-react";
import useEnquiryForm from "../forms/useEnquiryForm";
import { Field, PrivacyNote, SendEmail } from "../forms/FormParts";

const fields = {
  name: { label: "Your name", required: true, max: 120, type: "person", autoComplete: "name" },
  email: { label: "Email address", required: true, max: 254, type: "email", autoComplete: "email" },
  company: { label: "Company name", max: 150, autoComplete: "organization" },
  phone: { label: "Phone number", max: 40, type: "tel", autoComplete: "tel" },
  subject: { label: "Subject", required: true, max: 150 },
  message: { label: "How can we help?", required: true, max: 5_000, rows: 6 },
};

const toEmail = (v) => ({
  subject: `Website enquiry: ${v.subject}`,
  rows: [["Name", v.name], ["Email", v.email], ["Phone", v.phone], ["Company", v.company]],
  message: v.message,
});

export default function ContactForm() {
  const form = useEnquiryForm({ fields, toEmail });
  if (form.email) return <SendEmail email={form.email} onEdit={form.edit} />;

  return (
    <form onSubmit={form.submit} noValidate className="space-y-5">
      <div className="grid gap-5 md:grid-cols-2">
        {["name", "email", "company", "phone"].map((name) => <Field key={name} {...form.field(name)} />)}
      </div>
      <Field {...form.field("subject")} />
      <Field {...form.field("message")} />
      <PrivacyNote />
      <button type="submit" className="flex items-center gap-2 rounded-xl bg-[#2563EB] px-8 py-4 font-semibold text-white transition-all duration-300 hover:bg-[#1D4ED8]">
        Prepare my email <ArrowRight size={18} />
      </button>
    </form>
  );
}
