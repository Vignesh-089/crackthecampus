import { motion } from "motion/react";
import { ArrowRight, Play, CheckCircle2, TrendingUp, Users, Star, Sparkles } from "lucide-react";

const float1 = {
  animate: {
    y: [0, -14, 0],
    transition: { duration: 4.5, repeat: Infinity, ease: "easeInOut" },
  },
};

const float2 = {
  animate: {
    y: [0, -10, 0],
    transition: { duration: 3.8, repeat: Infinity, ease: "easeInOut", delay: 0.7 },
  },
};

const float3 = {
  animate: {
    y: [0, -8, 0],
    transition: { duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1.2 },
  },
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center overflow-hidden pt-16"
    >
      {/* Aurora blobs */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div
          className="absolute -top-24 left-1/4 w-[700px] h-[700px] rounded-full opacity-30 dark:opacity-15"
          style={{
            background: "radial-gradient(circle, #6366f1 0%, transparent 70%)",
            filter: "blur(100px)",
            animation: "blob1 8s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute top-1/3 -right-32 w-[600px] h-[600px] rounded-full opacity-25 dark:opacity-10"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            filter: "blur(90px)",
            animation: "blob2 10s ease-in-out infinite alternate",
          }}
        />
        <div
          className="absolute bottom-0 left-1/3 w-[400px] h-[400px] rounded-full opacity-20 dark:opacity-10"
          style={{
            background: "radial-gradient(circle, #06b6d4 0%, transparent 70%)",
            filter: "blur(80px)",
            animation: "blob3 12s ease-in-out infinite alternate",
          }}
        />
        {/* Dot grid */}
        <div className="absolute inset-0 bg-[radial-gradient(circle,#6366f130_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      <style>{`
        @keyframes blob1 { from { transform: translate(0,0) scale(1); } to { transform: translate(40px,30px) scale(1.15); } }
        @keyframes blob2 { from { transform: translate(0,0) scale(1); } to { transform: translate(-30px,40px) scale(1.1); } }
        @keyframes blob3 { from { transform: translate(0,0) scale(1); } to { transform: translate(20px,-20px) scale(1.2); } }
      `}</style>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 w-full">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left column */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-200 dark:border-indigo-800/60 text-indigo-600 dark:text-indigo-400 text-sm font-semibold mb-8"
            >
              <Sparkles size={14} className="fill-current" />
              Trusted by 150K+ Students Across India
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-5xl sm:text-6xl xl:text-7xl font-extrabold leading-[1.04] tracking-tight text-slate-900 dark:text-white mb-6"
              style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
            >
              Ace Your{" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500">
                  Placements
                </span>
                <svg
                  className="absolute -bottom-2 left-0 w-full"
                  viewBox="0 0 300 12"
                  fill="none"
                  aria-hidden="true"
                >
                  <path
                    d="M2 10 Q75 2 150 6 Q225 10 298 4"
                    stroke="url(#underline-grad)"
                    strokeWidth="3"
                    strokeLinecap="round"
                    fill="none"
                  />
                  <defs>
                    <linearGradient id="underline-grad" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#6366f1" />
                      <stop offset="100%" stopColor="#a855f7" />
                    </linearGradient>
                  </defs>
                </svg>
              </span>{" "}
              with Confidence
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-lg text-slate-600 dark:text-slate-400 leading-relaxed mb-10 max-w-xl"
            >
              India's most intelligent placement platform. Practice with AI mock interviews,
              access company-specific question banks, and get mentored by engineers from Google,
              Microsoft, and Amazon.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white rounded-xl font-bold text-base shadow-xl shadow-indigo-500/30 hover:shadow-indigo-500/50 transition-all"
              >
                Start For Free
                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03, y: -1 }}
                whileTap={{ scale: 0.97 }}
                className="group flex items-center gap-2.5 px-8 py-4 bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700/80 text-slate-800 dark:text-white rounded-xl font-bold text-base backdrop-blur-sm hover:border-indigo-300 dark:hover:border-indigo-600 transition-all shadow-sm"
              >
                <span className="w-7 h-7 rounded-full bg-indigo-100 dark:bg-indigo-950 flex items-center justify-center">
                  <Play size={12} className="text-indigo-600 dark:text-indigo-400 fill-current ml-0.5" />
                </span>
                Watch Demo
              </motion.button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap gap-x-6 gap-y-2"
            >
              {["No credit card required", "Placement guarantee", "Cancel anytime"].map(
                (text) => (
                  <div
                    key={text}
                    className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400"
                  >
                    <CheckCircle2 size={15} className="text-indigo-500 shrink-0" />
                    {text}
                  </div>
                )
              )}
            </motion.div>
          </div>

          {/* Right column: interactive card + floaters */}
          <div className="relative hidden lg:flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.88, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.25, ease: "easeOut" }}
              className="relative w-full max-w-[440px]"
            >
              {/* Central code-editor card */}
              <div className="relative bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-700/80 shadow-2xl shadow-slate-900/15 dark:shadow-black/60 overflow-hidden">
                {/* Window chrome */}
                <div className="flex items-center gap-2 px-5 py-4 bg-slate-50 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/60">
                  <div className="w-3 h-3 rounded-full bg-rose-400" />
                  <div className="w-3 h-3 rounded-full bg-amber-400" />
                  <div className="w-3 h-3 rounded-full bg-emerald-400" />
                  <div className="flex-1 mx-3 px-3 py-1 bg-white dark:bg-slate-700/60 rounded-md text-xs text-slate-400 font-mono">
                    placementpro.in/problems/two-sum
                  </div>
                </div>

                {/* Code content */}
                <div className="p-5 font-mono text-[13px] leading-6 bg-white dark:bg-slate-900">
                  <div className="text-slate-400 dark:text-slate-500 mb-1">{"// Problem #847 — Two Sum"}</div>
                  <div>
                    <span className="text-violet-500 dark:text-violet-400">function </span>
                    <span className="text-indigo-600 dark:text-indigo-400">twoSum</span>
                    <span className="text-slate-600 dark:text-slate-400">{"(nums, target) {"}</span>
                  </div>
                  <div className="pl-5">
                    <span className="text-cyan-600 dark:text-cyan-400">const </span>
                    <span className="text-slate-700 dark:text-slate-300">map = </span>
                    <span className="text-violet-500 dark:text-violet-400">new </span>
                    <span className="text-emerald-600 dark:text-emerald-400">Map</span>
                    <span className="text-slate-600 dark:text-slate-400">();</span>
                  </div>
                  <div className="pl-5">
                    <span className="text-violet-500 dark:text-violet-400">for </span>
                    <span className="text-slate-600 dark:text-slate-400">{"(let i = 0; i < nums.length; i++) {"}</span>
                  </div>
                  <div className="pl-10">
                    <span className="text-cyan-600 dark:text-cyan-400">const </span>
                    <span className="text-slate-700 dark:text-slate-300">comp = target - nums[i];</span>
                  </div>
                  <div className="pl-10">
                    <span className="text-violet-500 dark:text-violet-400">if </span>
                    <span className="text-slate-600 dark:text-slate-400">(map.has(comp)) </span>
                    <span className="text-violet-500 dark:text-violet-400">return </span>
                    <span className="text-slate-600 dark:text-slate-400">[map.get(comp), i];</span>
                  </div>
                  <div className="pl-10 text-slate-700 dark:text-slate-300">map.set(nums[i], i);</div>
                  <div className="pl-5 text-slate-500 dark:text-slate-500">{"}"}</div>
                  <div className="text-slate-500 dark:text-slate-500">{"}"}</div>
                </div>

                {/* Readiness bar */}
                <div className="px-5 pb-5">
                  <div className="flex items-center justify-between text-xs font-semibold text-slate-500 dark:text-slate-400 mb-2">
                    <span>Interview Readiness Score</span>
                    <span className="text-indigo-600 dark:text-indigo-400">87%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: "87%" }}
                      transition={{ duration: 1.6, delay: 1, ease: "easeOut" }}
                      className="h-full rounded-full bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500"
                    />
                  </div>
                  <div className="flex justify-between mt-3 text-xs text-slate-400 dark:text-slate-500">
                    <span>847 problems solved</span>
                    <span className="text-emerald-500 font-semibold">+12 today</span>
                  </div>
                </div>
              </div>

              {/* Floating card: students */}
              <motion.div
                {...float1}
                className="absolute -top-8 -right-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 shadow-xl shadow-slate-900/10 dark:shadow-black/40"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 flex items-center justify-center shrink-0">
                    <Users size={18} className="text-indigo-600 dark:text-indigo-400" />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white leading-none">
                      150K+
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Students Enrolled
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card: success rate */}
              <motion.div
                {...float2}
                className="absolute -bottom-8 -left-10 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 shadow-xl shadow-slate-900/10 dark:shadow-black/40"
              >
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 flex items-center justify-center shrink-0">
                    <TrendingUp size={18} className="text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <div>
                    <div className="text-lg font-extrabold text-slate-900 dark:text-white leading-none">
                      95%
                    </div>
                    <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      Placement Rate
                    </div>
                  </div>
                </div>
              </motion.div>

              {/* Floating card: rating */}
              <motion.div
                {...float3}
                className="absolute top-1/2 -right-14 -translate-y-1/2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700/80 rounded-2xl p-3.5 shadow-xl shadow-slate-900/10 dark:shadow-black/40"
              >
                <div className="flex items-center gap-1 mb-1">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star
                      key={i}
                      size={13}
                      className="text-amber-400 fill-amber-400"
                    />
                  ))}
                </div>
                <div className="text-xs font-bold text-slate-900 dark:text-white">4.9 / 5.0</div>
                <div className="text-xs text-slate-500 dark:text-slate-400">12K+ reviews</div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        {/* Stats strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.6 }}
          className="mt-24 pt-10 border-t border-slate-200/60 dark:border-slate-800/60"
        >
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {[
              { value: "150K+", label: "Students Enrolled" },
              { value: "250+", label: "Hiring Partners" },
              { value: "95%", label: "Placement Success" },
              { value: "5M+", label: "Practice Questions" },
            ].map((stat) => (
              <div key={stat.label} className="text-center">
                <div
                  className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 via-violet-500 to-purple-500"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
