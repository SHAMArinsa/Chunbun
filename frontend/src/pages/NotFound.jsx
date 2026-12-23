import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import SEO from "../components/SEO";

const links = [["Services", "/services"], ["Industries", "/industries"], ["Blog", "/blog"], ["Internship", "/internship"], ["Contact", "/contact"]];

export default function NotFound() {
  return (
    <>
      <SEO title="Page not found | ARINSA AI MINDS" description="This page does not exist or has moved." noindex />
      <Navbar />
      <main className="bg-[#f6f9ff]">
        <section className="max-w-[760px] mx-auto px-6 py-24 text-center text-[#071B3B]">
          <p className="font-bold text-[#1559bd]">Error 404</p>
          <h1 className="text-4xl md:text-5xl font-bold mt-4">We can’t find that page</h1>
          <p className="text-lg leading-8 text-slate-600 mt-5">The address may be mistyped, or the page may have moved.</p>
          <Link to="/" className="inline-block mt-8 rounded-xl bg-[#1559bd] px-6 py-3.5 font-bold text-white hover:bg-[#0b3c86]">Go to the homepage</Link>
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-3 mt-10">
            {links.map(([label, to]) => (
              <li key={to}><Link to={to} className="font-semibold text-[#1559bd] hover:underline">{label}</Link></li>
            ))}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
