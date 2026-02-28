"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { GraduationCap, MapPin, Calendar, BookOpen } from "lucide-react";

export default function Education() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.3 });

  const education = [
    {
      institution: "Geetanjali Institute of Technical Studies",
      location: "Udaipur, Rajasthan, India",
      period: "2023 - 2025",
      degree: "Technical Studies",
      description:
        "Pursuing technical education while gaining real-world industry experience through internships and full-time positions.",
      highlights: [
        "Combining academic learning with practical industry experience",
        "Active participant in technical events and workshops",
        "Strong emphasis on software development and engineering principles",
      ],
    },
  ];

  return (
    <section
      id="education"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-purple-500/20 to-transparent" />
      <div className="absolute bottom-1/4 left-1/4 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px]" />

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
            className="inline-block px-4 py-2 rounded-full glass-card text-purple-400 text-sm font-semibold mb-6"
          >
            Academic Background
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">My </span>
            <span className="bg-gradient-to-r from-purple-400 to-indigo-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>
        </motion.div>

        <div className="max-w-3xl mx-auto">
          {education.map((edu, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.3, duration: 0.7 }}
            >
              <div className="glass-card rounded-2xl p-8 hover:border-purple-500/20 transition-all group">
                <div className="flex flex-col md:flex-row items-start gap-6">
                  {/* Icon */}
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center flex-shrink-0 shadow-lg shadow-purple-500/20 group-hover:shadow-purple-500/40 transition-shadow">
                    <GraduationCap size={30} className="text-white" />
                  </div>

                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-white mb-2 group-hover:text-purple-400 transition-colors">
                      {edu.institution}
                    </h3>
                    <div className="flex flex-wrap items-center gap-4 mb-4">
                      <span className="text-purple-400 font-semibold flex items-center gap-1.5 text-sm">
                        <BookOpen size={14} /> {edu.degree}
                      </span>
                      <span className="text-slate-500 text-sm flex items-center gap-1">
                        <MapPin size={12} /> {edu.location}
                      </span>
                      <span className="text-slate-500 text-sm flex items-center gap-1">
                        <Calendar size={12} /> {edu.period}
                      </span>
                    </div>
                    <p className="text-slate-400 leading-relaxed mb-5">
                      {edu.description}
                    </p>

                    {/* Highlights */}
                    <div className="space-y-2">
                      {edu.highlights.map((highlight, i) => (
                        <motion.div
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          className="flex items-start gap-3 text-sm text-slate-300"
                        >
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r from-purple-500 to-indigo-500 flex-shrink-0" />
                          <span>{highlight}</span>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
