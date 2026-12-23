import { CheckCircle2, CircleSlash2 } from "lucide-react";
import { CheckList, FAQ, SectionHeader } from "./ServiceUI";

const Wide = ({ children, className = "" }) => <div className={`max-w-[1320px] mx-auto px-6 ${className}`}>{children}</div>;

const guideSections = ["Overview", "Challenges", "Approach", "Options", "Deliverables", "Risks", "FAQ"];

/* The written body of a service page. `guide` comes from data/serviceContent.
   `children` is placed between the challenges and the approach. */
export default function ServiceGuide({ guide, children }) {
  return (
    <>
      <section id="overview" className="py-20 scroll-mt-32">
        <Wide className="grid lg:grid-cols-[1.1fr_.9fr] gap-14 items-start">
          <div>
            <SectionHeader eyebrow="Overview" title={guide.overviewTitle} />
            <div className="text-slate-600 text-lg leading-8 mt-7 space-y-5">
              {guide.overview.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
          <aside className="rounded-3xl border border-blue-100 bg-[#f6f9ff] p-7 md:p-9">
            <h3 className="font-bold text-2xl">{guide.notFor.title}</h3>
            <ul className="space-y-4 mt-6">
              {guide.notFor.items.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 leading-7">
                  <CircleSlash2 className="text-[#1559bd] shrink-0 mt-1" size={19} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Wide>
      </section>

      <section id="challenges" className="py-20 bg-[#f6f9ff] scroll-mt-32">
        <Wide>
          <SectionHeader eyebrow="Challenges" title={guide.problemsTitle} />
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {guide.problems.map(([title, body]) => (
              <article key={title} className="bg-white rounded-2xl border border-slate-200 p-6">
                <h3 className="text-xl font-bold">{title}</h3>
                <p className="text-slate-600 leading-7 mt-3">{body}</p>
              </article>
            ))}
          </div>
        </Wide>
      </section>

      {children}

      <section id="approach" className="py-20 scroll-mt-32">
        <Wide className="grid lg:grid-cols-[.8fr_1.2fr] gap-14">
          <SectionHeader eyebrow="Approach" title={guide.approachTitle} />
          <ol className="space-y-5">
            {guide.approach.map(([title, body], index) => (
              <li key={title} className="flex gap-5 border-b border-slate-200 pb-5">
                <span className="text-2xl font-bold text-[#1559bd]" aria-hidden="true">0{index + 1}</span>
                <div>
                  <h3 className="font-bold text-xl">{title}</h3>
                  <p className="text-slate-600 leading-7 mt-1">{body}</p>
                </div>
              </li>
            ))}
          </ol>
        </Wide>
      </section>

      <section id="options" className="py-20 bg-[#071B3B] text-white scroll-mt-32">
        <Wide>
          <SectionHeader light eyebrow="Options" title={guide.choicesTitle} />
          <div className="grid md:grid-cols-2 gap-5 mt-10">
            {guide.choices.map(([name, fits, tradeOff]) => (
              <article key={name} className="border border-white/15 rounded-2xl p-6">
                <h3 className="font-bold text-xl">{name}</h3>
                <p className="text-blue-50/90 leading-7 mt-3"><strong className="text-blue-200">Fits when: </strong>{fits}</p>
                <p className="text-blue-50/90 leading-7 mt-3 pt-3 border-t border-white/15"><strong className="text-blue-200">Trade-off: </strong>{tradeOff}</p>
              </article>
            ))}
          </div>
        </Wide>
      </section>

      <section id="deliverables" className="py-20 scroll-mt-32">
        <Wide className="grid lg:grid-cols-2 gap-14">
          <div>
            <SectionHeader eyebrow="Deliverables" title="What you receive" />
            <div className="mt-8"><CheckList items={guide.deliverables} /></div>
          </div>
          <div className="bg-[#f6f9ff] border border-blue-100 rounded-3xl p-7 md:p-9 self-start">
            <h3 className="font-bold text-2xl">What affects cost and time</h3>
            <p className="text-slate-600 text-lg leading-8 mt-4">{guide.cost}</p>
          </div>
        </Wide>
      </section>

      <section id="risks" className="py-20 bg-[#f6f9ff] scroll-mt-32">
        <Wide className="grid lg:grid-cols-[1.2fr_.8fr] gap-14">
          <div>
            <SectionHeader eyebrow="Risks" title="What can go wrong, and how to prevent it" />
            <dl className="mt-8 space-y-6">
              {guide.risks.map(([risk, answer]) => (
                <div key={risk} className="border-l-4 border-[#1559bd] pl-5">
                  <dt className="font-bold text-xl">{risk}</dt>
                  <dd className="text-slate-600 leading-7 mt-2">{answer}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="bg-white border border-slate-200 rounded-2xl p-7 self-start">
            <h3 className="font-bold text-xl">Security and control</h3>
            <ul className="space-y-3 mt-6">
              {guide.safeguards.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 leading-7">
                  <CheckCircle2 className="text-[#1559bd] shrink-0 mt-1" size={19} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </Wide>
      </section>

      <section id="faq" className="py-20 scroll-mt-32">
        <div className="max-w-[900px] mx-auto px-6">
          <SectionHeader eyebrow="Questions" title="Common questions" />
          <FAQ items={guide.faqs} />
        </div>
      </section>
    </>
  );
}

export function OnThisPage() {
  return (
    <nav aria-label="On this page" className="sticky top-[70px] lg:top-[90px] z-30 bg-white/95 backdrop-blur border-b overflow-x-auto [scrollbar-width:none]">
      <div className="max-w-[1320px] mx-auto px-6 flex gap-6 min-w-max py-4 text-sm font-semibold text-slate-600">
        {guideSections.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#1559bd]">{item}</a>)}
      </div>
    </nav>
  );
}
