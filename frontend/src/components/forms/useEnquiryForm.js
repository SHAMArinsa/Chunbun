import { useState } from "react";
import { findErrors, writeEmail } from "../../lib/enquiry";

/* Checks the answers, then writes the email. toEmail(values) returns
   { subject, rows, message }. email is null until the form is complete. */
export default function useEnquiryForm({ fields, toEmail }) {
  const [values, setValues] = useState(() => Object.fromEntries(Object.keys(fields).map((name) => [name, ""])));
  const [errors, setErrors] = useState({});
  const [email, setEmail] = useState(null);

  const change = ({ target: { name, value } }) => {
    setValues((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
  };

  const submit = (event) => {
    event.preventDefault();
    const found = findErrors(fields, values);
    setErrors(found);
    const first = Object.keys(fields).find((name) => found[name]);
    if (first) {
      event.currentTarget.elements.namedItem(first)?.focus();
      return;
    }
    setEmail(writeEmail(toEmail(Object.fromEntries(Object.entries(values).map(([name, value]) => [name, value.trim()])))));
  };

  const field = (name) => ({ name, ...fields[name], value: values[name], error: errors[name], onChange: change });
  return { field, submit, email, edit: () => setEmail(null) };
}
