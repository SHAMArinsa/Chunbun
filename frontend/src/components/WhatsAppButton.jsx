import { useLocation } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa6";
import { whatsappUrl } from "../config/site";

/* Floating chat link on every page except the internship pages, where
   enquiries go to recruitment@arinsaaiminds.com by email. */
export default function WhatsAppButton() {
  const { pathname } = useLocation();
  if (pathname.startsWith("/internship")) return null;

  return (
    <aside aria-label="Quick contact" className="print:hidden">
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with ARINSA AI MINDS on WhatsApp (opens in a new tab)"
        title="Chat on WhatsApp"
        className="fixed bottom-6 right-6 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#128C7E] text-white shadow-lg transition-colors duration-300 hover:bg-[#0B6B60] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#128C7E]"
      >
        <FaWhatsapp size={30} aria-hidden="true" />
      </a>
    </aside>
  );
}
