import { useEffect, useId, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { CONTACT_EMAIL, CONTACT_PHONE } from "../../lib/enquiry";

const box = "mt-2 w-full rounded-xl border bg-white p-4 text-[#071B3B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#3B82F6]";

export function Field({ label, name, value, error, onChange, required, max, type = "text", options, rows, autoComplete, hint }) {
  const id = useId();
  const props = {
    id, name, value, onChange, autoComplete,
    "aria-required": required || undefined,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": error ? `${id}-error` : undefined,
    className: `${box} ${error ? "border-red-600" : "border-gray-400"}`,
  };
  return (
    <div>
      <label htmlFor={id} className="font-semibold text-[#071B3B]">
        {label}{!required && <span className="font-normal text-gray-600"> (optional)</span>}
      </label>
      {options ? (
        <select {...props}>
          <option value="">Please choose</option>
          {options.map((option) => <option key={option}>{option}</option>)}
        </select>
      ) : rows ? (
        <textarea {...props} rows={rows} maxLength={max} placeholder={hint} />
      ) : (
        <input {...props} type={type === "person" ? "text" : type} maxLength={max} />
      )}
      {error && <p id={`${id}-error`} className="mt-2 text-sm font-medium text-red-700">{error}</p>}
    </div>
  );
}

export function PrivacyNote() {
  return (
    <p className="text-sm leading-6 text-gray-600">
      The next step prepares an email for you to send. This website does not store your details. See our{" "}
      <Link to="/privacy-policy" target="_blank" className="font-semibold text-[#1559bd] underline">Privacy Policy</Link>.
    </p>
  );
}

const button = "rounded-xl px-6 py-3 font-semibold";

/* The last step. The website cannot know whether the email was sent, so it
   never says that it was. */
export function SendEmail({ email, onEdit }) {
  const heading = useRef(null);
  const [copied, setCopied] = useState("");
  useEffect(() => heading.current.focus(), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email.body);
      setCopied("Copied. You can now paste it into your email.");
    } catch {
      setCopied("Copying was blocked. Please select the text below and copy it.");
    }
  };

  return (
    <div className="space-y-5 text-[#071B3B]">
      <h3 ref={heading} tabIndex={-1} className="text-2xl font-bold focus:outline-none">Your email is ready to send</h3>
      <p className="leading-7 text-gray-700">
        {email.fits
          ? "Choose how to send it. Your message is already written, and it reaches us only after you press Send in your email."
          : "Your message is too long to fill in automatically. Copy it first, then open your email and paste it in. It reaches us only after you press Send there."}
      </p>
      <div className="flex flex-wrap gap-3">
        {!email.fits && <button type="button" onClick={copy} className={`${button} bg-[#1E40AF] text-white hover:bg-[#1D4ED8]`}>1. Copy message</button>}
        <a href={email.links.app} className={`${button} bg-[#1E40AF] text-white hover:bg-[#1D4ED8]`}>{email.fits ? "Open email app" : "2. Open email app"}</a>
        <a href={email.links.gmail} target="_blank" rel="noreferrer" className={`${button} border border-[#1E40AF] text-[#1E40AF] hover:bg-blue-50`}>{email.fits ? "Open in Gmail" : "or open Gmail"}</a>
        {email.fits && <button type="button" onClick={copy} className={`${button} border border-gray-400 hover:bg-gray-50`}>Copy message</button>}
      </div>
      <p role="status" className="font-medium text-green-800 empty:hidden">{copied}</p>
      <dl className="rounded-xl border border-gray-300 bg-[#F8F9FB] p-4 leading-7">
        <div><dt className="inline font-semibold">To: </dt><dd className="inline">{CONTACT_EMAIL}</dd></div>
        <div><dt className="inline font-semibold">Subject: </dt><dd className="inline break-words">{email.subject}</dd></div>
        <dt className="sr-only">Message</dt>
        <dd tabIndex={0} className="mt-3 max-h-64 overflow-y-auto whitespace-pre-wrap break-words border-t border-gray-300 pt-3">{email.body}</dd>
      </dl>
      <p className="text-gray-700">
        <button type="button" onClick={onEdit} className="font-semibold text-[#1559bd] underline">Change my answers</button>
        {" "}or call <a href={`tel:${CONTACT_PHONE.replace(/\s/g, "")}`} className="font-semibold text-[#1559bd] underline">{CONTACT_PHONE}</a>.
      </p>
    </div>
  );
}
