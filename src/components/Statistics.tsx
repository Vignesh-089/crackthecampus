import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "motion/react";
import { statistics } from "../data/data";

function useCounter(target: number, duration: number, active: boolean) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!active) return;
    let start = 0;
    const increment = target / (duration / 16);
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [target, duration, active]);

  return count;
}

function StatCard({
  stat,
  index,
  active,
}: {
  stat: (typeof statistics)[0];
  index: number;
  active: boolean;
}) {
  const count = useCounter(stat.target, 1800, active);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={active ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.6, delay: index * 0.12, ease: "easeOut" }}
      className="relative group text-center px-8 py-10 bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/60 dark:border-slate-800/60 hover:border-indigo-200 dark:hover:border-indigo-800/60 transition-all duration-300 hover:shadow-xl hover:shadow-indigo-500/10"
    >
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-indigo-50/50 to-violet-50/30 dark:from-indigo-950/20 dark:to-violet-950/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div
        className="text-5xl sm:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500 mb-3 tabular-nums"
        style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
        aria-live="polite"
      >
        {count}
        {stat.suffix}
      </div>
      <div className="text-base font-semibold text-slate-500 dark:text-slate-400">
        {stat.label}
      </div>
    </motion.div>
  );
}

export default function Statistics() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="statistics"
      ref={ref}
      className="relative py-28 bg-slate-50 dark:bg-[#050b18] overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute inset-0 opacity-40 dark:opacity-20"
          style={{
            background:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #6366f120, transparent)",
          }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center max-w-2xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-5">
            By the Numbers
          </div>
          <h2
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Results that speak{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
              for themselves
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Join a community of driven students who've transformed their careers through
            disciplined preparation and expert guidance.
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {statistics.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} active={isInView} />
          ))}
        </div>
      </div>
    </section>
  );
}
