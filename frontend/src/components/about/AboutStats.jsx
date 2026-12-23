// src/components/AboutStats.jsx

import {
  Lightbulb,
  Handshake,
  Rocket,
  ShieldCheck,
} from "lucide-react";

export default function AboutStats() {
  const strengths = [
    {
      icon: Lightbulb,
      title: "Questions First",
      description:
        "We ask how the work is done today, what mistakes cost and who will use the result, before we discuss tools.",
    },
    {
      icon: Handshake,
      title: "Visible Decisions",
      description:
        "Scope, assumptions and exclusions are written down, so you can see what was decided and why.",
    },
    {
      icon: Rocket,
      title: "Evidence Over Fashion",
      description:
        "New methods are compared with simpler ones on your own examples, and have to earn their place.",
    },
    {
      icon: ShieldCheck,
      title: "Honest Limits",
      description:
        "We tell you where a system may be wrong, and where a person should check the output.",
    },
  ];

  return (
    <section className="bg-[#04142D] py-24">

      <div className="max-w-[1500px] mx-auto px-8">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-[#60A5FA] uppercase tracking-wider font-semibold">
            How We Approach the Work
          </p>

          <h2 className="text-white text-5xl font-bold mt-4 leading-tight">
            Clear Thinking,
            {" "}<br />
            Careful Engineering
          </h2>

          <p className="text-gray-400 text-xl mt-6 max-w-3xl mx-auto">
            What you can expect in our conversations, proposals and projects.
          </p>

        </div>

        {/* Cards */}

        <div className="grid lg:grid-cols-4 gap-8">

          {strengths.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="
                bg-white/5
                border
                border-white/10
                rounded-[28px]
                p-10
                hover:border-[#3B82F6]
                hover:-translate-y-2
                transition-all
                duration-300
                "
              >
                <div
                  className="
                  w-16
                  h-16
                  rounded-2xl
                  bg-[#3B82F6]/10
                  flex
                  items-center
                  justify-center
                  mb-8
                  "
                >
                  <Icon
                    size={32}
                    className="text-[#3B82F6]"
                  />
                </div>

                <h3 className="text-white text-2xl font-bold">
                  {item.title}
                </h3>

                <p className="text-gray-400 mt-5 leading-7">
                  {item.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}