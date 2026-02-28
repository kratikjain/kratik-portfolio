"use client";

import { motion } from "framer-motion";
import { Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    { name: "LinkedIn", href: "https://www.linkedin.com/in/kratik-jain-", icon: Linkedin },
    { name: "Email", href: "mailto:kratikjain1203@gmail.com", icon: Mail },
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-slate-950 text-white border-t border-white/5">
      {/* Gradient Line */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <a href="#home" className="text-2xl font-bold tracking-tight inline-block mb-4">
              <span className="text-white">Kratik</span>
              <span className="text-gradient-primary">.dev</span>
            </a>
            <p className="text-slate-500 leading-relaxed text-sm">
              Junior Software Developer building robust solutions with .NET Core and React.js.
              Based in Udaipur, Rajasthan.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Quick Links
            </h4>
            <ul className="space-y-2.5">
              {["About", "Skills", "Experience", "Projects", "Contact"].map(
                (link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase()}`}
                      className="text-slate-500 hover:text-white text-sm transition-colors hover:translate-x-1 inline-block"
                    >
                      {link}
                    </a>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Connect */}
          <div>
            <h4 className="text-sm font-semibold text-slate-400 uppercase tracking-wider mb-4">
              Connect
            </h4>
            <p className="text-slate-500 mb-5 text-sm">
              Open to new opportunities and collaborations.
            </p>
            <div className="flex gap-3">
              {socialLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <motion.a
                    key={link.name}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ y: -3, scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-10 h-10 rounded-xl glass-card flex items-center justify-center text-slate-500 hover:text-white hover:border-blue-500/30 transition-colors"
                    aria-label={link.name}
                  >
                    <Icon size={16} />
                  </motion.a>
                );
              })}
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-600 text-xs">
            © {new Date().getFullYear()} Kratik Jain. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="text-slate-700 text-xs">
              Built with Next.js, TypeScript & Tailwind CSS
            </p>
            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.9 }}
              className="w-8 h-8 rounded-lg glass-card flex items-center justify-center text-slate-500 hover:text-white hover:border-blue-500/30 transition-colors"
              aria-label="Back to top"
            >
              <ArrowUp size={14} />
            </motion.button>
          </div>
        </div>
      </div>
    </footer>
  );
}
