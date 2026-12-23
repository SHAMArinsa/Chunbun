import { useState } from "react";
import QuoteModal from "../QuoteModal";
import ContactForm from "./ContactForm";
import { company, whatsappUrl } from "../../config/site";

import { FaWhatsapp } from "react-icons/fa6";
import {
  Mail,
  Phone,
  MapPin,
  Clock3,
} from "lucide-react";

export default function ContactFormSection() {
  const [showQuoteModal, setShowQuoteModal] =
    useState(false);

  return (
    <>
      <section className="bg-[#F8F9FB] py-20">
        <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">

          <div className="grid lg:grid-cols-[1.2fr_0.8fr] gap-8">

            {/* FORM */}

            <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 lg:p-10">

              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071B3B]">
                Get in Touch
              </h2>

              <div className="w-16 h-1 bg-[#3B82F6] mt-4 mb-6"></div>

              <p className="text-gray-600 mb-8">
                Tell us what you want to improve and which systems are involved. We will reply by email.
              </p>

              <ContactForm />

            </div>

            {/* CONTACT INFO */}

            <div className="space-y-6">

              <div className="bg-white rounded-3xl border border-gray-200 p-6 sm:p-8 lg:p-10">

                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-[#071B3B]">
                  Contact Information
                </h2>

                <div className="w-16 h-1 bg-[#3B82F6] mt-4 mb-6"></div>

                <p className="text-gray-600 mb-8">
                  We'd love to hear from you.
                </p>

                <div className="space-y-6">

                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                      <Mail />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Email Us
                      </h3>

                      <p className="text-gray-600">
                        info@arinsaaiminds.com
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                      <Phone />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Call Us
                      </h3>

                      <p className="text-gray-600">
                        +91 9123745946
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                      <FaWhatsapp size={24} aria-hidden="true" />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        WhatsApp
                      </h3>

                      <a href={whatsappUrl} target="_blank" rel="noreferrer" aria-label={`WhatsApp ${company.whatsapp} (opens in a new tab)`} className="text-[#1559bd] font-semibold underline">
                        {company.whatsapp}
                      </a>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                      <MapPin />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Visit Us
                      </h3>

                      <p className="text-gray-600">
                        {company.address.street}<br />
                        {company.address.locality} {company.address.postalCode}, {company.address.region}, India
                      </p>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center">
                      <Clock3 />
                    </div>

                    <div>
                      <h3 className="font-semibold">
                        Business Hours
                      </h3>

                      <p className="text-gray-600">
                        Monday - Friday
                      </p>

                      <p className="text-gray-600">
                        9:00 AM - 7:00 PM IST
                      </p>
                    </div>
                  </div>

                </div>

              </div>

              {/* GET QUOTE CTA */}

              <div className="bg-[#03142E] rounded-3xl p-8 text-white">

                <div
                  className="
                  flex
                  flex-col
                  md:flex-row
                  justify-between
                  items-start
                  md:items-center
                  gap-5
                  "
                >
                  <div>
                    <h3 className="text-2xl font-semibold">
                      Need a proposal?
                    </h3>

                    <p className="text-white/70 mt-2">
                      Tell us about your project and
                      receive a customized quotation
                      from our team.
                    </p>
                  </div>

                  <button
                    onClick={() =>
                      setShowQuoteModal(true)
                    }
                    className="
                    bg-[#2563EB]
                    text-white
                    hover:bg-[#1D4ED8]
                    transition-all
                    duration-300
                    px-6
                    py-3
                    rounded-xl
                    font-semibold
                    "
                  >
                    Get Quote
                  </button>
                </div>

              </div>

            </div>

          </div>

        </div>
      </section>

      <QuoteModal
        isOpen={showQuoteModal}
        onClose={() =>
          setShowQuoteModal(false)
        }
      />
    </>
  );
}
