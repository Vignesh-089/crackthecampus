import { useRef } from "react";
import { motion, useInView } from "motion/react";
import { Clock, BarChart2, Users, ArrowRight } from "lucide-react";
import { courses } from "../data/data";

export default function Courses() {
  const ref = useRef<HTMLElement>(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="courses"
      ref={ref}
      className="relative py-28 bg-slate-50 dark:bg-[#050b18] overflow-hidden"
    >
      <div className="absolute inset-0 -z-10">
        <div
          className="absolute bottom-0 right-0 w-[600px] h-[600px] opacity-20 dark:opacity-10"
          style={{
            background: "radial-gradient(circle, #8b5cf6 0%, transparent 70%)",
            filter: "blur(100px)",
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
            Our Courses
          </div>
          <h2
            className="text-4xl sm:text-5xl font-extrabold text-slate-900 dark:text-white mb-5 tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
          >
            Learn from{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-500 to-violet-500">
              industry experts
            </span>
          </h2>
          <p className="text-lg text-slate-500 dark:text-slate-400">
            Structured programs built by engineers who've been through the interviews you're
            preparing for. No fluff — only what gets you placed.
          </p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {courses.map((course, i) => (
            <motion.article
              key={course.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              whileHover={{ y: -6, transition: { duration: 0.2 } }}
              className="group bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800/60 rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-slate-900/10 dark:hover:shadow-black/40 transition-all duration-300 flex flex-col"
            >
              {/* Course image */}
              <div className="relative h-44 overflow-hidden bg-slate-200 dark:bg-slate-800">
                <img
                  src={course.image}
                  alt={course.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <span
                  className={`absolute top-3 left-3 px-2.5 py-1 rounded-lg text-xs font-bold ${course.tagClass}`}
                >
                  {course.tag}
                </span>
              </div>

              {/* Content */}
              <div className="flex flex-col flex-1 p-5">
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  <span
                    className={`px-2.5 py-0.5 rounded-full text-xs font-semibold ${course.difficultyClass}`}
                  >
                    {course.difficulty}
                  </span>
                </div>

                <h3
                  className="text-lg font-bold text-slate-900 dark:text-white mb-2 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors"
                  style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}
                >
                  {course.title}
                </h3>
                <p className="text-sm text-slate-500 dark:text-slate-400 leading-relaxed mb-4 flex-1">
                  {course.description}
                </p>

                <div className="flex items-center gap-4 text-xs text-slate-500 dark:text-slate-400 mb-5">
                  <span className="flex items-center gap-1.5">
                    <Clock size={13} />
                    {course.duration}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Users size={13} />
                    {course.students}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <BarChart2 size={13} />
                    {course.difficulty}
                  </span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-slate-100 dark:border-slate-800">
                  <div>
                    <span className="text-2xl font-extrabold text-slate-900 dark:text-white">
                      {course.price}
                    </span>
                    <span className="ml-2 text-sm line-through text-slate-400">
                      {course.originalPrice}
                    </span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className="flex items-center gap-1.5 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-500 hover:to-violet-500 text-white text-sm font-bold rounded-xl shadow-md shadow-indigo-500/20 transition-all"
                  >
                    Enroll Now
                    <ArrowRight size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
