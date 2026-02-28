"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

export default function Skills() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const skillsByCategory: Record<string, { name: string; level: number; years: number; color: string; icon: string }[]> = {
    Frontend: [
      { name: "React.js", level: 85, years: 2, color: "from-cyan-400 to-blue-500", icon: "⚛️" },
      { name: "JavaScript", level: 80, years: 2, color: "from-yellow-400 to-amber-500", icon: "🟨" },
      { name: "HTML/CSS", level: 85, years: 2, color: "from-orange-400 to-rose-500", icon: "🎨" },
    ],
    Backend: [
      { name: ".NET Core", level: 88, years: 2, color: "from-violet-500 to-purple-600", icon: "🔷" },
      { name: "C#", level: 85, years: 2, color: "from-blue-500 to-indigo-600", icon: "⌨️" },
      { name: "Python", level: 75, years: 1, color: "from-emerald-400 to-teal-600", icon: "🐍" },
    ],
    Database: [
      { name: "DBMS", level: 85, years: 2, color: "from-green-500 to-emerald-600", icon: "🗄️" },
      { name: "SQL", level: 88, years: 2, color: "from-blue-500 to-cyan-600", icon: "📊" },
    ],
    "AI & Analytics": [
      { name: "Data Analytics", level: 75, years: 1, color: "from-pink-500 to-rose-600", icon: "📈" },
      { name: "Machine Learning", level: 70, years: 1, color: "from-red-500 to-orange-600", icon: "🤖" },
      { name: "C++", level: 75, years: 1, color: "from-sky-500 to-blue-600", icon: "⚡" },
    ],
  };

  const categories = Object.keys(skillsByCategory);

  return (
    <section
      id="skills"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-0 right-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass-card text-cyan-400 text-sm font-semibold mb-6"
          >
            Expertise
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Technical </span>
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Skills
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Mastery across the full technology stack
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="flex flex-wrap justify-center gap-3 mb-14"
        >
          <motion.button
            onClick={() => setSelectedCategory(null)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${selectedCategory === null
                ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                : "glass-card text-slate-400 hover:text-white"
              }`}
          >
            All
          </motion.button>
          {categories.map((category, index) => (
            <motion.button
              key={category}
              onClick={() => setSelectedCategory(selectedCategory === category ? null : category)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.4 + index * 0.1 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${selectedCategory === category
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "glass-card text-slate-400 hover:text-white"
                }`}
            >
              {category}
            </motion.button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {Object.entries(skillsByCategory).map(([category, skills]) =>
            skills.map((skill, index) => {
              const isVisible = !selectedCategory || selectedCategory === category;
              return (
                <motion.div
                  key={`${category}-${skill.name}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={
                    isInView && isVisible
                      ? { opacity: 1, y: 0, scale: 1 }
                      : { opacity: 0.15, y: 0, scale: 0.95 }
                  }
                  transition={{ delay: index * 0.05, duration: 0.5 }}
                  whileHover={isVisible ? { y: -8, scale: 1.03 } : {}}
                  className="group"
                >
                  <div className="relative glass-card rounded-2xl p-5 hover:border-blue-500/20 transition-all h-full">
                    {/* Hover Glow */}
                    <div className={`absolute -inset-px bg-gradient-to-r ${skill.color} rounded-2xl opacity-0 group-hover:opacity-10 blur-sm transition-opacity`} />

                    {/* Header */}
                    <div className="relative flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{skill.icon}</span>
                        <h3 className="text-base font-bold text-white">{skill.name}</h3>
                      </div>
                      <div className={`text-xs font-bold px-2.5 py-1 rounded-lg bg-gradient-to-r ${skill.color} text-white`}>
                        {skill.level}%
                      </div>
                    </div>

                    {/* Progress Bar */}
                    <div className="mb-3">
                      <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={isInView && isVisible ? { width: `${skill.level}%` } : { width: 0 }}
                          transition={{ delay: index * 0.05 + 0.3, duration: 1.2, ease: "easeOut" }}
                          className={`h-full bg-gradient-to-r ${skill.color} rounded-full relative`}
                        >
                          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-lg shadow-blue-500/50 opacity-0 group-hover:opacity-100 transition-opacity" />
                        </motion.div>
                      </div>
                    </div>

                    {/* Experience */}
                    <div className="relative flex items-center justify-between text-xs">
                      <span className="text-slate-500">
                        {skill.years} {skill.years === 1 ? "year" : "years"} experience
                      </span>
                      <div className="flex gap-0.5">
                        {Array.from({ length: 5 }).map((_, i) => (
                          <div
                            key={i}
                            className={`w-1.5 h-1.5 rounded-full ${i < Math.floor(skill.level / 20)
                                ? `bg-gradient-to-r ${skill.color}`
                                : "bg-slate-700"
                              }`}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
