import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

import AboutHero from "../components/about/AboutHero";
import AboutContent from "../components/about/AboutContent";
import OurTeam from "../components/about/OurTeam";
import AboutStats from "../components/about/AboutStats";
import GlobalPresence from "../components/about/GlobalPresence";

import PageTransition from "../components/PageTransition";

import SEO from "../components/SEO";
import { founderSchemas } from "../seo/schema";

export default function About() {
  return (
    <PageTransition>
      <SEO
  title="About Us: Team and Approach | ARINSA AI MINDS"
  description="ARINSA AI MINDS is a founder-led technology company in Kolkata, India. See what we do, who leads the work and the principles behind our advice."
  path="/about"
  breadcrumbs={[{ label: "Home", to: "/" }, { label: "About us" }]}
  pageType="AboutPage"
  schema={founderSchemas()}
/>

      <Navbar />

      <main>
      <AboutHero />

      <AboutContent />

      <OurTeam />

      <AboutStats />

      <GlobalPresence />
      </main>

      <Footer />

    </PageTransition>
  );
}
