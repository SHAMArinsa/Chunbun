import Navbar from "./Navbar";
import Hero from "./Hero";
import Clients from "./Clients";
import Stats from "./Stats";
import Services from "./Services";
import Workflow from "./Workflow";
import Industries from "./Industries";
import CaseStudies from "./CaseStudies";
import AnimatedSection from "./AnimatedSection";
import CTA from "./CTA";
import TrustBar from "./TrustBar";
import Footer, { Certifications } from "./Footer";
import SEO from "./SEO";
import { SHOW_CLIENTS, SHOW_REVIEWS, SHOW_STATISTICS } from "../config/sections";
import WhyChooseUs from "../components/WhyChooseUs";
import Reviews from "./Reviews";
import PageTransition from "./PageTransition";

import BackToTop from "./BackToTop";



export default function Home() {
  return (
    <PageTransition>

      <SEO
        title="ARINSA AI MINDS | AI Development & Automation Company in India"
        description="ARINSA AI MINDS builds generative AI applications, AI agents, workflow automation, data pipelines and enterprise software. Based in Kolkata, India."
        path="/"
      />

      <Navbar />

      <main className="overflow-x-hidden">

        <Hero />

        {SHOW_CLIENTS && <Clients />}

        {SHOW_STATISTICS && <Stats />}

        <AnimatedSection>
          <Services />
        </AnimatedSection>

        <AnimatedSection>
          <Workflow />
        </AnimatedSection>

        <AnimatedSection>
          <WhyChooseUs />
        </AnimatedSection>

        <AnimatedSection>
          <Industries />
        </AnimatedSection>

        <AnimatedSection>
          <CaseStudies />
        </AnimatedSection>

        {SHOW_REVIEWS && (
          <AnimatedSection>
            <Reviews />
          </AnimatedSection>
        )}

        <AnimatedSection>
          <CTA />
        </AnimatedSection>

        <TrustBar />

      </main>
      <BackToTop />

      <Certifications />
      <Footer />

    </PageTransition>
  );
}
