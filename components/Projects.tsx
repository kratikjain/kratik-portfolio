"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { ExternalLink, Github, ArrowRight } from "lucide-react";

export default function Projects() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.1 });
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);

  const projects = [
    {
      title: "Enterprise POS Application",
      description:
        "Built and maintained a full-scale Restaurant Management System covering POS, kitchen, inventory, billing, and role-based access. Implemented end-to-end POS, service charge, tax, payment, printing, and GST-compliant reporting workflows for live restaurant operations.",
      tech: ["ASP.NET MVC", "C#", "Entity Framework", "SQL Server", "JavaScript", "jQuery", "Bootstrap", "REST APIs"],
      year: "2025",
      role: "Full Stack Developer",
      metrics: { modules: "6+", reports: "GST", realtime: "Live" },
      gradient: "from-blue-500 to-cyan-500",
    },
    {
      title: "Expense Tracker",
      description:
        "Built a full-stack Expense Tracker web application using React.js, ASP.NET MVC, and SQL Server with responsive UI and dynamic data visualizations. Developed and tested backend APIs in C# and ASP.NET MVC.",
      tech: ["React.js", "ASP.NET MVC", "C#", "SQL Server", "Entity Framework", "REST APIs", "Bootstrap", "Postman"],
      year: "2025",
      role: "Full Stack Developer",
      metrics: { stack: "Full-Stack", apis: "REST", ui: "Responsive" },
      gradient: "from-purple-500 to-pink-500",
    },
  ];

  return (
    <section
      id="projects"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/20 to-transparent" />
      <div className="absolute top-1/4 left-0 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-purple-600/5 rounded-full blur-[120px]" />

      {/* Dot Pattern */}
      <div className="absolute inset-0 opacity-[0.03]" style={{
        backgroundImage: `radial-gradient(circle at 2px 2px, rgba(255,255,255,0.3) 1px, transparent 0)`,
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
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
            Portfolio
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Featured </span>
            <span className="bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="text-xl text-slate-400 max-w-2xl mx-auto">
            Innovative solutions built with cutting-edge technologies
          </p>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 50 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: index * 0.15, duration: 0.7 }}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
              className="group"
            >
              <div className="relative glass-card rounded-2xl p-8 hover:border-blue-500/20 transition-all h-full flex flex-col">
                {/* Hover Glow */}
                <div className={`absolute -inset-1 bg-gradient-to-r ${project.gradient} rounded-2xl opacity-0 group-hover:opacity-10 blur-xl transition-opacity duration-500`} />

                {/* Header */}
                <div className="relative flex items-start justify-between mb-5">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <motion.div
                        className={`w-3 h-3 rounded-full bg-gradient-to-r ${project.gradient}`}
                        animate={{ scale: hoveredIndex === index ? [1, 1.3, 1] : 1 }}
                        transition={{ duration: 1, repeat: Infinity }}
                      />
                      <span className="text-xs text-slate-500 font-medium">{project.year}</span>
                      <span className="text-slate-700">•</span>
                      <span className="text-xs text-slate-500">{project.role}</span>
                    </div>
                    <h3 className="text-2xl font-bold text-white group-hover:text-blue-400 transition-colors">
                      {project.title}
                    </h3>
                  </div>
                  <motion.div
                    whileHover={{ rotate: 45, scale: 1.1 }}
                    className="w-11 h-11 rounded-xl glass-card flex items-center justify-center flex-shrink-0"
                  >
                    <ExternalLink size={18} className="text-slate-400 group-hover:text-blue-400 transition-colors" />
                  </motion.div>
                </div>

                {/* Description */}
                <p className="relative text-slate-400 mb-6 leading-relaxed text-sm flex-1">
                  {project.description}
                </p>

                {/* Metrics */}
                <div className="relative grid grid-cols-3 gap-3 mb-6">
                  {Object.entries(project.metrics).map(([key, value], i) => (
                    <motion.div
                      key={key}
                      initial={{ opacity: 0, y: 10 }}
                      animate={isInView ? { opacity: 1, y: 0 } : {}}
                      transition={{ delay: index * 0.1 + i * 0.05 + 0.3 }}
                      className="text-center p-3 rounded-xl bg-white/[0.03] border border-white/5"
                    >
                      <div className="text-base font-bold text-white">{value}</div>
                      <div className="text-[10px] text-slate-500 mt-0.5 uppercase tracking-wider">{key}</div>
                    </motion.div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div className="relative flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech, techIndex) => (
                    <motion.span
                      key={techIndex}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={isInView ? { opacity: 1, scale: 1 } : {}}
                      transition={{ delay: index * 0.1 + techIndex * 0.03 + 0.4 }}
                      className="px-3 py-1 rounded-lg text-xs font-medium bg-white/5 text-slate-400 border border-white/5 hover:border-blue-500/30 hover:text-blue-400 transition-all cursor-default"
                    >
                      {tech}
                    </motion.span>
                  ))}
                </div>

                {/* CTA */}
                <div className="relative flex gap-3">
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className={`flex-1 py-3 px-6 rounded-xl bg-gradient-to-r ${project.gradient} text-white font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow text-sm`}
                  >
                    View Project
                    <ArrowRight size={16} />
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-xl glass-card flex items-center justify-center hover:border-blue-500/30 transition-colors"
                  >
                    <Github size={18} className="text-slate-400 hover:text-white transition-colors" />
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
