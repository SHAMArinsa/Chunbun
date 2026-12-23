import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

export default function CTA() {

  return (
    <section className="bg-[#F7F9FC] py-12 md:py-20">

      <div
        className="
        max-w-[1400px]
        mx-auto
        px-4
        sm:px-6
        lg:px-8
        "
      >

        <div
          className="
          relative
          overflow-hidden
          rounded-[24px]
          md:rounded-[32px]
          bg-gradient-to-r
          from-[#071B3B]
          to-[#0B2557]
          px-6
          py-12
          sm:px-10
          md:px-16
          md:py-16
          text-center
          "
        >

          {/* Glow Effects */}

          <div
            className="
            absolute
            -top-20
            -right-20
            w-[220px]
            h-[220px]
            md:w-[320px]
            md:h-[320px]
            bg-[#3B82F6]/10
            rounded-full
            blur-[120px]
            "
          />

          <div
            className="
            absolute
            -bottom-20
            -left-20
            w-[220px]
            h-[220px]
            md:w-[320px]
            md:h-[320px]
            bg-[#60A5FA]/10
            rounded-full
            blur-[120px]
            "
          />

          <div className="relative z-10">

            <p
              className="
              text-[#60A5FA]
              uppercase
              tracking-[3px]
              text-xs
              sm:text-sm
              font-semibold
              "
            >
              Have a Project in Mind?
            </p>

            <h2
              className="
              text-white
              text-3xl
              sm:text-4xl
              lg:text-5xl
              font-bold
              mt-4
              leading-tight
              "
            >
              Tell Us What You
              {" "}<br />

              <span className="text-[#60A5FA]">
                Want to Improve
              </span>

            </h2>

            <p
              className="
              text-gray-300
              text-sm
              sm:text-base
              lg:text-lg
              mt-6
              max-w-3xl
              mx-auto
              leading-7
              "
            >
              A short description of the process, the people involved and the systems you use is enough to start a useful conversation.
            </p>

            {/* Buttons */}

            <div
              className="
              flex
              flex-col
              sm:flex-row
              justify-center
              items-center
              gap-4
              mt-8
              "
            >

              <Link
                to="/contact"
                className="
                w-full
                sm:w-auto
                bg-[#2563EB]
                text-white
                px-8
                py-4
                rounded-xl
                font-semibold
                flex
                items-center
                justify-center
                gap-2
                hover:bg-[#1D4ED8]
                transition-all
                duration-300
                "
              >
                Book a Consultation
                <ArrowRight size={18} />
              </Link>

              <Link
                to="/services"
                className="
                w-full
                sm:w-auto
                border
                border-white/20
                text-white
                px-8
                py-4
                rounded-xl
                font-semibold
                hover:bg-white/10
                transition-all
                duration-300
                text-center
                "
              >
                View Our Services
              </Link>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}