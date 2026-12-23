import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import NotFound from "./NotFound";
import { Breadcrumbs, CheckList, CTA, SectionHeader, ServiceCard } from "../components/services/ServiceUI";
import { caseStudyBySlug } from "../data/caseStudies";
import { conceptGuides } from "../data/conceptContent";
import { allServices } from "../data/services";

const Wide = ({ children, className = "" }) => <div className={`max-w-[1320px] mx-auto px-6 ${className}`}>{children}</div>;
const sections = ["Problem", "Design", "Decisions", "Data", "Risks", "Start"];

export default function CaseStudyDetail() {
  const { slug } = useParams();
  const study = caseStudyBySlug[slug];
  if (!study) return <NotFound />;

  const guide = conceptGuides[slug];
  const services = allServices.filter((item) => study.services.includes(item.slug));
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Solution Concepts", to: "/case-studies" }, { label: study.title }];

  return (
    <>
      <SEO title={guide.title} description={guide.description} path={`/case-studies/${slug}`} breadcrumbs={breadcrumbs} image={study.shareImage} />
      <Navbar />
      <main className="text-[#071B3B]">
        <section className="bg-[#071B3B] text-white py-20">
          <Wide className="grid lg:grid-cols-2 gap-12 items-end">
            <div>
              <Breadcrumbs items={breadcrumbs} />
              <p className="mt-10 text-blue-200 font-bold uppercase tracking-[.16em] text-sm">{study.classification} · {study.industry}</p>
              <h1 className="text-4xl md:text-6xl font-bold mt-5">{study.title}</h1>
              <p className="text-xl leading-8 text-blue-50/90 mt-6">{guide.lead}</p>
              <p className="mt-5 text-blue-200">This is a reference design, not a client project.</p>
              <Link to="/contact" className="inline-block mt-8 bg-white text-[#0b3c86] rounded-xl px-6 py-3.5 font-bold">Discuss a similar project</Link>
            </div>
            <img src={study.image} alt={`${study.title} illustration`} className="rounded-3xl w-full aspect-[4/3] object-cover" />
          </Wide>
        </section>

        <nav aria-label="On this page" className="sticky top-[70px] lg:top-[90px] z-30 bg-white border-b overflow-x-auto [scrollbar-width:none]">
          <Wide className="py-4 flex gap-6 min-w-max text-sm font-semibold text-slate-600">
            {sections.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="hover:text-[#1559bd]">{item}</a>)}
          </Wide>
        </nav>

        <section id="problem" className="py-20 scroll-mt-32">
          <Wide className="grid lg:grid-cols-2 gap-10 lg:gap-14">
            <SectionHeader eyebrow="Problem" title={guide.problemTitle} />
            <div className="space-y-5 text-lg leading-8 text-slate-600">{guide.problem.map((text) => <p key={text}>{text}</p>)}</div>
          </Wide>
        </section>

        <section id="design" className="py-20 bg-[#f6f9ff] scroll-mt-32">
          <Wide>
            <SectionHeader eyebrow="Design" title="How it works" />
            <ol className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-10">
              {guide.flow.map(([step, body], index) => (
                <li key={step} className="bg-white border border-slate-200 rounded-2xl p-5">
                  <span className="font-bold text-[#1559bd]" aria-hidden="true">0{index + 1}</span>
                  <h3 className="font-bold text-xl mt-4">{step}</h3>
                  <p className="text-slate-600 leading-7 mt-2">{body}</p>
                </li>
              ))}
            </ol>
            <p className="text-slate-600 mt-8"><strong>Typical technology:</strong> {study.technologies.join(", ")}</p>
          </Wide>
        </section>

        <section id="decisions" className="py-20 bg-[#071B3B] text-white scroll-mt-32">
          <Wide>
            <SectionHeader light eyebrow="Decisions" title="Three choices that shape the design" />
            <div className="grid lg:grid-cols-3 gap-5 mt-10">
              {guide.decisions.map(([question, choice, reason]) => (
                <article key={question} className="border border-white/15 rounded-2xl p-6">
                  <h3 className="font-bold text-xl">{question}</h3>
                  <p className="font-semibold text-blue-200 leading-7 mt-4">{choice}</p>
                  <p className="text-blue-50/85 leading-7 mt-3">{reason}</p>
                </article>
              ))}
            </div>
          </Wide>
        </section>

        <section id="data" className="py-20 scroll-mt-32">
          <Wide className="grid lg:grid-cols-2 gap-14">
            <div>
              <SectionHeader eyebrow="Data" title="What it needs" />
              <div className="mt-8"><CheckList items={guide.data} /></div>
            </div>
            <div>
              <SectionHeader eyebrow="Measures" title="How to judge it" />
              <div className="mt-8"><CheckList items={guide.measures} /></div>
            </div>
          </Wide>
        </section>

        <section id="risks" className="py-20 bg-[#f6f9ff] scroll-mt-32">
          <Wide>
            <SectionHeader eyebrow="Risks" title="What to watch for" />
            <dl className="grid lg:grid-cols-3 gap-8 mt-10">
              {guide.risks.map(([risk, answer]) => (
                <div key={risk} className="border-l-4 border-[#1559bd] pl-5">
                  <dt className="font-bold text-xl">{risk}</dt>
                  <dd className="text-slate-600 leading-7 mt-2">{answer}</dd>
                </div>
              ))}
            </dl>
          </Wide>
        </section>

        <section id="start" className="py-20 scroll-mt-32">
          <Wide>
            <SectionHeader eyebrow="Start" title="A small first version" body={guide.first} />
            <h3 className="font-bold text-2xl mt-14">Services this design draws on</h3>
            <div className="grid md:grid-cols-3 gap-5 mt-6">{services.map((item) => <ServiceCard key={item.slug} service={item} />)}</div>
          </Wide>
        </section>

        <CTA title="Discuss a similar project" body="A real design depends on your data, systems and rules. Tell us how the work is done today and what you would like to change." />
      </main>
      <Footer />
    </>
  );
}
