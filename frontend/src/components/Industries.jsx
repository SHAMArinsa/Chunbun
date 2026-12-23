import {
  Building2,
  HeartPulse,
  ShoppingCart,
  Factory,
  Truck,
  GraduationCap,
  Scale,
  Cpu,
} from "lucide-react";
import financeImage from "../assets/web/industry-finance.webp";
import retailImage from "../assets/web/industry-retail.webp";
import healthcareImage from "../assets/web/industry-healthcare.webp";
import manufacturingImage from "../assets/web/industry-manufacturing.webp";
import educationImage from "../assets/web/industry-education.webp";
import logisticsImage from "../assets/web/industry-logistics.webp";
import technologyImage from "../assets/web/industry-telecom.webp";
import legalImage from "../assets/web/industry-insurance.webp";

const industries = [
  {
    icon: HeartPulse,
    title: "Healthcare",
    desc: "Referrals, coding support, document search and imaging workflow.",
    image: healthcareImage,
  },
  {
    icon: Building2,
    title: "Finance & Banking",
    desc: "Fraud alerts, loan files, reconciliation and policy search.",
    image: financeImage,
  },
  {
    icon: ShoppingCart,
    title: "Retail & E-Commerce",
    desc: "Product data, site search, forecasting and recommendations.",
    image: retailImage,
  },
  {
    icon: Factory,
    title: "Manufacturing",
    desc: "Visual inspection, maintenance planning and technical search.",
    image: manufacturingImage,
  },
  {
    icon: Truck,
    title: "Logistics",
    desc: "Shipping documents, exceptions, arrival times and planning.",
    image: logisticsImage,
  },
  {
    icon: GraduationCap,
    title: "Education",
    desc: "Learning assistants, AI tutors and content generation.",
    image: educationImage,
  },
  {
    icon: Scale,
    title: "Legal",
    desc: "Contract analysis, compliance and document automation.",
    image: legalImage,
  },
  {
    icon: Cpu,
    title: "Technology",
    desc: "Software products, integrations and AI features.",
    image: technologyImage,
  },
];

export default function Industries() {
  return (
    <section className="bg-[#F7F9FC] py-28">

      <div className="max-w-[1500px] mx-auto px-8">

        <div className="text-center mb-20">

          <p className="text-[#2563EB] uppercase tracking-[4px] font-semibold">
            Industries We Serve
          </p>

          <h2 className="text-[#08192F] text-6xl font-extrabold mt-4 leading-tight">
            Intelligent Solutions
            {" "}<br />
            For Every Industry
          </h2>

          <p className="text-gray-600 text-xl mt-6 max-w-3xl mx-auto">
            We build AI-powered solutions tailored to the unique
            challenges of modern industries.
          </p>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">

          {industries.map((industry, index) => {
            const Icon = industry.icon;

            return (
              <div
                key={index}
                className="
                bg-white
                rounded-[28px]
                p-8
                border
                border-gray-100
                shadow-sm
                hover:-translate-y-4
                hover:border-[#3B82F6]
                hover:shadow-[0_25px_70px_rgba(59,130,246,0.15)]
                transition-all
                duration-300
                "
              >

                <img src={industry.image} alt="" loading="lazy" className="w-full h-40 object-cover rounded-2xl mb-6" />

                <div
                  className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-[#3B82F6]/10
                  flex
                  items-center
                  justify-center
                  mb-6
                  "
                >
                  <Icon
                    size={32}
                    className="text-[#3B82F6]"
                  />
                </div>

                <h3 className="text-2xl font-bold text-[#08192F]">
                  {industry.title}
                </h3>

                <p className="text-gray-600 mt-4 leading-7">
                  {industry.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}
