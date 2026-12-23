import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import { Breadcrumbs, CTA } from "../components/services/ServiceUI";
import { answers } from "../data/answers";
import { faqSchema } from "../seo/schema";

const PATH = "/faq";
const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Questions and answers" }];

export default function Answers() {
  return (
    <>
      <SEO
        title="AI Questions Answered: Services, RAG, Agents and Cost | ARINSA AI MINDS"
        description="Direct answers about ARINSA AI MINDS and enterprise AI: generative AI, RAG, AI agents, system integration, cost factors and how to start."
        path={PATH}
        breadcrumbs={breadcrumbs}
        schema={[faqSchema(PATH, answers)]}
      />
      <Navbar />
      <main>
        <section className="bg-[#071B3B] text-white py-16 lg:py-20">
          <div className="max-w-[980px] mx-auto px-6">
            <Breadcrumbs items={breadcrumbs} />
            <h1 className="text-4xl md:text-5xl font-bold mt-8">Questions about AI and working with us</h1>
            <p className="text-lg leading-8 text-blue-50/90 mt-5 max-w-2xl">
              Short answers to what organizations usually ask before starting an AI or software project.
            </p>
          </div>
        </section>
        <div className="max-w-[980px] mx-auto px-6 py-14 lg:py-20 divide-y divide-slate-200">
          {answers.map(({ question, answer, links }) => (
            <section key={question} className="py-9 first:pt-0">
              <h2 className="text-2xl font-bold text-[#071B3B]">{question}</h2>
              {answer.map((paragraph) => (
                <p key={paragraph} className="text-slate-600 text-lg leading-8 mt-4">{paragraph}</p>
              ))}
              <ul className="flex flex-wrap gap-x-7 gap-y-3 mt-5">
                {links.map(([label, to]) => (
                  <li key={to}>
                    <Link to={to} className="inline-flex items-center gap-2 font-semibold text-[#1559bd] hover:underline">
                      {label} <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <CTA title="Discuss your AI project." body="Tell us about the process, data and systems involved, and we will suggest a practical first step." />
      </main>
      <Footer />
    </>
  );
}
