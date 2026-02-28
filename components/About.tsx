"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, Palette, Zap } from "lucide-react";

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const highlights = [
    {
      icon: Code2,
      title: "Full Stack Development",
      description: "End-to-end application development with .NET Core and React.js",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      icon: Palette,
      title: "UI/UX Design",
      description: "User-centered design with modern, responsive interfaces",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      icon: Zap,
      title: "System Architecture",
      description: "Scalable and maintainable software solutions",
      gradient: "from-amber-500 to-orange-500",
    },
  ];

  return (
    <section
      id="about"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/3 left-0 w-[300px] h-[300px] bg-indigo-600/5 rounded-full blur-[100px]" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.8 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.2 }}
            className="inline-block px-4 py-2 rounded-full glass-card text-cyan-400 text-sm font-semibold mb-6"
          >
            About Me
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Passionate </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Developer
            </span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left — Highlight Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.2, duration: 0.8 }}
            className="space-y-4"
          >
            {highlights.map((item, i) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.15 }}
                  whileHover={{ x: 8, scale: 1.02 }}
                  className="group glass-card rounded-2xl p-5 flex items-center gap-5 hover:border-blue-500/20 transition-all cursor-default"
                >
                  <div
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${item.gradient} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:shadow-xl transition-shadow`}
                  >
                    <Icon size={22} className="text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-lg">{item.title}</h3>
                    <p className="text-sm text-slate-400 mt-0.5">{item.description}</p>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>

          {/* Right — Bio Text */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="space-y-6"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.6 }}
              className="text-lg text-slate-300 leading-relaxed"
            >
              I&apos;m a passionate Junior Software Developer currently working at{" "}
              <span className="text-blue-400 font-semibold">Elixir Technologies Pvt. Ltd.</span>,
              where I focus on building robust software solutions using .NET Core and React.js.
              With experience across multiple companies, I&apos;ve developed a strong foundation
              in full-stack development and database management systems.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 0.8 }}
              className="text-lg text-slate-300 leading-relaxed"
            >
              My journey includes working as a Software Developer at{" "}
              <span className="text-indigo-400 font-semibold">E Connect Solutions</span> and
              an AI Intern at <span className="text-cyan-400 font-semibold">Edunet Foundation</span>,
              where I gained hands-on experience in modern software development practices.
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={isInView ? { opacity: 1 } : {}}
              transition={{ delay: 1 }}
              className="text-lg text-slate-400 leading-relaxed"
            >
              I&apos;m passionate about continuous learning and have completed several certifications
              in data analytics, software engineering, and SQL. I enjoy solving complex problems
              and building efficient, scalable applications.
            </motion.p>

            {/* Quick Info */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 1.1 }}
              className="grid grid-cols-2 gap-4 pt-4"
            >
              {[
                { label: "Location", value: "Udaipur, Rajasthan" },
                { label: "Education", value: "GITS, Udaipur" },
                { label: "Email", value: "kratikjain1203@gmail.com" },
                { label: "Status", value: "Open to Opportunities" },
              ].map((info, i) => (
                <div key={i} className="glass-card rounded-xl p-3">
                  <div className="text-xs text-slate-500 uppercase tracking-wider">{info.label}</div>
                  <div className="text-sm text-white font-medium mt-1 truncate">{info.value}</div>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
