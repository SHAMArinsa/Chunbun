// src/components/AboutContent.jsx

import { CheckCircle } from "lucide-react";
import aboutImage from "../../assets/web/about_2.webp";

export default function AboutContent() {
  return (
    <section className="bg-white py-20">

      <div className="max-w-[1500px] mx-auto px-8">

        <div className="grid lg:grid-cols-3 gap-10">

          {/* WHO WE ARE */}

          <div>

            <h2 className="text-5xl font-bold text-[#08192F]">
              Who We Are
            </h2>

            <div className="w-16 h-1 bg-[#3B82F6] mt-4 mb-8" />

            <p className="text-gray-600 leading-9">
              ARINSA AI MINDS Private Limited is a technology company led by its two co-founders. One leads business strategy, the other technology and engineering, so commercial and technical questions are considered together.
            </p>

            <p className="text-gray-600 leading-9 mt-6">
              We work in artificial intelligence, generative AI, automation, custom software, data engineering, cloud and digital transformation. These are closely linked: an AI assistant is only as good as the data, software and access rules around it.
            </p>

          </div>

          {/* WHAT DRIVES US */}

          <div>

            <h2 className="text-5xl font-bold text-[#08192F]">
              What Guides Us
            </h2>

            <div className="w-16 h-1 bg-[#3B82F6] mt-4 mb-8" />

            <div className="space-y-6">

              <div className="flex gap-4 items-center">
                <CheckCircle className="text-[#3B82F6]" />
                <span>Start with the problem, not the technology</span>
              </div>

              <div className="flex gap-4 items-center">
                <CheckCircle className="text-[#3B82F6]" />
                <span>Prefer the simplest solution that works</span>
              </div>

              <div className="flex gap-4 items-center">
                <CheckCircle className="text-[#3B82F6]" />
                <span>Say plainly what AI cannot do</span>
              </div>

              <div className="flex gap-4 items-center">
                <CheckCircle className="text-[#3B82F6]" />
                <span>Keep people responsible for important decisions</span>
              </div>

            </div>

          </div>

          {/* IMAGE */}

          <div>

            <img
              src={aboutImage}
              alt="About ARINSA AI MINDS"
              className="
              rounded-3xl
              h-full
              w-full
              object-cover
              shadow-xl
              "
            />

          </div>

        </div>

      </div>

    </section>
  );
}