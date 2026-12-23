import { Link } from "react-router-dom";
import { SectionHeader } from "../services/ServiceUI";

const steps = [
  ["We read your message", "We look at the process you describe, who is involved and the result you want."],
  ["We reply by email or phone", "Usually with a few questions about the process, the data and the systems involved."],
  ["We suggest a first step", "That may be an assessment, a small test or a proposal. If we are not the right fit, we will say so."],
];

/* 9 AM to 7 PM India time (UTC+5:30) in other places. Cities with daylight
   saving show both, so the table is correct all year. */
const hours = [
  ["Dubai", "7:30 AM – 5:30 PM"],
  ["Singapore", "11:30 AM – 9:30 PM"],
  ["London", "3:30 AM – 1:30 PM (summer: 4:30 AM – 2:30 PM)"],
  ["Berlin and Paris", "4:30 AM – 2:30 PM (summer: 5:30 AM – 3:30 PM)"],
  ["New York", "10:30 PM – 8:30 AM (summer: 11:30 PM – 9:30 AM)"],
];

export default function WhatHappensNext() {
  return (
    <section className="bg-white py-20">
      <div className="max-w-[1600px] mx-auto px-8 grid lg:grid-cols-2 gap-14">
        <div>
          <SectionHeader eyebrow="After you write to us" title="What happens next" />
          <ol className="mt-8 space-y-6">
            {steps.map(([title, body], index) => (
              <li key={title} className="flex gap-5">
                <span className="text-2xl font-bold text-[#1559bd]" aria-hidden="true">{index + 1}</span>
                <div>
                  <h3 className="text-xl font-bold text-[#071B3B]">{title}</h3>
                  <p className="text-slate-600 leading-7 mt-1">{body}</p>
                </div>
              </li>
            ))}
          </ol>
          <p className="mt-8 text-slate-600">
            See <Link to="/how-we-work" className="font-semibold text-[#1559bd] underline">how a project runs</Link>. For internships, write to{" "}
            <a href="mailto:recruitment@arinsaaiminds.com" className="font-semibold text-[#1559bd] underline">recruitment@arinsaaiminds.com</a>.
          </p>
        </div>
        <div className="rounded-3xl border border-blue-100 bg-[#f6f9ff] p-7 md:p-9 self-start">
          <h2 className="text-2xl font-bold text-[#071B3B]">Contacting us from another country</h2>
          <p className="text-slate-600 leading-7 mt-3">Our office hours are Monday to Friday, 9 AM to 7 PM India time (UTC+5:30). In your local time:</p>
          <dl className="mt-5 divide-y divide-blue-100">
            {hours.map(([city, time]) => (
              <div key={city} className="py-3 sm:grid sm:grid-cols-[150px_1fr] gap-4">
                <dt className="font-bold text-[#071B3B]">{city}</dt>
                <dd className="text-slate-600">{time}</dd>
              </div>
            ))}
          </dl>
          <p className="text-slate-600 leading-7 mt-4">Email works at any time. Tell us your time zone and we will suggest a suitable time to talk.</p>
        </div>
      </div>
    </section>
  );
}
