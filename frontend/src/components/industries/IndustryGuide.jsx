import { Link } from "react-router-dom";
import { CircleSlash2 } from "lucide-react";
import { CheckList, FAQ, SectionHeader, ServiceCard } from "../services/ServiceUI";

const Wide = ({ children, className = "" }) => <div className={`max-w-[1320px] mx-auto px-6 ${className}`}>{children}</div>;
const sections = ["Overview", "Uses", "Systems", "Rules", "Start", "FAQ"];

/* Body of a written industry page. `guide` comes from data/industryContent. */
export default function IndustryGuide({ guide, services, concept }) {
  return (
    <>
      <nav aria-label="On this page" className="sticky top-[70px] lg:top-[90px] z-30 bg-white/95 border-b overflow-x-auto [scrollbar-width:none]">
        <Wide className="py-4 flex gap-6 min-w-max text-sm font-semibold text-slate-600">
          {sections.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#1559bd]">{item}</a>)}
        </Wide>
      </nav>

      <section id="overview" className="py-20 scroll-mt-32">
        <Wide className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <SectionHeader eyebrow="Overview" title={guide.overviewTitle} />
          <div className="space-y-5 text-lg leading-8 text-slate-600">{guide.overview.map((text) => <p key={text}>{text}</p>)}</div>
        </Wide>
      </section>

      <section id="uses" className="py-20 bg-[#f6f9ff] scroll-mt-32">
        <Wide>
          <SectionHeader eyebrow="Uses" title="Where it can help" />
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">
            {guide.areas.map(([name, body, method]) => (
              <article key={name} className="flex flex-col bg-white border border-slate-200 rounded-2xl p-6">
                <h3 className="font-bold text-xl">{name}</h3>
                <p className="text-slate-600 leading-7 mt-3">{body}</p>
                <p className="mt-auto pt-5 text-sm font-bold text-[#1559bd]">{method}</p>
              </article>
            ))}
          </div>
        </Wide>
      </section>

      <section id="systems" className="py-20 scroll-mt-32">
        <Wide>
          <SectionHeader eyebrow="Systems" title="What it has to connect to" />
          <dl className="grid md:grid-cols-2 gap-x-14 gap-y-8 mt-10">
            {guide.systems.map(([name, note]) => (
              <div key={name} className="border-l-4 border-[#1559bd] pl-5">
                <dt className="font-bold text-xl">{name}</dt>
                <dd className="text-slate-600 leading-7 mt-2">{note}</dd>
              </div>
            ))}
          </dl>
        </Wide>
      </section>

      <section id="rules" className="py-20 bg-[#071B3B] text-white scroll-mt-32">
        <Wide className="grid lg:grid-cols-2 gap-10 lg:gap-14">
          <SectionHeader light eyebrow="Rules" title="Requirements to discuss early" body="This list is a starting point, not legal advice. Your own advisers decide what applies." />
          <ul className="divide-y divide-white/15 border-y border-white/15">
            {guide.rules.map((item) => <li key={item} className="py-4 leading-7 text-blue-50/90">{item}</li>)}
          </ul>
        </Wide>
      </section>

      <section id="start" className="py-20 scroll-mt-32">
        <Wide className="grid lg:grid-cols-[1.2fr_.8fr] gap-14">
          <div>
            <SectionHeader eyebrow="Start" title={guide.startTitle} body={guide.start} />
            <h3 className="font-bold text-xl mt-10">What to measure</h3>
            <div className="mt-5"><CheckList items={guide.measures} /></div>
          </div>
          <aside className="self-start rounded-3xl border border-blue-100 bg-[#f6f9ff] p-7 md:p-9">
            <h3 className="font-bold text-2xl">What to avoid</h3>
            <ul className="space-y-4 mt-6">
              {guide.avoid.map((item) => (
                <li key={item} className="flex gap-3 text-slate-700 leading-7">
                  <CircleSlash2 className="text-[#1559bd] shrink-0 mt-1" size={19} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </aside>
        </Wide>
      </section>

      <section className="py-20 bg-[#f6f9ff]">
        <Wide>
          <SectionHeader eyebrow="Related" title="Services and an example design" />
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5 mt-10">
            {services.map((item) => <ServiceCard key={item.slug} service={item} />)}
            <Link to={`/case-studies/${concept.slug}`} className="group block rounded-2xl bg-[#071B3B] text-white p-6 hover:shadow-lg transition">
              <p className="text-sm font-bold text-blue-200">Solution concept</p>
              <h3 className="text-xl font-bold mt-2 group-hover:underline">{concept.title}</h3>
              <p className="text-blue-50/85 leading-7 mt-3">{concept.summary}</p>
            </Link>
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
