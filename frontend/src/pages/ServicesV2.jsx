import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import WideImage from "../components/WideImage";
import reference from "../assets/web/services-hero.webp";
import referenceSmall from "../assets/web/services-hero-800.webp";
import { allServices, categories } from "../data/services";
import { CTA, SectionHeader, ServiceFinder } from "../components/services/ServiceUI";

/* Positions were measured on the full 850px picture; only the top 658px is shown. */
const scaled = (value) => `${(parseFloat(value) * 850) / 658}%`;
const hotspotStyle = (left, top, width, height) => ({ position: "absolute", left, top: scaled(top), width, height: scaled(height), zIndex: 2, borderRadius: 10 });
function ServiceVisual() {
  return <section aria-label="ARINSA AI MINDS services" style={{ position: "relative", overflow: "hidden", background: "white", aspectRatio: "1656 / 658" }}>
    <WideImage small={referenceSmall} large={reference} style={{ position: "absolute", top: 0, left: 0, width: "100%", maxWidth: "none", transform: "translateY(-10.6%)", pointerEvents: "none" }}/>
    <div className="sr-only"><h1>Technology services designed for intelligent growth</h1><p>From AI strategy and intelligent automation to scalable software products and data platforms, ARINSA AI MINDS helps organizations turn operational challenges into secure, practical digital solutions.</p></div>
    <Link aria-label="Discuss your requirements" to="/contact" style={hotspotStyle("8.5%", "60.7%", "17%", "7%")}/>
    <a aria-label="Explore our capabilities" href="#directory" style={hotspotStyle("26.5%", "60.7%", "16%", "7%")}/>
    <Link aria-label="Explore AI systems" to="/services/artificial-intelligence" style={hotspotStyle("49.7%", "11.3%", "15.7%", "27.5%")}/>
    <Link aria-label="Explore data flows" to="/services/data-automation" style={hotspotStyle("66.4%", "11.3%", "15.7%", "27.5%")}/>
    <Link aria-label="Explore digital products" to="/services/software-product-engineering" style={hotspotStyle("49.7%", "40.8%", "15.7%", "27.5%")}/>
    <Link aria-label="Explore cloud operations" to="/services/cloud-technology" style={hotspotStyle("66.4%", "40.8%", "15.7%", "27.5%")}/>
  </section>;
}

/* Every service in one list: the finder above shows nine at a time. */
function AllServices() {
  return <section className="bg-[#f6f9ff] py-16"><div className="max-w-[1320px] mx-auto px-6"><h2 className="text-3xl md:text-4xl font-bold text-[#071B3B]">All services by category</h2><div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-10 mt-10">{categories.map((item) => <div key={item.slug}><h3 className="text-lg font-bold"><Link to={`/services/${item.slug}`} className="text-[#071B3B] hover:text-[#1559bd]">{item.name}</Link></h3><ul className="mt-3 space-y-2">{item.services.map((service) => <li key={service.slug}><Link to={`/services/${item.slug}/${service.slug}`} className="text-slate-600 hover:text-[#1559bd] hover:underline">{service.name}</Link></li>)}</ul></div>)}</div><p className="mt-12 text-slate-600">New to AI projects? Read our <Link to="/faq" className="font-semibold text-[#1559bd] underline">answers to common questions</Link>.</p></div></section>;
}

/* Short guide for visitors who know the problem but not the name of the service. */
const starts = [
  ["We think AI could help, but not where", "AI Strategy and Consulting", "/services/artificial-intelligence/ai-strategy-consulting"],
  ["Staff search or retype information all day", "Intelligent Document Processing", "/services/data-automation/intelligent-document-processing"],
  ["People need answers from our own documents", "Retrieval-Augmented Generation (RAG)", "/services/artificial-intelligence/rag-solutions"],
  ["A process depends on email and reminders", "Workflow Automation", "/services/data-automation/workflow-automation"],
  ["No product fits the way we work", "Custom Software Development", "/services/software-product-engineering/custom-software-development"],
  ["Our reports do not agree", "Data Engineering", "/services/data-automation/data-engineering"],
];
function WhereToStart() {
  return <section className="py-16"><div className="max-w-[1320px] mx-auto px-6"><SectionHeader eyebrow="Where to start" title="Which of these sounds like you?"/><ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-10">{starts.map(([need, name, to]) => <li key={to}><Link to={to} className="group block h-full rounded-2xl border border-slate-200 p-6 hover:border-blue-400 hover:shadow-lg transition"><p className="text-lg font-bold text-[#071B3B]">{need}</p><p className="mt-3 font-semibold text-[#1559bd] group-hover:underline">{name}</p></Link></li>)}</ul></div></section>;
}

export default function ServicesV2() {
  const [query, setQuery] = useState(""); const [category, setCategory] = useState("");
  return <><SEO title="AI, Data, Software and Cloud Services | ARINSA AI MINDS" description="Find the right service for your problem: AI strategy, generative AI, automation, data engineering, custom software, cloud and digital transformation." path="/services" breadcrumbs={[{ label: "Home", to: "/" }, { label: "Services" }]}/><Navbar/><main><ServiceVisual/><WhereToStart/><div id="directory"><ServiceFinder services={allServices} query={query} setQuery={setQuery} category={category} setCategory={setCategory} categories={categories}/></div><AllServices/><CTA/></main><Footer/></>;
}
