import {
  Headphones,
  ShieldCheck,
  Clock3,
  MessageSquareText,
} from "lucide-react";

const features = [
  {
    icon: Headphones,
    title: "We're Here To Help",
    desc: "Ask about services, scope, timelines or working with us.",
  },
  {
    icon: MessageSquareText,
    title: "Useful First Reply",
    desc: "Include your process, users and systems so we can answer specifically.",
  },
  {
    icon: ShieldCheck,
    title: "Your Information",
    desc: "We use what you send to answer your enquiry. See our privacy policy.",
  },
  {
    icon: Clock3,
    title: "Working Hours",
    desc: "Monday to Friday, 9 AM to 7 PM IST (UTC+5:30).",
  },
];

export default function ContactFeatures() {
  return (
    <section className="bg-[#F8F9FB] pb-20">

      <div className="max-w-[1600px] mx-auto px-8">

        <div className="grid lg:grid-cols-4 gap-8">

          {features.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={index}
                className="bg-white rounded-3xl border border-gray-200 p-8"
              >

                <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center mb-6">
                  <Icon size={30} />
                </div>

                <h3 className="text-xl font-semibold">
                  {item.title}
                </h3>

                <p className="text-gray-600 mt-3">
                  {item.desc}
                </p>

              </div>
            );
          })}

        </div>

      </div>

    </section>
  );
}