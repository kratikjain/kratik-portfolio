"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Award, ExternalLink } from "lucide-react";

export default function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const certifications = [
    {
      title: "IBM Skill Build Winter Certification",
      subtitle: "Data Analytics: Turning Data Into Decisions using Python",
      issuer: "IBM",
      year: "2025",
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Tata Group Job Simulation",
      subtitle: "Data Visualisation: Empowering Business with Effective Insights",
      issuer: "Tata Group",
      year: "2025",
      gradient: "from-indigo-500 to-purple-500",
    },
    {
      title: "Accenture Nordics Job Simulation",
      subtitle: "Software Engineering",
      issuer: "Accenture",
      year: "2025",
      gradient: "from-purple-500 to-pink-500",
    },
    {
      title: "C++: Learning The Essentials",
      subtitle: "Complete C++ Programming Course",
      issuer: "Online Platform",
      year: "2025",
      gradient: "from-amber-500 to-orange-500",
    },
    {
      title: "2025 Complete SQL Bootcamp",
      subtitle: "From Zero to Hero in SQL",
      issuer: "Online Platform",
      year: "2025",
      gradient: "from-emerald-500 to-teal-500",
    },
  ];

  return (
    <section
      id="certifications"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/20 to-transparent" />
      <div className="absolute top-1/3 right-0 w-[400px] h-[400px] bg-indigo-600/5 rounded-full blur-[120px]" />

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
            className="inline-block px-4 py-2 rounded-full glass-card text-indigo-400 text-sm font-semibold mb-6"
          >
            Achievements
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Certifications & </span>
            <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">
              Achievements
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Continuous learning and professional development
          </p>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {certifications.map((cert, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30, scale: 0.95 }}
              animate={isInView ? { opacity: 1, y: 0, scale: 1 } : {}}
              transition={{ delay: index * 0.1, duration: 0.6 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group"
            >
              <div className="relative glass-card rounded-2xl p-6 hover:border-indigo-500/20 transition-all h-full flex flex-col">
                {/* Hover Glow */}
                <div className={`absolute -inset-px bg-gradient-to-r ${cert.gradient} rounded-2xl opacity-0 group-hover:opacity-10 blur-sm transition-opacity`} />

                {/* Header */}
                <div className="relative flex items-start gap-4 mb-4">
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${cert.gradient} flex items-center justify-center flex-shrink-0 shadow-lg`}>
                    <Award size={20} className="text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider">{cert.issuer}</span>
                      <span className="text-xs text-slate-600">{cert.year}</span>
                    </div>
                    <h3 className="text-base font-bold text-white leading-snug group-hover:text-blue-400 transition-colors">
                      {cert.title}
                    </h3>
                  </div>
                </div>

                {/* Subtitle */}
                <p className="relative text-sm text-slate-400 leading-relaxed flex-1">
                  {cert.subtitle}
                </p>

                {/* CTA */}
                <div className="relative mt-4 pt-4 border-t border-white/5">
                  <motion.button
                    whileHover={{ x: 5 }}
                    className="flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    View Certificate
                    <ExternalLink size={14} />
                  </motion.button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
