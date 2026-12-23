import {
  ShieldCheck,
  Lightbulb,
  Users,
  Rocket,
} from "lucide-react";

const features = [
  {
    icon: Lightbulb,
    title: "The Simplest Tool That Works",
    description:
      "If rules or a small change will solve the problem, we say so before suggesting AI.",
  },
  {
    icon: ShieldCheck,
    title: "Risk Considered Early",
    description:
      "Access, sensitive data and human oversight are part of the design, not a final step.",
  },
  {
    icon: Users,
    title: "Your Goals First",
    description:
      "We start with your goals and agree how success will be judged before development begins.",
  },
  {
    icon: Rocket,
    title: "Advice and Engineering",
    description:
      "The company that plans the work also builds it, so plans stay realistic.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-[#04142D] py-16">

      <div className="max-w-[1300px] mx-auto px-6">

        {/* Header */}

        <div className="text-center mb-12">

          <p className="text-[#3B82F6] uppercase tracking-[3px] text-sm font-semibold">
            Our Approach
          </p>

          <h2 className="text-white text-4xl lg:text-5xl font-bold mt-3">
            What to Expect{" "}<br />
            From Us
          </h2>

          <p className="text-gray-400 text-base mt-4 max-w-2xl mx-auto leading-7">
            Four principles that shape the advice we give and the systems we build.
          </p>

        </div>

        {/* Feature Cards */}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <div
                key={index}
                className="
                bg-white/5
                backdrop-blur-md
                border
                border-white/10
                rounded-[20px]
                p-5
                hover:border-[#3B82F6]
                hover:-translate-y-1
                transition-all
                duration-300
                "
              >

                <div
                  className="
                  w-14
                  h-14
                  rounded-xl
                  bg-[#3B82F6]/10
                  flex
                  items-center
                  justify-center
                  mb-4
                  "
                >
                  <Icon
                    size={26}
                    className="text-[#3B82F6]"
                  />
                </div>

                <h3 className="text-white text-lg font-bold">
                  {feature.title}
                </h3>

                <p className="text-gray-400 text-sm mt-3 leading-6">
                  {feature.description}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}