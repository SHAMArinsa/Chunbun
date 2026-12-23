import WideImage from "../WideImage";
import about1 from "../../assets/web/about_1.webp";
import about1Small from "../../assets/web/about_1-800.webp";

export default function AboutHero() {
  return (
    <section className="relative min-h-[500px] sm:h-[520px] overflow-hidden">

      {/* Background Image */}
      <WideImage
        small={about1Small}
        large={about1}
        alt="About ARINSA AI MINDS"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-[#03142E]/80" />

      {/* Content */}
      <div className="relative z-10 max-w-[1500px] mx-auto px-6 sm:px-8 h-full flex items-center">

        <div className="max-w-2xl">

          <p className="text-[#60A5FA] text-sm uppercase tracking-[3px] sm:tracking-[4px] font-semibold">
            About Us
          </p>

          <h1 className="text-white text-4xl sm:text-5xl lg:text-7xl font-bold mt-4 leading-tight">
            Driving Innovation.
            {" "}<br />
            <span className="text-[#3B82F6]">
              Delivering Impact.
            </span>
          </h1>

          <p className="text-gray-300 text-base sm:text-xl mt-6 sm:mt-8 leading-7 sm:leading-8">
            ARINSA AI MINDS is a technology company in Kolkata, India. We design and build AI, automation, data and software systems for organizations, and we advise on where they are worth using.
          </p>

        </div>

      </div>

    </section>
  );
}
