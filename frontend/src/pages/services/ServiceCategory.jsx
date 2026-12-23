import { Link, Navigate, useParams } from "react-router-dom";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import SEO from "../../components/SEO";
import NotFound from "../NotFound";
import ServiceGuide, { OnThisPage } from "../../components/services/ServiceGuide";
import { Breadcrumbs, CTA, FAQ, SectionHeader, ServiceCard } from "../../components/services/ServiceUI";
import { allServices, categoryBySlug, getService, legacyServiceRoutes } from "../../data/services";
import { categoryGuides, categoryLeadGuides } from "../../data/serviceContent";

/* Short page that helps the visitor pick a service. */
function ChooseService({ category, guide, children }) {
  return (
    <>
      <section className="py-20">
        <div className="max-w-[1320px] mx-auto px-6 grid lg:grid-cols-2 gap-14">
          <div>
            <SectionHeader eyebrow="Overview" title={guide.heading} />
            <div className="text-slate-600 text-lg leading-8 mt-7 space-y-5">
              {guide.intro.map((text) => <p key={text}>{text}</p>)}
            </div>
          </div>
          <div className="rounded-3xl border border-blue-100 bg-[#f6f9ff] p-7 md:p-9 self-start">
            <h2 className="font-bold text-2xl">Which service do you need?</h2>
            <ul className="mt-6 divide-y divide-blue-100">
              {guide.choose.map(([need, slug]) => (
                <li key={slug} className="py-4">
                  <p className="text-slate-600">{need}</p>
                  <Link to={`/services/${category.slug}/${slug}`} className="inline-block mt-1 font-bold text-[#1559bd] hover:underline">
                    {getService(category.slug, slug).name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <div className="bg-[#f6f9ff]">{children}</div>
      <section className="py-20">
        <div className="max-w-[900px] mx-auto px-6">
          <SectionHeader eyebrow="Questions" title="Before you choose" />
          <FAQ items={guide.faqs} />
        </div>
      </section>
    </>
  );
}

export default function ServiceCategory() {
  const { categorySlug } = useParams();
  const category = categoryBySlug[categorySlug];
  if (!category) {
    const target = legacyServiceRoutes[categorySlug];
    return target ? <Navigate to={`/services/${target[0]}/${target[1]}`} replace /> : <NotFound />;
  }

  const lead = categoryLeadGuides[category.slug];
  const guide = lead || categoryGuides[category.slug];
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Services", to: "/services" }, { label: category.name }];
  const cards = (
    <section className="py-20">
      <div className="max-w-[1320px] mx-auto px-6">
        <SectionHeader eyebrow="Services" title={`All ${category.name} services`} />
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">
          {allServices.filter((item) => item.categorySlug === category.slug).map((item) => <ServiceCard key={item.slug} service={item} />)}
        </div>
      </div>
    </section>
  );

  return (
    <>
      <SEO title={guide.title} description={guide.description} path={`/services/${category.slug}`} breadcrumbs={breadcrumbs} pageType="CollectionPage" />
      <Navbar />
      <main className="text-[#071B3B]">
        <section className="bg-[#071B3B] text-white py-20 lg:py-28">
          <div className="max-w-[1320px] mx-auto px-6">
            <Breadcrumbs items={breadcrumbs} />
            <p className="uppercase tracking-[.16em] text-blue-200 font-bold text-sm mt-10">ARINSA AI MINDS services</p>
            <h1 className="text-4xl md:text-6xl font-bold mt-5 max-w-4xl">{category.name}</h1>
            <p className="text-xl leading-8 text-blue-50/90 mt-7 max-w-3xl">{lead ? lead.lead : category.description}</p>
            {lead && <Link to="/contact" className="inline-block mt-9 bg-white text-[#0b3c86] rounded-xl px-6 py-3.5 font-bold">Book a consultation</Link>}
          </div>
        </section>
        {lead ? (
          <>
            <OnThisPage />
            <ServiceGuide key={category.slug} guide={lead}>{cards}</ServiceGuide>
          </>
        ) : (
          <ChooseService key={category.slug} category={category} guide={guide}>{cards}</ChooseService>
        )}
        <CTA title="Discuss your project" body="Tell us about the process, the systems involved and the result you need. We will reply by email." />
      </main>
      <Footer />
    </>
  );
}
