import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageTransition from "../components/PageTransition";

import ContactHero from "../components/contact/ContactHero";
import ContactFormSection from "../components/contact/ContactFormSection";
import ContactFeatures from "../components/contact/ContactFeatures";

import WhatHappensNext from "../components/contact/WhatHappensNext";
import SEO from "../components/SEO";

export default function Contact() {
  return (
    <PageTransition>

      <SEO
  title="Contact Us: Discuss Your AI or Software Project | ARINSA AI MINDS"
  description="Contact ARINSA AI MINDS in Kolkata, India about an AI, automation, data or software project, or request a quotation. Email, phone and enquiry form."
  path="/contact"
  breadcrumbs={[{ label: "Home", to: "/" }, { label: "Contact" }]}
  pageType="ContactPage"
/>

      <Navbar />
      <main>
      <ContactHero />
      <ContactFormSection />
      <WhatHappensNext />
      <ContactFeatures />
      </main>
      <Footer />
    </PageTransition>
  );
}