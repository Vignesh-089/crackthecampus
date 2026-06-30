import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { companies } from "../data/data";

export default function Companies() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-60px" });

  const doubled = [...companies, ...companies];

  return (
    <section
      id="companies"
      ref={ref}
      className="relative py-28 bg-white dark:bg-slate-950 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-5">
            Our Hiring Partners
          </div>
          <h2
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Placed at the{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
              world's best
            </span>{" "}
            companies
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Our students land roles at 250+ companies across product, service, and startup sectors.
          </p>
        </motion.div>

        {/* Marquee container */}
        <div className="relative overflow-hidden">
          {/* Fade edges */}
          <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />
          <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-white dark:from-slate-950 to-transparent z-10 pointer-events-none" />

          <div
            className="flex gap-5 w-max"
            style={{ animation: "marquee 36s linear infinite" }}
            aria-hidden="true"
          >
            {doubled.map((company, i) => (
              <div
                key={`${company.name}-${i}`}
                className="group flex items-center justify-center min-w-[160px] h-20 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-xl px-6 cursor-default transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-600 hover:shadow-lg"
              >
                <span
                  className="text-lg font-bold tracking-tight transition-all duration-300 text-slate-300 dark:text-slate-600 group-hover:scale-110"
                  style={{ color: "inherit" }}
                >
                  <span
                    className="grayscale-0 opacity-40 dark:opacity-30 group-hover:opacity-100 transition-opacity duration-300"
                    style={{ color: company.color }}
                  >
                    {company.name}
                  </span>
                </span>
              </div>
            ))}
          </div>

          <style>{`
            @keyframes marquee {
              0% { transform: translateX(0); }
              100% { transform: translateX(-50%); }
            }
          `}</style>
        </div>

        {/* Grid (visible on medium+ screens, non-marquee) */}
        <div className="hidden sm:grid grid-cols-5 gap-4 mt-10">
          {companies.map((company, i) => (
            <motion.div
              key={company.name}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.4, delay: i * 0.06 }}
              className="group flex items-center justify-center h-16 bg-slate-50 dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-xl cursor-default hover:shadow-md transition-all duration-300 hover:border-slate-300 dark:hover:border-slate-600"
              aria-label={company.name}
            >
              <span
                className="text-sm font-bold tracking-wide opacity-35 dark:opacity-25 group-hover:opacity-100 transition-all duration-300 group-hover:scale-110"
                style={{ color: company.color }}
              >
                {company.name}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
