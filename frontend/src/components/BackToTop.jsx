import { ChevronUp } from "lucide-react";
import { useEffect, useState } from "react";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      setVisible(window.scrollY > 400);
    };

    window.addEventListener("scroll", toggleVisibility);

    return () =>
      window.removeEventListener("scroll", toggleVisibility);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <button
      type="button"
      aria-label="Back to top"
      onClick={scrollToTop}
      className={`
        fixed
        bottom-7 lg:bottom-24
        right-24 lg:right-7
        z-50
        w-12
        h-12
        rounded-full
        bg-[#1E40AF]
        text-white
        shadow-lg
        flex
        items-center
        justify-center
        transition-all
        duration-300
        ${
          visible
            ? "opacity-100 translate-y-0"
            : "invisible opacity-0 translate-y-5 pointer-events-none"
        }
      `}
    >
      <ChevronUp size={22} />
    </button>
  );
}