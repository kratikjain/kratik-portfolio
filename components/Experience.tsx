"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Briefcase, MapPin, Calendar } from "lucide-react";

export default function Experience() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.2 });

  const experiences = [
    {
      title: "Junior Software Developer",
      company: "Elixir Technologies Pvt. Ltd.",
      location: "Udaipur, Rajasthan, India",
      period: "October 2025 - Present",
      duration: "5 months",
      description:
        "Working as a Junior Software Developer, focusing on developing and maintaining software applications using .NET Core and React.js.",
      achievements: [
        "Developing and maintaining software applications using modern technologies",
        "Collaborating with cross-functional teams to deliver quality software solutions",
        "Working with .NET Core for backend development and React.js for frontend",
        "Participating in code reviews and following best practices",
      ],
      technologies: [".NET Core", "React.js", "DBMS", "C#", "JavaScript"],
      gradient: "from-blue-500 to-cyan-500",
      current: true,
    },
    {
      title: "Software Developer",
      company: "E Connect Solutions Pvt. Ltd.",
      location: "Udaipur, Rajasthan, India",
      period: "April 2025 - October 2025",
      duration: "7 months",
      description:
        "Worked as a Software Developer, developing and maintaining software applications with full-stack development and database management systems.",
      achievements: [
        "Developed and maintained multiple software applications",
        "Worked with database management systems for data handling",
        "Collaborated with team members on various projects",
        "Improved coding skills and software development practices",
      ],
      technologies: [".NET Core", "React.js", "DBMS", "SQL"],
      gradient: "from-indigo-500 to-purple-500",
      current: false,
    },
    {
      title: "AI Intern",
      company: "Edunet Foundation",
      location: "Remote",
      period: "January 2025 - February 2025",
      duration: "2 months",
      description:
        "Completed an internship focused on Artificial Intelligence, gaining hands-on experience with AI technologies and machine learning concepts.",
      achievements: [
        "Learned and applied AI/ML concepts in real-world scenarios",
        "Worked on AI-related projects and assignments",
        "Gained understanding of data analytics and machine learning",
        "Completed internship successfully with valuable experience",
      ],
      technologies: ["Python", "Machine Learning", "Data Analytics", "AI"],
      gradient: "from-emerald-500 to-teal-500",
      current: false,
    },
  ];

  return (
    <section
      id="experience"
      ref={ref}
      className="relative py-32 bg-slate-950 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/20 to-transparent" />
      <div className="absolute top-1/2 right-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[120px]" />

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
            Career Path
          </motion.span>
          <h2 className="text-5xl md:text-7xl font-black mb-6">
            <span className="text-white">Work </span>
            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 bg-clip-text text-transparent">
              Experience
            </span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="max-w-4xl mx-auto relative">
          {/* Timeline Line */}
          <div className="absolute left-8 top-0 bottom-0 w-px bg-gradient-to-b from-blue-500/50 via-indigo-500/30 to-transparent" />

          <div className="space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: index * 0.2, duration: 0.7 }}
                className="relative pl-20"
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 top-8 transform -translate-x-1/2">
                  <div className={`w-5 h-5 rounded-full bg-gradient-to-r ${exp.gradient} shadow-lg ${exp.current ? 'animate-pulse' : ''}`} />
                  {exp.current && (
                    <div className={`absolute inset-0 w-5 h-5 rounded-full bg-gradient-to-r ${exp.gradient} animate-ping opacity-30`} />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  whileHover={{ x: 8 }}
                  className="glass-card rounded-2xl p-6 hover:border-blue-500/20 transition-all group"
                >
                  {/* Status & Period */}
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    {exp.current && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-semibold">
                        <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                        Current
                      </span>
                    )}
                    <span className="text-xs text-slate-500 flex items-center gap-1.5">
                      <Calendar size={12} /> {exp.period}
                    </span>
                    <span className="text-xs text-slate-600">({exp.duration})</span>
                  </div>

                  {/* Title & Company */}
                  <h3 className="text-xl font-bold text-white mb-1 group-hover:text-blue-400 transition-colors">
                    {exp.title}
                  </h3>
                  <div className="flex flex-wrap items-center gap-3 mb-4">
                    <span className="text-blue-400 font-semibold flex items-center gap-1.5">
                      <Briefcase size={14} /> {exp.company}
                    </span>
                    <span className="text-slate-500 text-sm flex items-center gap-1">
                      <MapPin size={12} /> {exp.location}
                    </span>
                  </div>

                  {/* Description */}
                  <p className="text-slate-400 mb-5 leading-relaxed text-sm">
                    {exp.description}
                  </p>

                  {/* Achievements */}
                  <div className="mb-5">
                    <h4 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">
                      Key Achievements
                    </h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: -10 }}
                          animate={isInView ? { opacity: 1, x: 0 } : {}}
                          transition={{ delay: index * 0.2 + i * 0.05 + 0.3 }}
                          className="flex items-start gap-3 text-sm text-slate-300"
                        >
                          <span className={`mt-1.5 w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.gradient} flex-shrink-0`} />
                          <span>{achievement}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>

                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {exp.technologies.map((tech, i) => (
                      <span
                        key={i}
                        className="text-xs px-3 py-1.5 rounded-lg bg-white/5 text-slate-400 border border-white/5 hover:border-blue-500/30 hover:text-blue-400 transition-all"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
