import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { Breadcrumbs, CheckList, CTA, FAQ, SectionHeader } from "../components/services/ServiceUI";
import { faqs, preparation, stages, startingPoints } from "../data/howWeWork";

const breadcrumbs = [{ label: "Home", to: "/" }, { label: "How we work" }];

export default function HowWeWork() {
  return (
    <>
      <SEO
        title="How We Work: From First Call to Live System | ARINSA AI MINDS"
        description="How an AI, data or software project runs with ARINSA AI MINDS: five stages, what we need from you, the decisions you make and three ways to begin."
        path="/how-we-work"
        breadcrumbs={breadcrumbs}
      />
      <Navbar />
      <main className="text-[#071B3B]">
        <section className="bg-gradient-to-br from-[#071B3B] via-[#0a2d68] to-[#1559bd] text-white py-20 lg:py-28">
          <div className="max-w-[1320px] mx-auto px-6">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-10 max-w-4xl">How we work</h1>
            <p className="text-xl leading-8 text-blue-50/90 mt-7 max-w-3xl">
              A project has five stages. Each one ends with something you can look at and a decision that is yours to make.
            </p>
            <div className="flex flex-wrap gap-4 mt-9">
              <Link to="/contact" className="bg-white text-[#0b3c86] rounded-xl px-6 py-3.5 font-bold">Discuss your project</Link>
              <a href="#begin" className="border border-white/40 rounded-xl px-6 py-3.5 font-bold">Ways to begin</a>
            </div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-[1320px] mx-auto px-6">
            <SectionHeader eyebrow="Stages" title="What happens, and what you decide" />
            <ol className="mt-12 space-y-6">
              {stages.map(({ name, body, need, decision }, index) => (
                <li key={name} className="grid lg:grid-cols-[1.4fr_1fr_1fr] gap-6 lg:gap-10 rounded-3xl border border-slate-200 p-7 md:p-9">
                  <div className="flex gap-5">
                    <span className="text-3xl font-bold text-[#1559bd]" aria-hidden="true">0{index + 1}</span>
                    <div>
                      <h3 className="text-2xl font-bold">{name}</h3>
                      <p className="text-slate-600 leading-7 mt-3">{body}</p>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1559bd]">What we need from you</h4>
                    <p className="text-slate-600 leading-7 mt-2">{need}</p>
                  </div>
                  <div>
                    <h4 className="font-bold text-[#1559bd]">Your decision</h4>
                    <p className="text-slate-600 leading-7 mt-2">{decision}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="begin" className="py-20 bg-[#071B3B] text-white scroll-mt-24">
          <div className="max-w-[1320px] mx-auto px-6">
            <SectionHeader light eyebrow="Ways to begin" title="Start at the size that suits the risk" />
            <div className="grid md:grid-cols-3 gap-5 mt-10">
              {startingPoints.map(({ name, when, result }) => (
                <article key={name} className="border border-white/15 rounded-2xl p-7">
                  <h3 className="font-bold text-xl">{name}</h3>
                  <p className="text-blue-50/90 leading-7 mt-4"><strong className="text-blue-200">Choose it when: </strong>{when}</p>
                  <p className="text-blue-50/90 leading-7 mt-4 pt-4 border-t border-white/15"><strong className="text-blue-200">It gives you: </strong>{result}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-[#f6f9ff]">
          <div className="max-w-[1320px] mx-auto px-6 grid lg:grid-cols-2 gap-14">
            <SectionHeader eyebrow="Before the first call" title="Useful things to have ready" body="None of these is required. Even rough answers make the first conversation more specific." />
            <div className="bg-white border border-slate-200 rounded-3xl p-7 md:p-9"><CheckList items={preparation} /></div>
          </div>
        </section>

        <section className="py-20">
          <div className="max-w-[900px] mx-auto px-6">
            <SectionHeader eyebrow="Questions" title="Planning and timing" />
            <FAQ items={faqs} />
          </div>
        </section>

        <CTA title="Discuss your project" body="Tell us about the process, the systems involved and the result you need. We will reply by email." />
      </main>
      <Footer />
    </>
  );
}
