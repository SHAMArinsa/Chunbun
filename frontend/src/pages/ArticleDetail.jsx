import { Link, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";
import NotFound from "./NotFound";
import { articleBySlug, blogCategories, publishedArticles } from "../data/blog";
import { articleContent } from "../data/articleContent";
import { articleSchema } from "../seo/schema";
import { allServices } from "../data/services";
import { Breadcrumbs, CTA, SectionHeader, ServiceCard } from "../components/services/ServiceUI";

const idOf = (heading) => heading.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const longDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });

function Table({ head, rows, label }) {
  return (
    <div className="mt-6 overflow-x-auto rounded-xl border border-slate-200" role="region" aria-label={label} tabIndex={0}>
      <table className="w-full min-w-[540px] text-left">
        <thead className="bg-[#f6f9ff]"><tr>{head.map((cell) => <th key={cell} scope="col" className="p-4 font-bold">{cell}</th>)}</tr></thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-slate-200 align-top">
              {row.map((cell, index) => (index ? <td key={cell} className="p-4 text-slate-700 leading-7">{cell}</td> : <th key={cell} scope="row" className="p-4 font-semibold leading-7">{cell}</th>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function ArticleDetail() {
  const { slug } = useParams();
  const article = articleBySlug[slug];
  if (!article) return <NotFound />;

  const content = articleContent[slug];
  const services = allServices.filter((service) => article.services.includes(service.slug));
  const others = publishedArticles.filter((item) => item.slug !== slug);
  const isRelated = (item) => item.category === article.category || item.tags.some((tag) => article.tags.includes(tag));
  const related = [...others.filter(isRelated), ...others.filter((item) => !isRelated(item))].slice(0, 3);
  const categoryName = (key) => blogCategories.find((item) => item.slug === key).name;
  const path = `/blog/${slug}`;
  const breadcrumbs = [{ label: "Home", to: "/" }, { label: "Blog", to: "/blog" }, { label: categoryName(article.category), to: `/blog/category/${article.category}` }, { label: article.title }];

  return (
    <>
      <SEO title={`${article.title} | ARINSA AI MINDS`} description={article.excerpt} path={path} breadcrumbs={breadcrumbs} noindex={!article.reviewed} type="article" image={article.shareImage} schema={[articleSchema(article, path)]} />
      <Navbar />
      <main className="text-[#071B3B]">
        <header className="bg-[#071B3B] text-white py-16">
          <div className="max-w-[980px] mx-auto px-6">
            <Breadcrumbs items={breadcrumbs} />
            <p className="text-blue-200 uppercase font-bold text-sm tracking-[.16em] mt-10">{categoryName(article.category)}</p>
            <h1 className="text-4xl md:text-6xl font-bold leading-tight mt-4">{article.title}</h1>
            <p className="text-xl text-blue-50/90 leading-8 mt-6">{article.excerpt}</p>
            <p className="text-blue-200 mt-6">
              {article.author}
              {article.reviewed && ` · Reviewed by ${article.reviewer}, ${article.role}`}
              {article.published && <> · <time dateTime={article.published}>{longDate(article.published)}</time></>}
              {` · ${article.readingTime} min read`}
              {!article.reviewed && " · Draft, technical review pending"}
            </p>
          </div>
        </header>

        <div className="max-w-[1180px] mx-auto px-6 py-16 grid lg:grid-cols-[230px_minmax(0,1fr)] gap-14">
          <nav aria-labelledby="contents" className="lg:sticky lg:top-32 h-fit">
            <p id="contents" className="font-bold">On this page</p>
            <ol className="mt-4 space-y-3 text-sm text-slate-600">
              {content.sections.map(({ heading }) => <li key={heading}><a href={`#${idOf(heading)}`} className="hover:text-[#1559bd]">{heading}</a></li>)}
            </ol>
          </nav>

          <article className="max-w-[760px] min-w-0">
            <img src={article.image} alt="" className="w-full aspect-[16/8] object-cover rounded-2xl" />
            <div className="mt-10 space-y-5 text-xl leading-9 text-slate-700">{content.intro.map((text) => <p key={text}>{text}</p>)}</div>
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-6 mt-10">
              <h2 className="font-bold text-xl">Key takeaways</h2>
              <ul className="mt-3 list-disc pl-5 text-slate-700 leading-7 space-y-2">{content.takeaways.map((text) => <li key={text}>{text}</li>)}</ul>
            </div>

            {content.sections.map(({ heading, text, list, table }) => (
              <section key={heading} id={idOf(heading)} className="mt-14 scroll-mt-32">
                <h2 className="text-3xl font-bold">{heading}</h2>
                {text.map((paragraph) => <p key={paragraph} className="text-lg leading-8 text-slate-700 mt-5">{paragraph}</p>)}
                {list && <ul className="mt-5 list-disc pl-6 text-lg leading-8 text-slate-700 space-y-2">{list.map((item) => <li key={item}>{item}</li>)}</ul>}
                {table && <Table {...table} label={heading} />}
              </section>
            ))}

            <section className="mt-14 border-t border-slate-200 pt-10">
              <h2 className="text-2xl font-bold">Sources and further reading</h2>
              <ul className="mt-4 space-y-3">
                {content.sources.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noreferrer" className="text-[#1559bd] font-semibold underline">{label}</a></li>)}
              </ul>
            </section>

            <section className="mt-14 border-t border-slate-200 pt-10">
              <h2 className="text-2xl font-bold">Related services</h2>
              <div className="grid md:grid-cols-2 gap-4 mt-6">{services.map((service) => <ServiceCard key={service.slug} service={service} />)}</div>
            </section>
          </article>
        </div>

        <section className="bg-[#f6f9ff] py-16">
          <div className="max-w-[1180px] mx-auto px-6">
            <SectionHeader eyebrow="Keep reading" title="Related guides" />
            <div className="grid md:grid-cols-3 gap-5 mt-8">
              {related.map((item) => (
                <Link to={`/blog/${item.slug}`} key={item.slug} className="bg-white border border-slate-200 rounded-2xl p-6 hover:border-blue-400 transition">
                  <p className="text-sm text-[#1559bd] font-bold">{categoryName(item.category)}</p>
                  <h3 className="font-bold text-xl mt-3">{item.title}</h3>
                  <p className="text-slate-600 mt-3">{item.readingTime} min read</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <CTA title="Discuss your project" body="Tell us about the process, the systems involved and the result you need. We will reply by email." />
      </main>
      <Footer />
    </>
  );
}
