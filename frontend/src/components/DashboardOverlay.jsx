import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { SHOW_RESULTS_PANEL } from "../config/sections";

const RevenueChart = lazy(() => import("./RevenueChart"));
const DonutChart = lazy(() => import("./DonutChart"));

const results = [["Revenue Impact", "$2.45M", "↑ 24.5%"], ["Automations", "156", "↑ 32.1%"], ["Satisfaction", "98%", "↑ 12.8%"]];
const stages = [["First", "Assess", "Process, data, risk"], ["Then", "Build", "Small, tested steps"], ["After", "Operate", "Monitor and improve"]];

const panel = "absolute rounded-2xl border border-white/20 shadow-2xl backdrop-blur-xl";
const float = (distance, duration) => ({ animate: { y: [0, distance, 0] }, transition: { duration, repeat: Infinity, ease: "easeInOut" } });

function ListPanel({ title, items }) {
  return (
    <div className="flex h-full flex-col text-white">
      <p className="text-lg font-semibold">{title}</p>
      <ul className="mt-5 space-y-4">
        {items.map((item) => (
          <li key={item} className="flex items-center gap-3 text-sm font-medium">
            <CheckCircle2 size={18} className="shrink-0 text-[#60A5FA]" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function DashboardOverlay() {
  if (SHOW_RESULTS_PANEL) {
    return (
      <Suspense fallback={null}>
        <motion.div {...float(-12, 4)} className={`${panel} top-16 right-0 w-full max-w-[650px] bg-white/10 p-6 text-white`}>
          <p className="mb-6 text-xl font-semibold">AI Performance Overview</p>
          <div className="grid grid-cols-3 gap-4 xl:gap-8">
            {results.map(([label, value, change]) => (
              <div key={label}><p className="mb-2 text-sm text-gray-300">{label}</p><p className="text-4xl font-bold text-[#053177]">{value}</p><span className="text-sm font-semibold text-[#10B981]">{change}</span></div>
            ))}
          </div>
        </motion.div>
        <motion.div {...float(-18, 5)} className={`${panel} bottom-20 left-0 xl:left-10 h-[250px] w-[46%] max-w-[300px] bg-white/10 p-5`}><RevenueChart /></motion.div>
        <motion.div {...float(-10, 6)} className={`${panel} bottom-20 right-0 h-[250px] w-[46%] max-w-[300px] bg-white/10 p-5`}><DonutChart /></motion.div>
      </Suspense>
    );
  }

  return (
    <>
      <motion.div {...float(-12, 4)} className={`${panel} top-16 right-0 w-full max-w-[650px] bg-[#071B3B]/70 p-6 text-white`}>
        <p className="mb-6 text-xl font-semibold">How we approach an AI project</p>
        <div className="grid grid-cols-3 gap-4 xl:gap-8">
          {stages.map(([label, name, detail]) => (
            <div key={name}><p className="mb-2 text-sm text-gray-300">{label}</p><p className="text-3xl font-bold">{name}</p><span className="text-sm font-semibold text-[#93C5FD]">{detail}</span></div>
          ))}
        </div>
      </motion.div>
      <motion.div {...float(-18, 5)} className={`${panel} bottom-20 left-0 xl:left-10 h-[250px] w-[46%] max-w-[300px] bg-[#071B3B]/70 p-5 xl:p-6`}>
        <ListPanel title="What we build" items={["Generative AI applications", "Workflow automation", "Data pipelines", "Custom software"]} />
      </motion.div>
      <motion.div {...float(-10, 6)} className={`${panel} bottom-20 right-0 h-[250px] w-[46%] max-w-[300px] bg-[#071B3B]/70 p-5 xl:p-6`}>
        <ListPanel title="What we plan for" items={["Access and security", "Human review", "Links to existing systems", "Clear success measures"]} />
      </motion.div>
    </>
  );
}
