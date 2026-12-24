import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import {
  ArrowRight,
  BriefcaseBusiness,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  Handshake,
  Laptop,
  Mail,
  Quote,
  Rocket,
} from "lucide-react";

import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { FAQ, SectionHeader } from "../components/services/ServiceUI";

/* ============================================================
   PROGRAM DATA
============================================================ */

const programs = [
  {
    slug: "advanced",
    quote: "I need a 3-month internship with real assigned work",
    duration: "12 weeks",
    name: "Advanced Internship",
    badge: "Best for work experience",
    tagline: "Work on tasks given by our team.",
    summary:
      "A 12-week internship that feels like real work. Every task and project is provided by the ARINSA AI MINDS team — with clear instructions, deadlines, submissions and reviewer feedback.",
    icon: Rocket,
    accent: {
      bar: "bg-[#1559bd]",
      soft: "bg-blue-50",
      text: "text-[#1559bd]",
      button: "bg-[#1559bd] hover:bg-[#0e479f]",
      ring: "ring-[#1559bd]",
    },
    facts: [
      ["Duration", "12 weeks"],
      ["Mode", "Fully remote · work with our team"],
      ["Track", "Your area of interest"],
      ["Certificate", "On completion"],
    ],
    audience: [
      ["Students & graduates", "From any college, course or year — including when your college requires a 3-month internship, or you want real work experience."],
      ["Working professionals & career changers", "Already working, or between jobs? Gain recent, structured, reviewed work in a new area alongside your current role."],
      ["Any background — no IT or science needed", "Commerce, arts, science or anything else. Choose an area that fits you and our team gives you work suited to your level."],
    ],
    needs: [
      ["No IT background needed", "Open to everyone. Our team sets work to suit your level."],
      ["Your resume", "Helps our team understand your background and experience."],
      ["About 2–3 hours a day", "To meet task deadlines."],
    ],
    steps: [
      ["Register", "Download the enrolment form, fill it in and mail it to recruitment@arinsaaiminds.com."],
      ["Get your tasks", "Our team provides your tasks and projects, with clear instructions and deadlines."],
      ["Submit & improve", "Submit your work and refine it based on reviewer feedback."],
      ["Complete", "Finish your assigned work and receive your completion certificate."],
    ],
    areas: ["Development", "Testing / QA", "Technical support", "AI / ML", "Generative AI", "Full stack", "DevOps", "and more"],
    included: [
      "All tasks and projects provided by the ARINSA AI MINDS team",
      "Work in your chosen area of interest",
      "Reviewer feedback on submissions",
      "Certificate on completion",
    ],
    outcomes: [
      "Real assigned-work experience",
      "Experience with deadlines and reviews",
      "Specialised work in your chosen area",
      "A certificate on completion",
    ],
    faq: [
      ["Who gives me the work?", "Every task and project is provided by our team, based on your skills, experience and area of interest."],
      ["Can I choose a non-coding area?", "Yes. Areas include testing, support and others alongside development and AI. Choose what fits your interest."],
      ["Is this a remote internship?", "Yes. You work online, submit your work to our team and receive feedback from them."],
      ["Do I need a science or IT background?", "No. The internship is open to everyone — students, graduates and working professionals from any stream or background, including commerce, arts and non-IT. Our team sets work to suit your level."],
      ["Does this programme include interview opportunities?", "No. Interview opportunities with ARINSA AI MINDS and partner companies are available only to Career Internship participants."],
      ["Can I do this while working?", "Yes, if you can commit about 2–3 hours a day to meet task deadlines."],
    ],
  },
  {
    slug: "career",
    quote: "I want work experience and help getting a job",
    duration: "24 weeks",
    name: "Career Internship",
    badge: "Best for career preparation",
    tagline: "Build experience. Prepare for your career.",
    summary:
      "A 24-week internship for anyone building or changing their career — students, graduates and working professionals. Six months of tasks and projects provided by our team, plus a mock interview and resume support.",
    icon: BriefcaseBusiness,
    accent: {
      bar: "bg-violet-600",
      soft: "bg-violet-50",
      text: "text-violet-600",
      button: "bg-violet-700 hover:bg-violet-800",
      ring: "ring-violet-600",
    },
    facts: [
      ["Duration", "24 weeks"],
      ["Mode", "Fully remote · work with our team"],
      ["Interview practice", "1 mock interview"],
      ["Career prep", "Resume support"],
    ],
    audience: [
      ["Students & graduates", "From any college, course or year — for longer work experience plus interview preparation."],
      ["Working professionals & career changers", "Moving into a new field or growing in your current one? Build longer experience, a stronger resume and interview practice."],
      ["Any background — no IT or science needed", "Commerce, arts, science or anything else. Six months of structured, reviewed work builds real practical experience — whatever your degree."],
    ],
    needs: [
      ["No IT background needed", "Open to everyone. Our team sets work to suit your level."],
      ["Your resume", "We help you improve it."],
      ["About 2–3 hours a day", "Over six months."],
    ],
    steps: [
      ["Register", "Download the enrolment form, fill it in and mail it to recruitment@arinsaaiminds.com."],
      ["Tasks from our team", "Complete the tasks and projects our team provides over 24 weeks, with reviewer feedback."],
      ["Interview practice", "Take a mock interview and receive detailed feedback."],
      ["Resume support", "Strengthen your resume with guidance from our team."],
    ],
    areas: ["Development", "Testing / QA", "AI / ML", "Generative AI", "Full stack", "Resume building", "Interview skills"],
    included: [
      "Everything in the Advanced Internship, over 24 weeks",
      "One mock interview with detailed feedback",
      "Resume building support",
      "Certificate on completion",
    ],
    outcomes: [
      "Six months of reviewed work experience",
      "Interview practice and feedback",
      "A stronger resume",
      "A certificate on completion",
    ],
    interviews: {
      badge: "Career Internship only",
      title: "Interview Opportunities with ARINSA AI MINDS & Partner Companies",
      body: "This opportunity is available only to Career Internship participants. Eligible participants may get opportunities to attend interviews for relevant job openings available at ARINSA AI MINDS or our partner companies, subject to vacancy availability and selection criteria.",
      disclaimer: "Interview opportunities do not guarantee job placement or employment. Final hiring decisions rest solely with the respective companies.",
    },
    faq: [
      ["Who gives me the work?", "Every task and project is provided by our team over the 24 weeks, based on your skills and area of interest."],
      ["How is it different from the Advanced Internship?", "It runs for 24 weeks instead of 12 and adds a mock interview and resume building support. Interview opportunities with ARINSA AI MINDS and partner companies are also available only to Career Internship participants, subject to vacancies and selection criteria."],
      ["Can I do this while working?", "Yes, if you can commit a few hours a day to meet task deadlines."],
      ["Do I need a science or IT background?", "No. The internship is open to everyone — students, graduates and working professionals from any stream or background, including commerce, arts and non-IT. Our team sets work to suit your level."],
    ],
  },
];

const needIcons = [GraduationCap, FileText, Clock];


const RECRUITMENT_EMAIL = "recruitment@arinsaaiminds.com";


/* ============================================================
   PAGE
============================================================ */

export default function InternshipPrograms() {
  // ?programme=career opens the page on that programme.
  const [params] = useSearchParams();
  const [active, setActive] = useState(
    programs.some((item) => item.slug === params.get("programme")) ? params.get("programme") : programs[0].slug,
  );
  const program = programs.find((item) => item.slug === active);

  const choose = (slug) => {
    setActive(slug);
    document.getElementById("program-details")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <SEO
        title="Internship Programs: 12-Week and 24-Week, Remote | ARINSA AI MINDS"
        description="Choose between the 12-week Advanced Internship with real assigned work and the 24-week Career Internship with interview and resume preparation."
        path="/internship"
        breadcrumbs={[{ label: "Home", to: "/" }, { label: "Internship" }]}
      />

      <Navbar />

      <main>
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#031534] text-white">
          <div className="absolute inset-0 opacity-70 [background-image:radial-gradient(circle_at_78%_20%,rgba(37,99,235,.45),transparent_25%),radial-gradient(circle_at_4%_90%,rgba(80,73,255,.4),transparent_30%)]" />

          <div className="relative max-w-[1320px] mx-auto px-6 py-16 lg:py-20">
            <p className="text-[#65a7ff] uppercase tracking-[.17em] text-[11px] md:text-xs font-bold">
              ARINSA AI MINDS Industry Internship Programmes
            </p>
            <h1 className="max-w-3xl text-4xl md:text-5xl xl:text-[3.45rem] leading-[1.08] font-bold mt-4">
              Real internships that build your career.
            </h1>
            <p className="max-w-2xl text-base md:text-[17px] leading-7 text-blue-100/90 mt-5">
              Work on real tasks and projects provided by our team, with deadlines, submissions and
              reviewer feedback — and receive a certificate on completion. Pick the
              programme that matches your goal.
            </p>
            <p className="mt-4 inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-full bg-white/10 border border-white/15 px-4 py-2 text-sm text-blue-50">
              <b className="text-white">Open to everyone:</b> students, graduates and working professionals — from any background, no IT or science degree needed.
            </p>
            <div className="flex gap-4 flex-wrap mt-7">
              <a
                href="#programs"
                className="bg-[#1954e8] hover:bg-[#2b64f0] px-5 py-3 rounded-lg font-bold text-sm flex items-center gap-3 shadow-lg shadow-blue-950/30 transition-colors"
              >
                Choose your internship
                <ArrowRight size={17} />
              </a>
              <a
                href={`mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent("Internship – Enquiry")}`}
                className="border border-white/65 hover:bg-white/10 px-5 py-3 rounded-lg font-bold text-sm flex items-center gap-2 transition-colors"
              >
                <Mail size={17} />
                Mail us to enquire
              </a>
            </div>
            <div className="text-sm text-blue-100/80 mt-5 space-y-1">
              <p>
                <b className="text-white">Enquiries:</b> drop a mail to{" "}
                <a href={`mailto:${RECRUITMENT_EMAIL}`} className="font-semibold text-white underline underline-offset-4">
                  {RECRUITMENT_EMAIL}
                </a>
                . Our team will guide you further.
              </p>
              <p>
                <b className="text-white">Registration:</b>{" "}
                <Link to="/internship/enrol" className="font-semibold text-white underline underline-offset-4">download the enrolment form</Link>{" "}
                and mail it to {RECRUITMENT_EMAIL}.
              </p>
            </div>
          </div>
        </section>

        {/* PROGRAM CHOOSER */}
        <section id="programs" className="bg-[#f6f9ff] py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1100px] mx-auto px-6">
            <SectionHeader
              eyebrow="Two programmes. One for your goal."
              title="Which one sounds like you?"
              body="Each programme is complete on its own — pick the one that fits your time, experience and career goal."
            />

            <div className="grid md:grid-cols-2 gap-6 mt-10">
              {programs.map((item) => {
                const Icon = item.icon;
                const selected = item.slug === active;
                return (
                  <button
                    key={item.slug}
                    type="button"
                    onClick={() => choose(item.slug)}
                    aria-pressed={selected}
                    className={`text-left bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-lg transition ${selected ? `ring-2 ${item.accent.ring}` : ""}`}
                  >
                    <div className={`h-1.5 ${item.accent.bar}`} />
                    <div className="p-6 md:p-8">
                      <div className="flex items-center justify-between gap-4">
                        <span className={`text-[11px] font-bold uppercase tracking-[.14em] ${item.accent.text}`}>
                          {item.badge}
                        </span>
                        <span className={`w-11 h-11 rounded-xl grid place-items-center ${item.accent.soft} ${item.accent.text}`}>
                          <Icon size={22} />
                        </span>
                      </div>

                      <p className="mt-5 text-xl md:text-2xl font-semibold text-[#071B3B] leading-snug flex gap-2">
                        <Quote size={20} className={`shrink-0 mt-1 ${item.accent.text}`} />
                        <span>“{item.quote}”</span>
                      </p>

                      <div className="mt-6 pt-6 border-t border-slate-100">
                        <p className="text-3xl font-bold text-[#071B3B]">{item.duration}</p>
                        <p className={`font-bold mt-1 ${item.accent.text}`}>{item.name}</p>
                        <p className="text-slate-600 text-sm leading-6 mt-3">{item.tagline}</p>
                      </div>

                      <span className={`mt-6 inline-flex items-center gap-2 text-white text-sm font-bold rounded-lg px-4 py-2.5 ${item.accent.button}`}>
                        View {item.name}
                        <ArrowRight size={16} />
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>

          </div>
        </section>

        {/* PROGRAM DETAILS */}
        <section id="program-details" className="py-16 md:py-20 scroll-mt-24">
          <div className="max-w-[1100px] mx-auto px-6">
            <div role="tablist" aria-label="Internship programmes" className="inline-flex rounded-xl bg-slate-100 p-1">
              {programs.map((item) => (
                <button
                  key={item.slug}
                  role="tab"
                  type="button"
                  aria-selected={item.slug === active}
                  onClick={() => setActive(item.slug)}
                  className={`px-4 py-2 rounded-lg text-sm font-bold transition ${item.slug === active ? "bg-white shadow text-[#071B3B]" : "text-slate-600 hover:text-[#071B3B]"}`}
                >
                  {item.name} · {item.duration}
                </button>
              ))}
            </div>

            <div className="mt-10">
              <p className={`text-sm font-bold uppercase tracking-[.16em] ${program.accent.text}`}>{program.name}</p>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#071B3B] mt-3">{program.tagline}</h2>
              <p className="text-lg leading-8 text-slate-600 mt-5 max-w-3xl">{program.summary}</p>

              <dl className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-8">
                {program.facts.map(([label, value]) => (
                  <div key={label} className="rounded-2xl border border-slate-200 p-5">
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-500">{label}</dt>
                    <dd className="font-bold text-[#071B3B] mt-2">{value}</dd>
                  </div>
                ))}
              </dl>

              <div id="enrol" className={`mt-4 rounded-2xl ${program.accent.soft} p-5 md:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 scroll-mt-28`}>
                <div>
                  <p className="text-lg font-bold text-[#071B3B]">Ready to join the {program.name}?</p>
                  <p className="text-sm text-slate-600 mt-1">Continue to complete your enrolment and get your enrolment form.</p>
                </div>
                <Link
                  to={`/internship/enrol?programme=${program.slug}`}
                  className={`shrink-0 inline-flex items-center justify-center gap-2 rounded-xl px-7 py-3.5 font-bold text-white shadow-lg shadow-blue-950/10 transition-colors ${program.accent.button}`}
                >
                  Enrol now <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Who it's for */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#071B3B]">Who this programme is for</h3>
              <div className="grid md:grid-cols-3 gap-5 mt-6">
                {program.audience.map(([title, text]) => (
                  <div key={title} className="rounded-2xl bg-[#f6f9ff] border border-blue-100 p-6">
                    <p className="font-bold text-[#071B3B]">{title}</p>
                    <p className="text-sm text-slate-600 leading-6 mt-2">{text}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* What you need */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#071B3B]">What you need</h3>
              <div className="grid md:grid-cols-3 gap-5 mt-6">
                {program.needs.map(([title, text], index) => {
                  const Icon = needIcons[index] || Laptop;
                  return (
                    <div key={title} className="flex gap-4 rounded-2xl border border-slate-200 p-6">
                      <span className={`w-10 h-10 shrink-0 rounded-xl grid place-items-center ${program.accent.soft} ${program.accent.text}`}>
                        <Icon size={20} />
                      </span>
                      <div>
                        <p className="font-bold text-[#071B3B]">{title}</p>
                        <p className="text-sm text-slate-600 leading-6 mt-1">{text}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* How it works */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#071B3B]">How it works</h3>
              <ol className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-6">
                {program.steps.map(([title, text], index) => (
                  <li key={title} className="rounded-2xl border border-slate-200 p-6">
                    <span className={`text-sm font-bold ${program.accent.text}`}>{String(index + 1).padStart(2, "0")}</span>
                    <p className="font-bold text-[#071B3B] mt-2">{title}</p>
                    <p className="text-sm text-slate-600 leading-6 mt-2">{text}</p>
                  </li>
                ))}
              </ol>
            </div>

            {/* Areas */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#071B3B]">What you'll work with</h3>
              <div className="flex flex-wrap gap-2 mt-6">
                {program.areas.map((area) => (
                  <span key={area} className={`rounded-full px-4 py-2 text-sm font-semibold ${program.accent.soft} ${program.accent.text}`}>
                    {area}
                  </span>
                ))}
              </div>
            </div>

            {/* Included / outcomes */}
            <div className="grid md:grid-cols-2 gap-6 mt-16">
              {[
                ["What's included", program.included],
                ["What you leave with", program.outcomes],
              ].map(([title, items]) => (
                <div key={title} className="rounded-2xl border border-slate-200 p-6 md:p-8">
                  <h3 className="text-xl font-bold text-[#071B3B]">{title}</h3>
                  <ul className="space-y-3 mt-5">
                    {items.map((item) => (
                      <li key={item} className="flex gap-3 text-slate-700">
                        <CheckCircle2 className={`shrink-0 mt-0.5 ${program.accent.text}`} size={19} />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>

            {/* Interview opportunities (Career only) */}
            {program.interviews && (
              <div className={`mt-16 rounded-2xl border border-violet-200 ${program.accent.soft} p-6 md:p-8 flex flex-col sm:flex-row gap-5`}>
                <span className={`w-12 h-12 shrink-0 rounded-xl grid place-items-center bg-white ${program.accent.text}`}>
                  <Handshake size={24} />
                </span>
                <div>
                  <p className="inline-block rounded-full bg-violet-700 text-white text-xs font-bold px-3 py-1 mb-3">{program.interviews.badge}</p>
                  <h3 className="text-xl md:text-2xl font-bold text-[#071B3B]">{program.interviews.title}</h3>
                  <p className="text-slate-700 leading-7 mt-3">{program.interviews.body}</p>
                  <p className="text-sm text-slate-600 leading-6 mt-4 border-t border-violet-200 pt-4">
                    <span className="font-bold text-[#071B3B]">Disclaimer:</span> {program.interviews.disclaimer}
                  </p>
                </div>
              </div>
            )}

            {/* FAQ */}
            <div className="mt-16">
              <h3 className="text-2xl font-bold text-[#071B3B]">Common questions</h3>
              <FAQ items={program.faq} />
            </div>

            {/* CTA */}
            <div className="mt-16 rounded-3xl bg-gradient-to-br from-[#071B3B] to-[#1559bd] p-8 md:p-12 text-white flex flex-col lg:flex-row gap-8 lg:items-end justify-between">
              <div className="max-w-2xl">
                <h3 className="text-3xl md:text-4xl font-bold">Ready to start the {program.name}?</h3>
                <p className="text-blue-100/90 text-lg leading-8 mt-4">
                  <b className="text-white">To register,</b> click Enrol now, download your enrolment form and mail it to{" "}
                  <a href={`mailto:${RECRUITMENT_EMAIL}`} className="font-bold text-white underline underline-offset-4">
                    {RECRUITMENT_EMAIL}
                  </a>
                  .
                </p>
                <p className="text-blue-100/80 leading-7 mt-2">
                  For enquiries, drop a mail to {RECRUITMENT_EMAIL}. Our team will guide you further.
                </p>
              </div>
              <div className="shrink-0 flex flex-col gap-3">
                <Link
                  to={`/internship/enrol?programme=${active}`}
                  className="bg-white text-[#0b3c86] rounded-xl px-6 py-3.5 font-bold flex items-center justify-center gap-2"
                >
                  Enrol now <ArrowRight size={18} />
                </Link>
                <a
                  href={`mailto:${RECRUITMENT_EMAIL}?subject=${encodeURIComponent(`${program.name} – Enquiry`)}`}
                  className="border border-white/60 hover:bg-white/10 rounded-xl px-6 py-3 font-bold flex items-center justify-center gap-2 transition-colors"
                >
                  <Mail size={18} /> Mail us to enquire
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
