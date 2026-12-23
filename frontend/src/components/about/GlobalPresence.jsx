import { Clock3, Mail, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

export default function GlobalPresence() {
  return (
    <section className="bg-[#F7F9FC] py-20">
      <div className="max-w-[1500px] mx-auto px-8">
        <div className="grid lg:grid-cols-3 gap-8">
          <div>
            <h2 className="text-5xl font-bold text-[#08192F]">Where We Are Based</h2>
            <div className="w-16 h-1 bg-[#3B82F6] mt-4 mb-8" />
            <p className="text-gray-600 leading-8">
              ARINSA AI MINDS is based in Kolkata, West Bengal, India. We welcome enquiries from
              organizations in India and in other countries.
            </p>
          </div>

          <div className="flex items-center justify-center">
            <img
              src="https://upload.wikimedia.org/wikipedia/commons/8/80/World_map_-_low_resolution.svg"
              alt=""
              loading="lazy"
              className="opacity-60"
            />
          </div>

          <div className="bg-[#04142D] text-white rounded-3xl p-10">
            <h3 className="text-4xl font-bold">
              Have a project{" "}<br />
              in mind?
            </h3>
            <p className="text-gray-300 mt-6">
              Tell us about the process, the systems involved and the result you need.
            </p>
            <Link
              to="/contact"
              className="inline-block mt-8 bg-[#3B82F6] text-white px-8 py-4 rounded-xl font-semibold hover:bg-[#2563EB] transition-all duration-300"
            >
              Discuss Your Project
            </Link>
            <ul className="mt-10 space-y-4">
              <li className="flex gap-3 items-center"><MapPin className="text-[#3B82F6]" aria-hidden="true" /> Kolkata, West Bengal, India</li>
              <li className="flex gap-3 items-center"><Clock3 className="text-[#3B82F6]" aria-hidden="true" /> Monday to Friday, 9 AM to 7 PM IST</li>
              <li className="flex gap-3 items-center"><Mail className="text-[#3B82F6]" aria-hidden="true" /> info@arinsaaiminds.com</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
