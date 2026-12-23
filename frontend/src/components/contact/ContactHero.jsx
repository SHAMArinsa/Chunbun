import WideImage from "../WideImage";
import contactImg from "../../assets/web/contact-hero.webp";
import contactImgSmall from "../../assets/web/contact-hero-800.webp";

export default function ContactHero() {
  return (
    <section
  className="
  relative
  h-[320px]
  lg:h-[340px]
  overflow-hidden
  "
>
      {/* Background Image */}

      <WideImage
        small={contactImgSmall}
        large={contactImg}
        className="
        absolute
        inset-0
        w-full
        h-full
        object-cover
        "
      />

      {/* Dark Overlay */}

      <div
        className="
        absolute
        inset-0
        bg-[#03142E]/70
        "
      />

      {/* Content */}

      <div
        className="
        relative
        z-10
        max-w-[1600px]
        mx-auto
        px-8
        h-full
        flex
        items-center
        "
      >
        <div className="max-w-[620px]">

          <p
            className="
            text-[#60A5FA]
            uppercase
            tracking-[2px]
            text-lg
            font-medium
            mb-3
            "
          >
            Contact Us
          </p>

          <h1
            className="
            text-white
            text-[48px]
            lg:text-[60px]
            leading-[58px]
            lg:leading-[70px]
            font-bold
            "
          >
            Let's Build Intelligent
            {" "}<br />

            <span className="text-[#3B82F6]">
              Solutions Together.
            </span>
          </h1>

          <p
            className="
            text-white/80
            text-lg
            lg:text-xl
            leading-8
            
            mt-8
            max-w-[700px]
            "
          >
            Tell us what you want to improve. A few sentences are enough to begin, and you do not need a specification.
          </p>

        </div>
      </div>
    </section>
  );
}